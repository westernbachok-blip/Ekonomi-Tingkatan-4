import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  ClipboardList,
  Compass,
  Globe2,
  Image as ImageIcon,
  Loader2,
  Network,
  Pause,
  Send,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import type {
  KbatGradeResponse,
  LessonCardAudioKey,
  LessonTabId,
  ProgressState,
  SubtopicData,
} from '../types';
import { ALL_SUBTOPICS, CURRICULUM_CHAPTERS } from '../data/curriculum';
import { getLessonPictureSpecs } from '../data/lessonPictures';
import { LessonPictureModal } from './LessonPictureModal';
import { SceneArtwork, StudentMascotSvg } from './SceneArtwork';
import { SubtopicSimulator } from './Simulators';

interface LessonViewProps {
  subtopic: SubtopicData;
  activeTab: LessonTabId;
  onChangeTab: (tab: LessonTabId) => void;
  onSelectSubtopic: (id: string) => void;
  onBackToContents: () => void;
  progress: ProgressState;
  onRecordQuiz: (subtopicId: string, score: number, total: number) => void;
  onCompleteDrill: (subtopicId: string) => void;
  onCompleteKbat: (subtopicId: string, score: number, maxMarks: number) => void;
  onToggleCompleteSubtopic: (subtopicId: string) => void;
}

function getLessonMp3Url(subtopicId: string, cardKey: LessonCardAudioKey): string {
  if (cardKey.startsWith('contoh-')) {
    return `/audio/lessons/contoh-${subtopicId}-${cardKey.replace('contoh-', '')}.mp3`;
  }
  if (cardKey.startsWith('aplikasi-')) {
    return `/audio/lessons/aplikasi-${subtopicId}-${cardKey.replace('aplikasi-', '')}.mp3`;
  }
  if (cardKey.startsWith('rumusan-')) {
    return `/audio/lessons/rumusan-${subtopicId}-${cardKey.replace('rumusan-', '')}.mp3`;
  }
  return `/audio/lessons/lesson-${subtopicId}-${cardKey}.mp3`;
}

interface CardAudioButtonProps {
  cardKey: LessonCardAudioKey;
  playingCardKey: LessonCardAudioKey | null;
  loadingCardKey: LessonCardAudioKey | null;
  onToggle: (key: LessonCardAudioKey) => void;
}

function CardAudioButton({
  cardKey,
  playingCardKey,
  loadingCardKey,
  onToggle,
}: CardAudioButtonProps) {
  const isPlaying = playingCardKey === cardKey;
  const isLoading = loadingCardKey === cardKey;
  return (
    <button
      type="button"
      onClick={() => onToggle(cardKey)}
      aria-label={`Main audio penerangan ${cardKey}`}
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-slate-900 shadow-[0_2px_0_#0f172a] text-[11px] font-extrabold transition-colors shrink-0 ${
        isPlaying
          ? 'bg-[#FACC15] text-slate-950'
          : 'bg-emerald-50 hover:bg-emerald-100 text-[#065F46]'
      }`}
    >
      {isLoading ? (
        <Loader2 className="w-3.5 h-3.5 animate-spin" />
      ) : isPlaying ? (
        <Pause className="w-3.5 h-3.5 fill-current" />
      ) : (
        <Volume2 className="w-3.5 h-3.5" />
      )}
      <span>{isLoading ? 'Muat...' : isPlaying ? 'Henti' : 'Dengar'}</span>
    </button>
  );
}

interface CardGambarButtonProps {
  cardKey: LessonCardAudioKey;
  title: string;
  subtitle?: string;
  onOpen: (key: LessonCardAudioKey, title: string, subtitle?: string) => void;
}

function CardGambarButton({ cardKey, title, subtitle, onOpen }: CardGambarButtonProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(cardKey, title, subtitle)}
      aria-label={`Lihat gambar berkaitan ${title}`}
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-slate-900 shadow-[0_2px_0_#0f172a] bg-[#FEF9C3] hover:bg-[#FEF08A] text-slate-950 text-[11px] font-extrabold transition-colors shrink-0"
    >
      <ImageIcon className="w-3.5 h-3.5 text-[#065F46]" />
      <span>Gambar</span>
    </button>
  );
}

const LESSON_TABS: { id: LessonTabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'kefahaman', label: 'Kefahaman', icon: BookOpen },
  { id: 'penerokaan', label: 'Penerokaan', icon: Compass },
  { id: 'contoh', label: 'Contoh', icon: Calculator },
  { id: 'aplikasi', label: 'Aplikasi', icon: Globe2 },
  { id: 'rumusan', label: 'Rumusan Visual', icon: Network },
  { id: 'latihan', label: 'Latihan', icon: ClipboardList },
];

export function LessonView({
  subtopic,
  activeTab,
  onChangeTab,
  onSelectSubtopic,
  onBackToContents,
  progress,
  onRecordQuiz,
  onCompleteDrill,
  onCompleteKbat,
  onToggleCompleteSubtopic,
}: LessonViewProps) {
  const [miniChoiceIdx, setMiniChoiceIdx] = useState<number | null>(null);
  const [hiddenSteps, setHiddenSteps] = useState<Record<number, boolean>>({});
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);
  const [drillInput, setDrillInput] = useState<string>('');
  const [drillStatus, setDrillStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [showDrillHint, setShowDrillHint] = useState<boolean>(false);
  const [kbatText, setKbatText] = useState<string>('');
  const [kbatLoading, setKbatLoading] = useState<boolean>(false);
  const [kbatResult, setKbatResult] = useState<KbatGradeResponse | null>(null);
  const [showRubricFallback, setShowRubricFallback] = useState<boolean>(false);
  const [playingCardKey, setPlayingCardKey] = useState<LessonCardAudioKey | null>(null);
  const [loadingCardKey, setLoadingCardKey] = useState<LessonCardAudioKey | null>(null);
  const [pictureModal, setPictureModal] = useState<{
    cardKey: LessonCardAudioKey;
    title: string;
    subtitle?: string;
  } | null>(null);
  const cardAudioRef = useRef<HTMLAudioElement | null>(null);

  function stopCardAudio() {
    if (cardAudioRef.current) {
      cardAudioRef.current.onended = null;
      cardAudioRef.current.onerror = null;
      cardAudioRef.current.pause();
      cardAudioRef.current = null;
    }
    setPlayingCardKey(null);
    setLoadingCardKey(null);
  }

  useEffect(() => {
    setMiniChoiceIdx(null);
    setHiddenSteps({});
    setQuizAnswers({});
    setQuizSubmitted(false);
    setDrillInput('');
    setDrillStatus('idle');
    setShowDrillHint(false);
    setKbatText('');
    setKbatResult(null);
    setShowRubricFallback(false);
    setPictureModal(null);
    stopCardAudio();
  }, [subtopic.id]);

  useEffect(() => {
    stopCardAudio();
    setPictureModal(null);
  }, [activeTab]);

  useEffect(() => {
    return () => stopCardAudio();
  }, []);

  async function handleToggleCardAudio(cardKey: LessonCardAudioKey) {
    if (playingCardKey === cardKey || loadingCardKey === cardKey) {
      stopCardAudio();
      return;
    }

    stopCardAudio();
    setLoadingCardKey(cardKey);

    const mp3Url = getLessonMp3Url(subtopic.id, cardKey);
    const audio = new Audio(mp3Url);
    audio.preload = 'auto';
    cardAudioRef.current = audio;

    audio.onended = () => {
      if (cardAudioRef.current === audio) {
        cardAudioRef.current = null;
        setPlayingCardKey(null);
      }
    };
    audio.onerror = () => {
      if (cardAudioRef.current === audio) {
        cardAudioRef.current = null;
        setLoadingCardKey(null);
        setPlayingCardKey(null);
      }
    };

    try {
      await audio.play();
      if (cardAudioRef.current === audio) {
        setLoadingCardKey(null);
        setPlayingCardKey(cardKey);
      }
    } catch {
      if (cardAudioRef.current === audio) {
        cardAudioRef.current = null;
        setLoadingCardKey(null);
        setPlayingCardKey(null);
      }
    }
  }

  function handleOpenPictures(cardKey: LessonCardAudioKey, title: string, subtitle?: string) {
    setPictureModal({ cardKey, title, subtitle });
  }

  const currentChapter = CURRICULUM_CHAPTERS.find((c) => c.id === subtopic.babId);
  const chapterSubtopics = currentChapter?.subtopics || [];
  const currentIdx = ALL_SUBTOPICS.findIndex((s) => s.id === subtopic.id);
  const prevSub = currentIdx > 0 ? ALL_SUBTOPICS[currentIdx - 1] : null;
  const nextSub = currentIdx >= 0 && currentIdx < ALL_SUBTOPICS.length - 1 ? ALL_SUBTOPICS[currentIdx + 1] : null;
  const isCompleted = progress.completedSubtopics.includes(subtopic.id);

  function handleSubmitQuiz() {
    let score = 0;
    subtopic.quizzes.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) score += 1;
    });
    setQuizSubmitted(true);
    onRecordQuiz(subtopic.id, score, subtopic.quizzes.length);
  }

  function handleCheckDrill(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = drillInput.trim().toLowerCase().replace(/\s+/g, ' ');
    const matched = subtopic.calcDrill.acceptedAnswers.some(
      (a) => a.toLowerCase().replace(/\s+/g, ' ') === cleaned
    );
    if (matched) {
      setDrillStatus('correct');
      onCompleteDrill(subtopic.id);
    } else {
      setDrillStatus('wrong');
    }
  }

  async function handleSubmitKbat(e: React.FormEvent) {
    e.preventDefault();
    if (!kbatText.trim()) return;
    setKbatLoading(true);
    setShowRubricFallback(false);
    try {
      const res = await fetch('/api/tutor/kbat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subtopicTitle: `${subtopic.code} ${subtopic.title}`,
          scenario: subtopic.kbat.scenario,
          question: subtopic.kbat.question,
          marks: subtopic.kbat.marks,
          rubricPoints: subtopic.kbat.rubricPoints,
          studentAnswer: kbatText,
        }),
      });
      if (!res.ok) throw new Error('KBAT API error');
      const data = (await res.json()) as KbatGradeResponse;
      setKbatResult(data);
      onCompleteKbat(subtopic.id, data.score, data.maxMarks);
    } catch {
      setShowRubricFallback(true);
      onCompleteKbat(subtopic.id, Math.ceil(subtopic.kbat.marks * 0.7), subtopic.kbat.marks);
    } finally {
      setKbatLoading(false);
    }
  }

  return (
    <div className="space-y-6 pt-2 pb-10">
      {/* Breadcrumb & Subtopic Header */}
      <div className="comic-card bg-white rounded-2xl px-4 py-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
          <button
            type="button"
            onClick={onBackToContents}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#065F46] hover:bg-[#047857] border-2 border-slate-900 shadow-[0_2px_0_#0f172a] text-white font-extrabold transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kandungan</span>
          </button>

          <span className="px-3 py-1 rounded-full bg-emerald-100 border-2 border-slate-900 font-display font-extrabold text-xs text-[#065F46]">
            Bab {subtopic.babId} · {currentChapter?.title || 'Ekonomi T4'}
          </span>

          <span className="font-display font-extrabold text-slate-950 text-sm sm:text-base">
            <span className="font-mono-num text-[#065F46] mr-1.5">{subtopic.code}</span>
            {subtopic.title}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 bg-[#ECFDF5] border-2 border-slate-900 rounded-full p-1">
            {chapterSubtopics.map((cs) => (
              <button
                key={cs.id}
                type="button"
                onClick={() => onSelectSubtopic(cs.id)}
                className={`px-3 py-0.5 rounded-full font-mono-num text-xs font-extrabold transition-colors ${
                  cs.id === subtopic.id
                    ? 'bg-[#FACC15] border-2 border-slate-900 text-slate-950 shadow-[0_1px_0_#0f172a]'
                    : 'text-slate-700 hover:text-slate-950 hover:bg-white'
                }`}
              >
                {cs.code}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onToggleCompleteSubtopic(subtopic.id)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-extrabold border-2 border-slate-900 shadow-[0_2px_0_#0f172a] transition-colors ${
              isCompleted
                ? 'bg-[#A7F3D0] text-slate-950'
                : 'bg-white text-slate-900 hover:bg-emerald-50'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isCompleted ? 'Selesai ✓' : 'Tanda Selesai'}</span>
          </button>
        </div>
      </div>

      {/* Comic Pill Lesson Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {LESSON_TABS.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChangeTab(tab.id)}
              className={`flex-1 min-w-[132px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border-2 border-slate-900 shadow-[0_3px_0_#0f172a] text-xs sm:text-sm font-extrabold whitespace-nowrap transition-all ${
                active
                  ? 'bg-[#065F46] text-white -translate-y-0.5'
                  : 'bg-white text-slate-900 hover:bg-emerald-50'
              }`}
            >
              <Icon className={`w-4 h-4 ${active ? 'text-[#FACC15]' : 'text-[#065F46]'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: KEFAHAMAN */}
      {activeTab === 'kefahaman' && (
        <div className="space-y-6">
          <div className="comic-card-lg bg-white rounded-3xl p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-3 flex flex-col items-center gap-3.5">
              <div className="w-full max-w-[205px]">
                <StudentMascotSvg compact />
              </div>
              <div className="w-full rounded-2xl border-2 border-slate-900 bg-[#ECFDF5] shadow-[0_3px_0_#0f172a] p-3.5 text-center text-xs sm:text-sm font-bold text-slate-900 leading-relaxed space-y-2.5">
                <p>{subtopic.teacherIntro}</p>
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  <CardGambarButton
                    cardKey="intro"
                    title={`Pengenalan ${subtopic.code}: ${subtopic.title}`}
                    subtitle={subtopic.teacherIntro}
                    onOpen={handleOpenPictures}
                  />
                  <CardAudioButton
                    cardKey="intro"
                    playingCardKey={playingCardKey}
                    loadingCardKey={loadingCardKey}
                    onToggle={handleToggleCardAudio}
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-9 space-y-4">
              <div className="border-b-2 border-slate-900/10 pb-3 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="inline-block px-3.5 py-0.5 rounded-full bg-[#FACC15] border-2 border-slate-900 shadow-[0_2px_0_#0f172a] text-[11px] font-extrabold uppercase tracking-wide text-slate-950">
                    Situasi Kehidupan Harian · {subtopic.code}
                  </span>
                  <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-950 mt-2">
                    {subtopic.title}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {subtopic.situations.map((sit, idx) => {
                  const sitKey: LessonCardAudioKey = idx === 0 ? 'situation1' : 'situation2';
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border-2 border-slate-900 shadow-[0_3px_0_#0f172a] bg-white overflow-hidden flex flex-col"
                    >
                      <div className="p-2.5 bg-[#ECFDF5] border-b-2 border-slate-900">
                        <SceneArtwork sceneKey={sit.image} className="w-full aspect-video" />
                      </div>
                      <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
                        <div className="space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-950">
                              {sit.title}
                            </h3>
                            <span className="px-2.5 py-0.5 rounded-full bg-[#FEF08A] border border-slate-900 text-[11px] font-extrabold text-slate-950 whitespace-nowrap shrink-0">
                              {sit.tag}
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            {sit.description}
                          </p>
                        </div>
                        <div className="pt-1 flex flex-wrap items-center justify-end gap-1.5">
                          <CardGambarButton
                            cardKey={sitKey}
                            title={sit.title}
                            subtitle={sit.description}
                            onOpen={handleOpenPictures}
                          />
                          <CardAudioButton
                            cardKey={sitKey}
                            playingCardKey={playingCardKey}
                            loadingCardKey={loadingCardKey}
                            onToggle={handleToggleCardAudio}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-3 comic-card bg-[#FEF9C3] rounded-3xl p-5 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="inline-block px-3 py-0.5 rounded-full bg-white border-2 border-slate-900 text-[11px] font-extrabold uppercase tracking-wide text-[#065F46]">
                  Ringkasan Teras {subtopic.code}
                </div>
                <p className="text-xs sm:text-sm font-bold text-slate-800 leading-relaxed pt-1">
                  {subtopic.studentSummary}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-end gap-1.5 pt-2 border-t-2 border-slate-900/10">
                <CardGambarButton
                  cardKey="summary"
                  title={`Ringkasan Teras ${subtopic.code}: ${subtopic.title}`}
                  subtitle={subtopic.studentSummary}
                  onOpen={handleOpenPictures}
                />
                <CardAudioButton
                  cardKey="summary"
                  playingCardKey={playingCardKey}
                  loadingCardKey={loadingCardKey}
                  onToggle={handleToggleCardAudio}
                />
              </div>
            </div>

            <div className="lg:col-span-5 comic-card bg-white rounded-3xl p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2 flex-wrap border-b-2 border-slate-900/10 pb-2.5">
                <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-950">
                  {subtopic.definitionTitle}
                </h3>
                <div className="flex items-center gap-1.5">
                  <CardGambarButton
                    cardKey="definition"
                    title={subtopic.definitionTitle}
                    subtitle={subtopic.definitionText}
                    onOpen={handleOpenPictures}
                  />
                  <CardAudioButton
                    cardKey="definition"
                    playingCardKey={playingCardKey}
                    loadingCardKey={loadingCardKey}
                    onToggle={handleToggleCardAudio}
                  />
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed font-semibold">
                {subtopic.definitionText}
              </p>
              <div className="space-y-2.5 pt-1">
                {subtopic.breakdownItems.map((item, idx) => (
                  <div
                    key={idx}
                    className={`rounded-2xl p-3 border-2 border-slate-900 shadow-[0_2px_0_#0f172a] text-xs ${
                      item.color === 'rose'
                        ? 'bg-rose-100/80'
                        : item.color === 'violet'
                        ? 'bg-teal-100/80'
                        : item.color === 'amber'
                        ? 'bg-amber-100/80'
                        : 'bg-sky-100/80'
                    }`}
                  >
                    <div className="font-display font-extrabold text-slate-950">{item.title}</div>
                    <p className="text-slate-800 mt-0.5 leading-relaxed font-medium">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 comic-card bg-white rounded-3xl p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2 flex-wrap border-b-2 border-slate-900/10 pb-2.5">
                <h3 className="font-display font-extrabold text-sm sm:text-base text-slate-950">
                  Aktiviti Pantas
                </h3>
                <div className="flex items-center gap-1.5">
                  <CardGambarButton
                    cardKey="activity"
                    title={`Aktiviti Pantas ${subtopic.code}`}
                    subtitle={subtopic.miniInteractive.prompt}
                    onOpen={handleOpenPictures}
                  />
                  <CardAudioButton
                    cardKey="activity"
                    playingCardKey={playingCardKey}
                    loadingCardKey={loadingCardKey}
                    onToggle={handleToggleCardAudio}
                  />
                </div>
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-relaxed">
                {subtopic.miniInteractive.prompt}
              </p>
              <div className="space-y-2">
                {subtopic.miniInteractive.choices.map((ch, idx) => {
                  const chosen = miniChoiceIdx === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setMiniChoiceIdx(idx)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border-2 border-slate-900 text-xs font-extrabold transition-colors ${
                        chosen
                          ? 'bg-[#065F46] text-white shadow-[0_2px_0_#0f172a]'
                          : 'bg-[#ECFDF5]/60 text-slate-900 hover:bg-[#D1FAE5]'
                      }`}
                    >
                      {ch.label}
                    </button>
                  );
                })}
              </div>
              {miniChoiceIdx !== null && (
                <div className="bg-[#D1FAE5] border-2 border-slate-900 rounded-2xl p-3 text-xs text-slate-950 leading-relaxed font-bold">
                  {subtopic.miniInteractive.choices[miniChoiceIdx].result}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PENEROKAAN */}
      {activeTab === 'penerokaan' && (
        <div className="comic-card-lg bg-white rounded-3xl p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-900/10 pb-4">
            <div>
              <span className="inline-block px-3.5 py-0.5 rounded-full bg-[#FACC15] border-2 border-slate-900 text-[11px] font-extrabold uppercase tracking-wide text-slate-950">
                Makmal Penerokaan Interaktif · {subtopic.code}
              </span>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-950 mt-2">
                Simulasi {subtopic.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onChangeTab('contoh')}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FACC15] hover:bg-[#fde047] border-2 border-slate-900 shadow-[0_3px_0_#0f172a] text-slate-950 text-xs font-extrabold transition-colors"
            >
              <span>Lihat Contoh Pengiraan</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <SubtopicSimulator simulatorKey={subtopic.simulatorKey} />
        </div>
      )}

      {/* TAB 3: CONTOH */}
      {activeTab === 'contoh' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {subtopic.examples.map((ex, idx) => {
            const isHidden = Boolean(hiddenSteps[idx]);
            const contohKey: LessonCardAudioKey = idx === 0 ? 'contoh-1' : 'contoh-2';
            return (
              <div key={idx} className="comic-card-lg bg-white rounded-3xl p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2 flex-wrap border-b-2 border-slate-900/10 pb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-num px-3.5 py-1 rounded-full bg-[#FACC15] border-2 border-slate-900 shadow-[0_2px_0_#0f172a] text-slate-950 font-extrabold text-xs">
                      Contoh {idx + 1}
                    </span>
                    <CardGambarButton
                      cardKey={contohKey}
                      title={ex.title}
                      subtitle={ex.question}
                      onOpen={handleOpenPictures}
                    />
                    <CardAudioButton
                      cardKey={contohKey}
                      playingCardKey={playingCardKey}
                      loadingCardKey={loadingCardKey}
                      onToggle={handleToggleCardAudio}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setHiddenSteps((prev) => ({ ...prev, [idx]: !prev[idx] }))}
                    className="text-xs font-extrabold text-[#065F46] hover:underline"
                  >
                    {isHidden ? 'Tunjuk Langkah' : 'Sembunyikan Langkah'}
                  </button>
                </div>

                <h3 className="font-display font-extrabold text-base sm:text-lg text-slate-950">
                  {ex.title}
                </h3>

                <div className="bg-[#ECFDF5] border-2 border-slate-900 rounded-2xl p-4 text-xs sm:text-sm text-slate-900 font-semibold leading-relaxed">
                  {ex.question}
                </div>

                {!isHidden && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                      Langkah Penyelesaian
                    </div>
                    {ex.steps.map((step, sIdx) => (
                      <div
                        key={sIdx}
                        className="rounded-xl border-2 border-slate-900 bg-white px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 flex items-start gap-2.5"
                      >
                        <span className="font-mono-num font-extrabold text-[#065F46] shrink-0">
                          {sIdx + 1}.
                        </span>
                        <span className="font-medium">{step.replace(/^Langkah\s*\d+:\s*/i, '')}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="rounded-2xl border-2 border-slate-900 bg-[#D1FAE5] px-4 py-3 text-xs sm:text-sm font-extrabold text-slate-950">
                  Jawapan: {ex.answer}
                </div>

                <div className="rounded-2xl bg-[#FEF9C3] border-2 border-slate-900 px-3.5 py-2.5 text-xs text-slate-950 flex items-start gap-2 font-semibold">
                  <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>
                    <strong className="mr-1">Tip SPM:</strong>
                    {ex.examTip}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 4: APLIKASI */}
      {activeTab === 'aplikasi' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {subtopic.applications.map((app, idx) => {
            const appKey: LessonCardAudioKey = idx === 0 ? 'aplikasi-1' : 'aplikasi-2';
            return (
              <div key={idx} className="comic-card-lg bg-white rounded-3xl overflow-hidden flex flex-col">
                <div className="border-b-2 border-slate-900 bg-[#ECFDF5] p-3">
                  <SceneArtwork sceneKey={app.image} className="w-full aspect-video" />
                </div>
                <div className="p-5 sm:p-6 space-y-3.5 flex-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <span className="px-3 py-0.5 rounded-full bg-[#FACC15] border-2 border-slate-900 text-[11px] font-extrabold uppercase tracking-wide text-slate-950">
                      {app.contextTag}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <CardGambarButton
                        cardKey={appKey}
                        title={app.title}
                        subtitle={app.scenario}
                        onOpen={handleOpenPictures}
                      />
                      <CardAudioButton
                        cardKey={appKey}
                        playingCardKey={playingCardKey}
                        loadingCardKey={loadingCardKey}
                        onToggle={handleToggleCardAudio}
                      />
                    </div>
                  </div>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-slate-950">
                    {app.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                    {app.scenario}
                  </p>
                  <div className="rounded-2xl border-2 border-slate-900 bg-[#ECFDF5] p-4 space-y-2">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-[#065F46]">
                      Analisis Ekonomi
                    </div>
                    <ul className="space-y-1.5">
                      {app.analysisPoints.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-800 font-medium">
                          <span className="text-[#065F46] font-extrabold mt-0.5">•</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 5: RUMUSAN VISUAL */}
      {activeTab === 'rumusan' && (
        <div className="space-y-6">
          <div className="comic-card-lg bg-white rounded-3xl p-5 sm:p-7 space-y-5">
            <div className="text-center border-b-2 border-slate-900/10 pb-4">
              <span className="inline-block px-4 py-1 rounded-full bg-[#FACC15] border-2 border-slate-900 shadow-[0_2px_0_#0f172a] text-xs font-extrabold uppercase tracking-wide text-slate-950">
                Peta Konsep · {subtopic.code}
              </span>
              <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-950 mt-2.5">
                {subtopic.conceptMap.center}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {subtopic.conceptMap.branches.slice(0, 3).map((branch, idx) => {
                const branchKey: LessonCardAudioKey =
                  idx === 0
                    ? 'rumusan-branch1'
                    : idx === 1
                    ? 'rumusan-branch2'
                    : 'rumusan-branch3';
                const branchBg =
                  idx === 0 ? 'bg-[#D1FAE5]/65' : idx === 1 ? 'bg-[#E0F2FE]/70' : 'bg-[#FEF3C7]/70';
                return (
                  <div
                    key={idx}
                    className={`border-2 border-slate-900 shadow-[0_3px_0_#0f172a] rounded-2xl p-4 space-y-3 ${branchBg}`}
                  >
                    <div className="flex items-start justify-between gap-2 pb-2 border-b-2 border-slate-900/10 flex-wrap">
                      <h3 className="font-display font-extrabold text-sm text-slate-950">
                        {branch.title}
                      </h3>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <CardGambarButton
                          cardKey={branchKey}
                          title={branch.title}
                          subtitle={branch.items.join(' • ')}
                          onOpen={handleOpenPictures}
                        />
                        <CardAudioButton
                          cardKey={branchKey}
                          playingCardKey={playingCardKey}
                          loadingCardKey={loadingCardKey}
                          onToggle={handleToggleCardAudio}
                        />
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {branch.items.map((item, i) => (
                        <li
                          key={i}
                          className="rounded-xl border-2 border-slate-900 bg-white px-3 py-2 text-xs font-semibold text-slate-800"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="comic-card bg-white rounded-3xl p-5 sm:p-6 space-y-3.5">
              <div className="flex items-center justify-between gap-2 flex-wrap border-b-2 border-slate-900/10 pb-3">
                <h2 className="font-display font-extrabold text-base sm:text-lg text-slate-950">
                  Formula &amp; Prinsip Utama
                </h2>
                <div className="flex items-center gap-1.5">
                  <CardGambarButton
                    cardKey="rumusan-formulas"
                    title={`Formula & Prinsip Utama ${subtopic.code}`}
                    subtitle={subtopic.formulas.map((f) => `${f.name}: ${f.expr}`).join(' | ')}
                    onOpen={handleOpenPictures}
                  />
                  <CardAudioButton
                    cardKey="rumusan-formulas"
                    playingCardKey={playingCardKey}
                    loadingCardKey={loadingCardKey}
                    onToggle={handleToggleCardAudio}
                  />
                </div>
              </div>
              <div className="space-y-3">
                {subtopic.formulas.map((f, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border-2 border-slate-900 bg-[#FEF9C3]/75 p-4 space-y-1 shadow-[0_2px_0_#0f172a]"
                  >
                    <div className="text-xs font-extrabold text-slate-700">{f.name}</div>
                    <div className="font-mono-num text-sm sm:text-base font-extrabold text-[#065F46]">
                      {f.expr}
                    </div>
                    <p className="text-xs text-slate-700 font-medium">{f.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="comic-card bg-white rounded-3xl p-5 sm:p-6 space-y-3.5">
              <div className="flex items-center justify-between gap-2 flex-wrap border-b-2 border-slate-900/10 pb-3">
                <h2 className="font-display font-extrabold text-base sm:text-lg text-slate-950">
                  Glosari Istilah (BM – BI)
                </h2>
                <div className="flex items-center gap-1.5">
                  <CardGambarButton
                    cardKey="rumusan-glossary"
                    title={`Glosari Istilah ${subtopic.code}`}
                    subtitle={subtopic.glossary.map((g) => `${g.bm} (${g.bi})`).join(' · ')}
                    onOpen={handleOpenPictures}
                  />
                  <CardAudioButton
                    cardKey="rumusan-glossary"
                    playingCardKey={playingCardKey}
                    loadingCardKey={loadingCardKey}
                    onToggle={handleToggleCardAudio}
                  />
                </div>
              </div>
              <div className="divide-y-2 divide-slate-900/10">
                {subtopic.glossary.map((g, idx) => (
                  <div key={idx} className="py-3 first:pt-0 last:pb-0 space-y-0.5">
                    <div className="text-xs sm:text-sm font-extrabold text-slate-950">
                      {g.bm}{' '}
                      <span className="font-bold text-[#065F46]">({g.bi})</span>
                    </div>
                    <p className="text-xs text-slate-700 font-medium leading-relaxed">{g.meaning}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: LATIHAN */}
      {activeTab === 'latihan' && (
        <div className="space-y-6">
          {/* Tahap 1: Objective Quiz */}
          <section className="comic-card-lg bg-white rounded-3xl p-5 sm:p-7 space-y-5">
            <div className="flex items-center justify-between flex-wrap gap-2 border-b-2 border-slate-900/10 pb-3">
              <div>
                <span className="inline-block px-3.5 py-0.5 rounded-full bg-[#FACC15] border-2 border-slate-900 text-[11px] font-extrabold uppercase tracking-wide text-slate-950">
                  Tahap 1 · Kuiz Kilat Objektif
                </span>
                <h2 className="font-display font-extrabold text-lg sm:text-xl text-slate-950 mt-2">
                  Uji Kefahaman Pantas ({subtopic.quizzes.length} Soalan)
                </h2>
              </div>
              {quizSubmitted && (
                <span className="font-mono-num text-xs font-extrabold px-3.5 py-1.5 rounded-full bg-[#D1FAE5] border-2 border-slate-900 text-slate-950">
                  Skor: {subtopic.quizzes.filter((q) => quizAnswers[q.id] === q.correctIndex).length}/{subtopic.quizzes.length}
                </span>
              )}
            </div>

            <div className="space-y-4">
              {subtopic.quizzes.map((q, qIdx) => {
                const chosen = quizAnswers[q.id];
                return (
                  <div
                    key={q.id}
                    className="border-2 border-slate-900 rounded-2xl p-4 sm:p-5 bg-[#ECFDF5]/45 space-y-3"
                  >
                    <p className="text-sm font-extrabold text-slate-950">
                      {qIdx + 1}. {q.question}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                      {q.options.map((opt, oIdx) => {
                        const selected = chosen === oIdx;
                        const isCorrect = oIdx === q.correctIndex;
                        let btnStyle =
                          'bg-white border-slate-900 text-slate-900 hover:bg-emerald-50';
                        if (quizSubmitted) {
                          if (isCorrect)
                            btnStyle = 'bg-[#A7F3D0] border-slate-900 text-slate-950 font-extrabold';
                          else if (selected)
                            btnStyle = 'bg-rose-100 border-rose-600 text-rose-950 font-bold';
                        } else if (selected) {
                          btnStyle = 'bg-[#065F46] border-slate-900 text-white font-bold shadow-[0_2px_0_#0f172a]';
                        }

                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={quizSubmitted}
                            onClick={() => setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                            className={`text-left px-4 py-3 rounded-xl border-2 text-xs sm:text-sm font-semibold transition-colors flex items-start gap-2 ${btnStyle}`}
                          >
                            <span className="font-mono-num font-extrabold shrink-0">
                              {String.fromCharCode(65 + oIdx)}.
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {quizSubmitted && (
                      <div className="text-xs text-slate-900 bg-white rounded-xl p-3 border-2 border-slate-900 flex items-start gap-2 font-medium">
                        {chosen === q.correctIndex ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                        )}
                        <span>{q.explanation}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3">
              {!quizSubmitted ? (
                <button
                  type="button"
                  onClick={handleSubmitQuiz}
                  disabled={Object.keys(quizAnswers).length < subtopic.quizzes.length}
                  className="px-6 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] disabled:opacity-45 border-2 border-slate-900 shadow-[0_3px_0_#0f172a] text-white text-sm font-extrabold transition-colors"
                >
                  Semak Semua Jawapan Kuiz
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="px-5 py-2 rounded-xl bg-[#FACC15] hover:bg-[#fde047] border-2 border-slate-900 shadow-[0_2px_0_#0f172a] text-slate-950 text-xs font-extrabold"
                >
                  Cuba Semula Kuiz
                </button>
              )}
            </div>
          </section>

          {/* Tahap 2: Numerical Calculation Drill */}
          <section className="comic-card bg-white rounded-3xl p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="inline-block px-3.5 py-0.5 rounded-full bg-[#E0F2FE] border-2 border-slate-900 text-[11px] font-extrabold uppercase tracking-wide text-slate-950">
                Tahap 2 · Latihan Kiraan Berangka
              </span>
              <button
                type="button"
                onClick={() => setShowDrillHint((v) => !v)}
                className="text-xs font-extrabold text-[#065F46] hover:underline"
              >
                {showDrillHint ? 'Sembunyikan Petunjuk' : 'Lihat Petunjuk'}
              </button>
            </div>
            <p className="text-sm font-bold text-slate-950">{subtopic.calcDrill.prompt}</p>
            {showDrillHint && (
              <div className="text-xs bg-[#ECFDF5] text-slate-900 rounded-xl p-3 border-2 border-slate-900 font-semibold">
                Petunjuk: {subtopic.calcDrill.hint}
              </div>
            )}
            <form onSubmit={handleCheckDrill} className="flex flex-col sm:flex-row gap-2.5">
              <input
                type="text"
                value={drillInput}
                onChange={(e) => {
                  setDrillInput(e.target.value);
                  if (drillStatus !== 'idle') setDrillStatus('idle');
                }}
                placeholder={`Masukkan jawapan (cth: ${subtopic.calcDrill.expectedValue})`}
                className="flex-1 px-4 py-2.5 rounded-xl border-2 border-slate-900 bg-white font-mono-num text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] border-2 border-slate-900 shadow-[0_3px_0_#0f172a] text-white text-sm font-extrabold shrink-0 transition-colors"
              >
                Semak Kiraan
              </button>
            </form>
            {drillStatus === 'correct' && (
              <div className="rounded-xl p-3 bg-[#D1FAE5] border-2 border-slate-900 text-xs sm:text-sm text-slate-950 flex items-start gap-2 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Betul! (+25 XP)</strong> {subtopic.calcDrill.explanation}
                </span>
              </div>
            )}
            {drillStatus === 'wrong' && (
              <div className="rounded-xl p-3 bg-rose-100 border-2 border-slate-900 text-xs sm:text-sm text-rose-950 flex items-start gap-2 font-semibold">
                <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>Jawapan belum tepat. Cuba semak semula formula atau klik "Lihat Petunjuk".</span>
              </div>
            )}
          </section>

          {/* Tahap 3: KBAT SPM AI Grader */}
          <section className="comic-card bg-white rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="inline-block px-3.5 py-0.5 rounded-full bg-[#FEF08A] border-2 border-slate-900 text-[11px] font-extrabold uppercase tracking-wide text-slate-950">
                Tahap 3 · Soalan KBAT SPM (Fakta + Huraian + Contoh)
              </span>
              <span className="font-mono-num text-xs font-extrabold px-3 py-1 rounded-full bg-[#FEF9C3] border-2 border-slate-900 text-slate-950">
                {subtopic.kbat.marks} Markah
              </span>
            </div>
            <div className="bg-[#ECFDF5] rounded-2xl p-4 border-2 border-slate-900 space-y-1.5">
              <p className="text-xs sm:text-sm text-slate-700 italic font-medium">{subtopic.kbat.scenario}</p>
              <p className="text-sm font-extrabold text-slate-950">{subtopic.kbat.question}</p>
            </div>

            <form onSubmit={handleSubmitKbat} className="space-y-3">
              <textarea
                rows={4}
                value={kbatText}
                onChange={(e) => setKbatText(e.target.value)}
                placeholder="Tulis jawapan anda mengikut teknik Fakta + Huraian + Contoh..."
                className="w-full px-4 py-3 rounded-2xl border-2 border-slate-900 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
              />
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={kbatLoading || !kbatText.trim()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#065F46] hover:bg-[#047857] disabled:opacity-50 border-2 border-slate-900 shadow-[0_3px_0_#0f172a] text-white text-sm font-extrabold transition-colors"
                >
                  {kbatLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>{kbatLoading ? 'Menyemak bersama Cikgu Digital...' : 'Hantar Semakan Guru AI'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowRubricFallback((v) => !v)}
                  className="text-xs font-extrabold text-[#065F46] hover:underline"
                >
                  {showRubricFallback ? 'Tutup Skema Pemarkahan' : 'Lihat Skema Pemarkahan Rujukan'}
                </button>
              </div>
            </form>

            {kbatResult && (
              <div className="bg-[#ECFDF5] rounded-2xl p-4 border-2 border-slate-900 space-y-2.5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="font-display font-extrabold text-base text-slate-950">
                    Keputusan Semakan: {kbatResult.level}
                  </span>
                  <span className="font-mono-num text-sm font-extrabold px-3.5 py-1 rounded-full bg-[#FACC15] border-2 border-slate-900 text-slate-950">
                    {kbatResult.score} / {kbatResult.maxMarks} Markah
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 font-medium leading-relaxed">{kbatResult.feedback}</p>
                {kbatResult.matchedPoints.length > 0 && (
                  <div className="text-xs text-slate-950 bg-[#D1FAE5] rounded-xl p-3 border-2 border-slate-900 font-semibold">
                    <strong className="block mb-1">Isi Tepat Dikesan:</strong>
                    {kbatResult.matchedPoints.map((p, idx) => (
                      <div key={idx}>• {p}</div>
                    ))}
                  </div>
                )}
                {kbatResult.missingPoints.length > 0 && (
                  <div className="text-xs text-slate-950 bg-[#FEF9C3] rounded-xl p-3 border-2 border-slate-900 font-semibold">
                    <strong className="block mb-1">Cadangan Isi Tambahan:</strong>
                    {kbatResult.missingPoints.map((p, idx) => (
                      <div key={idx}>• {p}</div>
                    ))}
                  </div>
                )}
                {kbatResult.modelAnswerTip && (
                  <p className="text-xs text-slate-800 font-medium">
                    <strong>Tip Penulisan:</strong> {kbatResult.modelAnswerTip}
                  </p>
                )}
              </div>
            )}

            {showRubricFallback && (
              <div className="bg-[#FEF9C3] rounded-2xl p-4 border-2 border-slate-900 space-y-1.5">
                <div className="text-xs font-extrabold text-slate-950">Skema Rubrik Pemarkahan SPM:</div>
                {subtopic.kbat.rubricPoints.map((pt, idx) => (
                  <div key={idx} className="text-xs text-slate-900 font-semibold flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}

      {/* Previous / Next Subtopic Footer */}
      <div className="flex items-center justify-between gap-3 pt-2">
        {prevSub ? (
          <button
            type="button"
            onClick={() => onSelectSubtopic(prevSub.id)}
            className="comic-card bg-white hover:bg-emerald-50 inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {prevSub.code} {prevSub.title}
            </span>
          </button>
        ) : (
          <div />
        )}
        {nextSub && (
          <button
            type="button"
            onClick={() => onSelectSubtopic(nextSub.id)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-[#065F46] hover:bg-[#047857] border-2 border-slate-900 shadow-[0_3px_0_#0f172a] text-xs sm:text-sm font-extrabold text-white transition-colors"
          >
            <span>
              Seterusnya: {nextSub.code} {nextSub.title}
            </span>
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
      {pictureModal && (
        <LessonPictureModal
          isOpen={true}
          cacheKey={`${subtopic.id}:${pictureModal.cardKey}`}
          sectionTitle={pictureModal.title}
          subtitle={pictureModal.subtitle}
          specs={getLessonPictureSpecs(subtopic, pictureModal.cardKey)}
          onClose={() => setPictureModal(null)}
        />
      )}
    </div>
  );
}
