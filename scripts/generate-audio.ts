import fs from 'node:fs';
import path from 'node:path';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { ALL_SUBTOPICS } from '../src/data/curriculum';
import { SIMULATION_SUMMARIES } from '../src/data/simulationScripts';

interface AudioJob {
  outPath: string;
  text: string;
  voice?: string;
}

function cleanTextForSpeech(input: string): string {
  return input
    .replace(/[*_`#>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function synthesizeToMp3(text: string, outPath: string, voice = 'ms-MY-YasminNeural'): Promise<void> {
  const dir = path.dirname(outPath);
  fs.mkdirSync(dir, { recursive: true });

  const tts = new MsEdgeTTS();
  try {
    await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(cleanTextForSpeech(text), { rate: '+2%', pitch: '+2Hz' });
    const chunks: Buffer[] = [];
    for await (const chunk of audioStream) {
      chunks.push(Buffer.from(chunk));
    }
    const buf = Buffer.concat(chunks);
    if (buf.length < 512) {
      throw new Error(`Audio output too small (${buf.length} bytes) for ${outPath}`);
    }
    fs.writeFileSync(outPath, buf);
  } finally {
    try {
      tts.close();
    } catch {
      // ignore close errors
    }
  }
}

function buildAllAudioJobs(): AudioJob[] {
  const root = path.resolve(process.cwd(), 'public', 'audio');
  const jobs: AudioJob[] = [];

  for (const s of ALL_SUBTOPICS) {
    jobs.push({
      outPath: path.join(root, 'lessons', `lesson-${s.id}-intro.mp3`),
      text: s.teacherIntro,
    });
    if (s.situations[0]) {
      jobs.push({
        outPath: path.join(root, 'lessons', `lesson-${s.id}-situation1.mp3`),
        text: `${s.situations[0].title}. ${s.situations[0].description}`,
      });
    }
    if (s.situations[1]) {
      jobs.push({
        outPath: path.join(root, 'lessons', `lesson-${s.id}-situation2.mp3`),
        text: `${s.situations[1].title}. ${s.situations[1].description}`,
      });
    }
    jobs.push({
      outPath: path.join(root, 'lessons', `lesson-${s.id}-summary.mp3`),
      text: s.studentSummary,
    });
    jobs.push({
      outPath: path.join(root, 'lessons', `lesson-${s.id}-definition.mp3`),
      text: `${s.definitionTitle}. ${s.definitionText}`,
    });
    jobs.push({
      outPath: path.join(root, 'lessons', `lesson-${s.id}-activity.mp3`),
      text: s.miniInteractive.prompt,
    });

    s.examples.slice(0, 2).forEach((ex, idx) => {
      jobs.push({
        outPath: path.join(root, 'lessons', `contoh-${s.id}-${idx + 1}.mp3`),
        text: `${ex.title}. ${ex.question} Jawapan: ${ex.answer}`,
      });
    });

    s.applications.slice(0, 2).forEach((app, idx) => {
      jobs.push({
        outPath: path.join(root, 'lessons', `aplikasi-${s.id}-${idx + 1}.mp3`),
        text: `${app.title}. ${app.scenario}`,
      });
    });

    s.conceptMap.branches.slice(0, 3).forEach((br, idx) => {
      jobs.push({
        outPath: path.join(root, 'lessons', `rumusan-${s.id}-branch${idx + 1}.mp3`),
        text: `${br.title}. ${br.items.join('. ')}`,
      });
    });

    jobs.push({
      outPath: path.join(root, 'lessons', `rumusan-${s.id}-formulas.mp3`),
      text: s.formulas.map((f) => `${f.name}: ${f.note}`).join(' '),
    });

    jobs.push({
      outPath: path.join(root, 'lessons', `rumusan-${s.id}-glossary.mp3`),
      text: s.glossary.map((g) => `${g.bm} bermaksud ${g.meaning}`).join(' '),
    });

    const sim = SIMULATION_SUMMARIES[s.simulatorKey];
    if (sim) {
      jobs.push({
        outPath: path.join(root, 'simulations', `simulation-${s.simulatorKey}.mp3`),
        text: sim.script,
      });
    }
  }

  return jobs;
}

async function main() {
  const force = process.argv.includes('--force');
  const jobs = buildAllAudioJobs();
  let generated = 0;
  let skipped = 0;

  for (let i = 0; i < jobs.length; i++) {
    const job = jobs[i];
    const exists = fs.existsSync(job.outPath) && fs.statSync(job.outPath).size >= 1024;
    if (!force && exists) {
      skipped++;
      continue;
    }

    let ok = false;
    for (let attempt = 1; attempt <= 3 && !ok; attempt++) {
      try {
        await synthesizeToMp3(job.text, job.outPath, job.voice);
        ok = true;
        generated++;
        console.log(`[${i + 1}/${jobs.length}] Generated ${path.relative(process.cwd(), job.outPath)}`);
      } catch (err) {
        console.warn(`Attempt ${attempt} failed for ${job.outPath}:`, err instanceof Error ? err.message : err);
        await new Promise((r) => setTimeout(r, 400 * attempt));
      }
    }
    if (!ok) {
      throw new Error(`Failed to generate ${job.outPath}`);
    }
  }

  console.log(`Audio precomputation complete. Total=${jobs.length}, Generated=${generated}, Skipped=${skipped}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
