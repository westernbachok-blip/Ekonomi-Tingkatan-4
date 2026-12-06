import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Keyboard,
  Mic,
  MicOff,
  Minus,
  Monitor,
  RefreshCw,
  Send,
  ShieldAlert,
  SlidersHorizontal,
  Volume2,
  X,
} from 'lucide-react';
import type { LessonTabId, NavSection, TutorApiResponse, TutorLanguage } from '../types';

interface FloatingGuruAIProps {
  currentSection: NavSection;
  currentSubtopicId: string;
  currentTab: LessonTabId;
  inLesson: boolean;
  onSpeechCycleStart: () => void;
  onTutorActions: (res: TutorApiResponse) => void;
  onSpeechProgress: (progressRatio: number, isSpeaking: boolean) => void;
  onToggleWhiteboard: () => void;
  whiteboardOpen: boolean;
}

type GuruStatus = 'idle' | 'listening' | 'thinking' | 'speaking';
type MicPermissionState = 'unknown' | 'prompt' | 'granted' | 'denied' | 'unsupported';

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  isFinal: boolean;
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

function CikguPortraitSvg({ status }: { status: GuruStatus }) {
  const isSpeaking = status === 'speaking';
  const isListening = status === 'listening';

  return (
    <svg viewBox="0 0 110 110" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="guruBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dbeafe" />
          <stop offset="100%" stopColor="#fef9c3" />
        </linearGradient>
        <linearGradient id="skinShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6cca6" />
          <stop offset="100%" stopColor="#eab282" />
        </linearGradient>
      </defs>
      <rect width="110" height="110" fill="url(#guruBg)" />
      {/* Subtle classroom chalkboard accent & sparkles */}
      <circle cx="19" cy="22" r="2.2" fill="#facc15" stroke="#0f172a" strokeWidth="1" />
      <circle cx="92" cy="24" r="2.5" fill="#60a5fa" stroke="#0f172a" strokeWidth="1" />
      {/* Jacket / Suit */}
      <path d="M16 110 C18 76 92 76 94 110 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="2.5" />
      {/* Shirt collar & tie */}
      <path d="M39 79 L55 101 L71 79 Z" fill="#ffffff" stroke="#0f172a" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="50,82 60,82 58,90 52,90" fill="#4f46e5" stroke="#0f172a" strokeWidth="1.5" />
      <polygon points="52,89 58,89 57,109 53,109" fill="#4f46e5" stroke="#0f172a" strokeWidth="1.5" />
      {/* Neck & shadow */}
      <rect x="47" y="66" width="16" height="15" rx="6" fill="#e2a778" stroke="#0f172a" strokeWidth="2" />
      {/* Ears */}
      <circle cx="31" cy="50" r="5" fill="#eab282" stroke="#0f172a" strokeWidth="2" />
      <circle cx="79" cy="50" r="5" fill="#eab282" stroke="#0f172a" strokeWidth="2" />
      {/* Face */}
      <circle cx="55" cy="48" r="24" fill="url(#skinShade)" stroke="#0f172a" strokeWidth="2.5" />
      {/* Rosy cartoon cheeks */}
      <ellipse cx="40" cy="54" rx="4" ry="2.2" fill="#fb7185" opacity="0.4" />
      <ellipse cx="70" cy="54" rx="4" ry="2.2" fill="#fb7185" opacity="0.4" />
      {/* Hair with highlight */}
      <path d="M30 46 C28 18 82 18 80 46 C74 31 36 31 30 46 Z" fill="#0f172a" stroke="#0f172a" strokeWidth="2" />
      <path d="M40 27 Q55 21 68 27" fill="none" stroke="#475569" strokeWidth="2.2" strokeLinecap="round" />
      {/* Eyebrows */}
      <path d="M38 38 Q44 35.5 49 38" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M61 38 Q66 35.5 72 38" fill="none" stroke="#0f172a" strokeWidth="2.2" strokeLinecap="round" />
      {/* Glasses with lens shine */}
      <rect x="36" y="41" width="15" height="11" rx="3.5" fill="#ffffff" fillOpacity="0.35" stroke="#0f172a" strokeWidth="2.2" />
      <rect x="59" y="41" width="15" height="11" rx="3.5" fill="#ffffff" fillOpacity="0.35" stroke="#0f172a" strokeWidth="2.2" />
      <line x1="51" y1="46.5" x2="59" y2="46.5" stroke="#0f172a" strokeWidth="2.2" />
      <line x1="39" y1="43.5" x2="42" y2="43.5" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="62" y1="43.5" x2="65" y2="43.5" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
      {/* Expressive eyes with sparkle */}
      <circle cx="43.5" cy="46.5" r="2.6" fill="#0f172a" />
      <circle cx="42.7" cy="45.6" r="0.9" fill="#ffffff" />
      <circle cx="66.5" cy="46.5" r="2.6" fill="#0f172a" />
      <circle cx="65.7" cy="45.6" r="0.9" fill="#ffffff" />
      {/* Cute nose */}
      <path d="M54.5 49 Q56 52 54 53.5" fill="none" stroke="#9a3412" strokeWidth="1.8" strokeLinecap="round" />
      {isSpeaking ? (
        <ellipse cx="55" cy="60.5" rx="5.5" ry="3.8" fill="#991b1b" stroke="#0f172a" strokeWidth="1.5">
          <animate attributeName="ry" values="1.5;4.5;2;4;1.5" dur="0.45s" repeatCount="indefinite" />
        </ellipse>
      ) : (
        <path
          d={isListening ? 'M49 59.5 Q55 62.5 61 59.5' : 'M48 58.5 Q55 64.5 62 58.5'}
          fill="none"
          stroke="#9a3412"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export function FloatingGuruAI({
  currentSection,
  currentSubtopicId,
  currentTab,
  inLesson,
  onSpeechCycleStart,
  onTutorActions,
  onSpeechProgress,
  onToggleWhiteboard,
  whiteboardOpen,
}: FloatingGuruAIProps) {
  const [minimized, setMinimized] = useState(false);
  const [status, setStatus] = useState<GuruStatus>('idle');
  const [caption, setCaption] = useState<string>('');
  const [voiceLoopActive, setVoiceLoopActive] = useState(false);
  const [micBlocked, setMicBlocked] = useState(false);
  const [micPermState, setMicPermState] = useState<MicPermissionState>('unknown');
  const [showMicMenu, setShowMicMenu] = useState(false);
  const [audioDevices, setAudioDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('');
  const [micTesting, setMicTesting] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [micErrorDetail, setMicErrorDetail] = useState<string>('');
  const [showQuickInput, setShowQuickInput] = useState(false);
  const [quickText, setQuickText] = useState('');
  const [language, setLanguage] = useState<TutorLanguage>('ms');

  const isEmbeddedIframe =
    typeof window !== 'undefined' &&
    (() => {
      try {
        return window.self !== window.top;
      } catch {
        return true;
      }
    })();

  const voiceLoopRef = useRef(false);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const historyRef = useRef<Array<{ role: 'user' | 'model'; text: string }>>([]);
  const testStreamRef = useRef<MediaStream | null>(null);
  const testCtxRef = useRef<AudioContext | null>(null);
  const testRafRef = useRef<number | null>(null);

  useEffect(() => {
    voiceLoopRef.current = voiceLoopActive;
  }, [voiceLoopActive]);

  useEffect(() => {
    void refreshMicStatus();
    return () => {
      voiceLoopRef.current = false;
      recognitionRef.current?.abort();
      stopMicTest();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  function stopMicTest() {
    if (testRafRef.current !== null) {
      cancelAnimationFrame(testRafRef.current);
      testRafRef.current = null;
    }
    if (testStreamRef.current) {
      testStreamRef.current.getTracks().forEach((t) => t.stop());
      testStreamRef.current = null;
    }
    if (testCtxRef.current) {
      void testCtxRef.current.close().catch(() => {});
      testCtxRef.current = null;
    }
    setMicTesting(false);
    setMicLevel(0);
  }

  async function refreshMicStatus() {
    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setMicPermState('unsupported');
      return;
    }

    try {
      if (navigator.permissions?.query) {
        const res = await navigator.permissions.query({ name: 'microphone' as PermissionName });
        setMicPermState(res.state as MicPermissionState);
        if (res.state === 'granted') {
          setMicBlocked(false);
        }
        res.onchange = () => {
          const next = res.state as MicPermissionState;
          setMicPermState(next);
          if (next === 'granted') {
            setMicBlocked(false);
            setMicErrorDetail('');
          }
        };
      }
    } catch {
      // Safari / browsers without permissions.query microphone support
    }

    try {
      if (navigator.mediaDevices.enumerateDevices) {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const inputs = devices.filter((d) => d.kind === 'audioinput');
        setAudioDevices(inputs);
        if (inputs.length > 0 && !selectedDeviceId) {
          setSelectedDeviceId(inputs[0].deviceId);
        }
      }
    } catch {
      // ignore
    }
  }

  function stopAllAudioAndListening() {
    voiceLoopRef.current = false;
    setVoiceLoopActive(false);
    try {
      recognitionRef.current?.abort();
    } catch {
      // ignore
    }
    recognitionRef.current = null;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    onSpeechProgress(1, false);
    setStatus('idle');
  }

  function startListeningOnce(langHint: TutorLanguage = language) {
    if (!voiceLoopRef.current) return;
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setCaption('Pelayar ini tidak menyokong pengecaman suara. Gunakan ikon papan kekunci untuk menaip soalan.');
      setVoiceLoopActive(false);
      voiceLoopRef.current = false;
      setStatus('idle');
      return;
    }

    try {
      recognitionRef.current?.abort();
    } catch {
      // ignore
    }

    const recognition = new Ctor();
    recognition.lang = langHint === 'en' ? 'en-US' : 'ms-MY';
    recognition.interimResults = false;
    recognition.continuous = false;
    recognition.maxAlternatives = 1;

    let handledResult = false;

    recognition.onresult = (event) => {
      const firstResult = event.results?.[0];
      const transcript = firstResult?.[0]?.transcript?.trim() || '';
      if (transcript && !handledResult) {
        handledResult = true;
        void processUserQuery(transcript, true);
      }
    };

    recognition.onerror = (ev) => {
      if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed') {
        setMicBlocked(true);
        setMicPermState('denied');
        setShowMicMenu(true);
        setVoiceLoopActive(false);
        voiceLoopRef.current = false;
        setStatus('idle');
        setMicErrorDetail(
          isEmbeddedIframe
            ? 'Bingkai pratinjau menyekat mikrofon. Buka di tab baharu atau benarkan mikrofon pada tetapan pelayar.'
            : 'Kebenaran mikrofon ditolak oleh pelayar. Klik ikon kunci di bar alamat untuk membenarkan.'
        );
        setCaption('Akses mikrofon disekat. Gunakan Menu Mikrofon untuk mengaktifkan suara atau Mod Taip.');
        return;
      }
      if (ev.error === 'no-speech' && voiceLoopRef.current && !handledResult) {
        setTimeout(() => {
          if (voiceLoopRef.current) startListeningOnce(langHint);
        }, 250);
      }
    };

    recognition.onend = () => {
      if (!handledResult && voiceLoopRef.current) {
        setTimeout(() => {
          if (voiceLoopRef.current) startListeningOnce(langHint);
        }, 300);
      }
    };

    recognitionRef.current = recognition;
    setStatus('listening');
    setCaption(
      langHint === 'en'
        ? 'Listening... Speak your question or command.'
        : 'Sedang mendengar... Sebut soalan atau arahan anda.'
    );
    try {
      recognition.start();
    } catch {
      setStatus('idle');
    }
  }

  async function playTeacherVoice(text: string, lang: TutorLanguage, resumeListening: boolean) {
    setStatus('speaking');
    onSpeechProgress(0.05, true);

    const estimatedMs = Math.max(3000, Math.min(18000, text.length * 68));
    let progressTimer: number | null = null;

    const clearProgressTimer = () => {
      if (progressTimer !== null) {
        window.clearInterval(progressTimer);
        progressTimer = null;
      }
    };

    try {
      const ttsRes = await fetch('/api/tutor/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, language: lang }),
      });

      if (!ttsRes.ok) {
        throw new Error('TTS unavailable');
      }

      const data = (await ttsRes.json()) as { audioBase64?: string; mimeType?: string };
      if (!data.audioBase64) {
        throw new Error('Missing audio payload');
      }

      if (audioRef.current) {
        audioRef.current.pause();
      }

      const audio = new Audio(`data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`);
      audioRef.current = audio;

      const startTime = Date.now();
      progressTimer = window.setInterval(() => {
        if (!audioRef.current) return;
        const dur = audio.duration;
        const ratio =
          Number.isFinite(dur) && dur > 0
            ? audio.currentTime / dur
            : (Date.now() - startTime) / estimatedMs;
        onSpeechProgress(Math.min(0.98, Math.max(0.05, ratio)), true);
      }, 120);

      await new Promise<void>((resolve) => {
        audio.onended = () => resolve();
        audio.onerror = () => resolve();
        audio.play().catch(() => resolve());
      });
    } catch {
      const startTime = Date.now();
      await new Promise<void>((resolve) => {
        let finished = false;
        const done = () => {
          if (finished) return;
          finished = true;
          clearProgressTimer();
          resolve();
        };

        progressTimer = window.setInterval(() => {
          const ratio = (Date.now() - startTime) / estimatedMs;
          onSpeechProgress(Math.min(0.98, Math.max(0.05, ratio)), true);
          if (ratio >= 1) {
            done();
          }
        }, 120);

        if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
          try {
            window.speechSynthesis.cancel();
            const utter = new SpeechSynthesisUtterance(text);
            utter.lang = lang === 'en' ? 'en-US' : 'ms-MY';
            utter.rate = 0.96;
            utter.onend = done;
            utter.onerror = () => {
              // Keep timer driving smooth progression if speechSynthesis fails
            };
            window.speechSynthesis.speak(utter);
          } catch {
            // fallback timer handles completion
          }
        }
      });
    } finally {
      clearProgressTimer();
      audioRef.current = null;
      onSpeechProgress(1, false);
      if (resumeListening && voiceLoopRef.current) {
        startListeningOnce(lang);
      } else {
        setStatus('idle');
      }
    }
  }

  async function processUserQuery(message: string, fromVoiceLoop: boolean) {
    setStatus('thinking');
    setCaption(message);
    onSpeechCycleStart();

    try {
      const res = await fetch('/api/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          currentSection,
          currentSubtopicId: inLesson ? currentSubtopicId : '',
          currentTab: inLesson ? currentTab : '',
          history: historyRef.current.slice(-6),
        }),
      });

      const data = (await res.json()) as TutorApiResponse;
      const replyLang: TutorLanguage = data.replyLanguage === 'en' ? 'en' : 'ms';
      setLanguage(replyLang);

      const cleanReply = data.reply || 'Baik, saya teruskan bantuan untuk anda.';
      setCaption(cleanReply);

      historyRef.current = [
        ...historyRef.current.slice(-4),
        { role: 'user', text: message },
        { role: 'model', text: cleanReply },
      ];

      onTutorActions(data);
      await playTeacherVoice(cleanReply, replyLang, fromVoiceLoop);
    } catch {
      const fallbackMsg = 'Maaf, terdapat gangguan sambungan sebentar. Sila cuba sekali lagi.';
      setCaption(fallbackMsg);
      onSpeechProgress(1, false);
      setStatus('idle');
      if (fromVoiceLoop && voiceLoopRef.current) {
        setTimeout(() => startListeningOnce(language), 1200);
      }
    }
  }

  async function handleActivateMicrophone(startVoiceAfter = true) {
    setMicErrorDetail('');
    stopMicTest();
    try {
      if (!navigator.mediaDevices?.getUserMedia) {
        setMicPermState('unsupported');
        setMicBlocked(true);
        setShowMicMenu(true);
        setMicErrorDetail('Pelayar ini tidak menyokong akses mikrofon (getUserMedia).');
        return;
      }

      const constraints: MediaStreamConstraints = {
        audio: selectedDeviceId ? { deviceId: { ideal: selectedDeviceId } } : true,
      };
      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      stream.getTracks().forEach((t) => t.stop());

      setMicBlocked(false);
      setMicPermState('granted');
      await refreshMicStatus();

      if (startVoiceAfter) {
        setShowMicMenu(false);
        setVoiceLoopActive(true);
        voiceLoopRef.current = true;
        startListeningOnce(language);
      } else {
        setCaption('Mikrofon berjaya diaktifkan! Anda kini boleh klik "Klik & Bercakap".');
      }
    } catch (err) {
      const errName = err instanceof Error ? err.name : 'PermissionDenied';
      setMicBlocked(true);
      setMicPermState('denied');
      setShowMicMenu(true);
      if (errName === 'NotFoundError') {
        setMicErrorDetail('Tiada mikrofon dikesan pada peranti ini.');
      } else if (isEmbeddedIframe) {
        setMicErrorDetail(
          'Bingkai pratinjau menyekat akses mikrofon. Klik "Buka di Tab Baharu" di bawah untuk mengaktifkan mikrofon sepenuhnya.'
        );
      } else {
        setMicErrorDetail(
          'Pelayar menyekat akses mikrofon. Klik ikon kunci/tetapan di bar alamat -> Benarkan Mikrofon.'
        );
      }
      setCaption('Mikrofon disekat. Gunakan Menu Pengaktifan atau Mod Taip.');
    }
  }

  async function handleStartMicTest() {
    if (micTesting) {
      stopMicTest();
      return;
    }
    setMicErrorDetail('');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: selectedDeviceId ? { deviceId: { ideal: selectedDeviceId } } : true,
      });
      testStreamRef.current = stream;
      setMicBlocked(false);
      setMicPermState('granted');
      await refreshMicStatus();

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      testCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const data = new Uint8Array(analyser.frequencyBinCount);
      setMicTesting(true);

      const tick = () => {
        analyser.getByteFrequencyData(data);
        let sum = 0;
        for (let i = 0; i < data.length; i++) sum += data[i];
        const avg = sum / data.length;
        setMicLevel(Math.min(100, Math.round((avg / 90) * 100)));
        testRafRef.current = requestAnimationFrame(tick);
      };
      tick();
    } catch {
      setMicBlocked(true);
      setMicPermState('denied');
      setMicErrorDetail(
        isEmbeddedIframe
          ? 'Bingkai pratinjau menyekat mikrofon. Buka di tab baharu untuk menguji & menggunakan mikrofon.'
          : 'Tidak dapat menguji mikrofon kerana akses masih disekat.'
      );
    }
  }

  async function handleToggleTalk() {
    if (voiceLoopActive || status === 'listening' || status === 'speaking') {
      stopAllAudioAndListening();
      return;
    }
    await handleActivateMicrophone(true);
  }

  function handleQuickSubmit(e: React.FormEvent) {
    e.preventDefault();
    const text = quickText.trim();
    if (!text) return;
    setQuickText('');
    setShowQuickInput(false);
    void processUserQuery(text, voiceLoopRef.current);
  }

  // Border colors: Green = speaking, Yellow = listening, Light Blue = idle/ready
  const portraitBorderClass =
    status === 'speaking'
      ? 'border-emerald-500 ring-2 ring-emerald-400/50'
      : status === 'listening'
      ? 'border-amber-400 ring-2 ring-amber-300/60'
      : 'border-sky-400';

  if (minimized) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <button
          type="button"
          onClick={() => setMinimized(false)}
          className="comic-card flex items-center gap-2 pl-1.5 pr-3 py-1.5 rounded-2xl bg-white hover:scale-105 transition-transform"
          title="Buka Cikgu Digital"
        >
          <div className={`w-9 h-9 rounded-xl overflow-hidden border-2 ${portraitBorderClass}`}>
            <CikguPortraitSvg status={status} />
          </div>
          <span className="font-display font-extrabold text-xs text-slate-900">Cikgu Digital</span>
        </button>
      </div>
    );
  }

  const standaloneUrl = typeof window !== 'undefined' ? window.location.href : '/';

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2 max-w-[340px]">
      {/* Dedicated Microphone Activation & Audio Setup Menu */}
      {showMicMenu && (
        <div
          role="dialog"
          aria-label="Menu Pengaktifan Mikrofon"
          className="comic-card-lg w-full bg-white rounded-2xl p-3.5 space-y-3 text-slate-900"
        >
          <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-emerald-100 border border-slate-900 flex items-center justify-center">
                <Mic className="w-4 h-4 text-[#065F46]" />
              </div>
              <div>
                <div className="font-display font-extrabold text-xs text-slate-950">
                  Menu Pengaktifan Mikrofon
                </div>
                <div className="text-[11px] font-semibold text-slate-600 flex items-center gap-1">
                  {micPermState === 'granted' ? (
                    <>
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                      <span className="text-emerald-700">Mikrofon Dibenarkan</span>
                    </>
                  ) : micPermState === 'denied' || micBlocked ? (
                    <>
                      <ShieldAlert className="w-3 h-3 text-amber-600" />
                      <span className="text-amber-700">Mikrofon Disekat</span>
                    </>
                  ) : (
                    <span>Sedia untuk diaktifkan</span>
                  )}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                stopMicTest();
                setShowMicMenu(false);
              }}
              aria-label="Tutup Menu Mikrofon"
              className="p-1 rounded-lg hover:bg-slate-100 text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-1">
            <label className="block text-[11px] font-bold text-slate-700">
              Bahasa Pengecaman Suara
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setLanguage('ms')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border-2 transition-colors ${
                  language === 'ms'
                    ? 'bg-[#FACC15] border-slate-900 text-slate-950'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                Bahasa Melayu
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold border-2 transition-colors ${
                  language === 'en'
                    ? 'bg-[#FACC15] border-slate-900 text-slate-950'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {audioDevices.length > 0 && (
            <div className="space-y-1">
              <label
                htmlFor="mic-device-select"
                className="block text-[11px] font-bold text-slate-700"
              >
                Pilih Peranti Mikrofon
              </label>
              <select
                id="mic-device-select"
                value={selectedDeviceId}
                onChange={(e) => setSelectedDeviceId(e.target.value)}
                className="w-full text-xs px-2.5 py-1.5 rounded-lg border-2 border-slate-300 bg-white focus:border-slate-900 focus:outline-none"
              >
                {audioDevices.map((dev, idx) => (
                  <option key={dev.deviceId || idx} value={dev.deviceId}>
                    {dev.label || `Mikrofon ${idx + 1}`}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
                <Volume2 className="w-3.5 h-3.5 text-[#065F46]" />
                Ujian Paras Suara
              </span>
              <button
                type="button"
                onClick={() => void handleStartMicTest()}
                className="text-[11px] font-extrabold text-[#065F46] hover:underline"
              >
                {micTesting ? 'Henti Uji' : 'Uji Mikrofon'}
              </button>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-all duration-75"
                style={{ width: `${micLevel}%` }}
              />
            </div>
          </div>

          {(micBlocked || micPermState === 'denied') && (
            <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-2.5 text-[11px] text-amber-950 space-y-1.5 leading-snug">
              <p className="font-extrabold">Cara Membenarkan Mikrofon:</p>
              {isEmbeddedIframe ? (
                <p>
                  Pelayar menyekat permintaan mikrofon di dalam bingkai pratinjau. Klik{' '}
                  <strong>Buka di Tab Baharu</strong> atau benarkan mikrofon pada tetapan tapak
                  pelayar di bar alamat.
                </p>
              ) : (
                <ol className="list-decimal list-inside space-y-0.5">
                  <li>Klik ikon kunci / tetapan tapak di sebelah kiri bar alamat.</li>
                  <li>
                    Tukar <strong>Mikrofon</strong> kepada <strong>Benarkan (Allow)</strong>.
                  </li>
                  <li>
                    Klik <strong>Aktifkan Sekarang</strong> di bawah.
                  </li>
                </ol>
              )}
              {micErrorDetail && <p className="text-amber-800">{micErrorDetail}</p>}
              {isEmbeddedIframe && (
                <a
                  href={standaloneUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full gap-1.5 px-3 py-1.5 rounded-lg bg-[#FACC15] hover:bg-yellow-300 border-2 border-slate-900 text-slate-950 font-extrabold text-[11px]"
                >
                  Buka di Tab Baharu (Aktifkan Mikrofon) ↗
                </a>
              )}
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void handleActivateMicrophone(true)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white border-2 border-slate-900 text-xs font-extrabold"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Aktifkan Sekarang</span>
            </button>
            <button
              type="button"
              onClick={() => {
                stopMicTest();
                setShowMicMenu(false);
                setShowQuickInput(true);
              }}
              className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-900 text-xs font-extrabold text-slate-900"
            >
              Mod Taip
            </button>
          </div>
        </div>
      )}

      {/* Floating Mini Caption Bubble above portrait */}
      {caption && !showMicMenu && (
        <div className="comic-card bg-white/95 backdrop-blur-xs rounded-2xl px-3.5 py-2 text-xs text-slate-800 leading-snug w-full">
          <p className="line-clamp-3">{caption}</p>
        </div>
      )}

      {/* Optional compact 1-line text input when keyboard icon is toggled */}
      {showQuickInput && (
        <form
          onSubmit={handleQuickSubmit}
          className="comic-card w-full bg-white rounded-xl p-1.5 flex items-center gap-1.5"
        >
          <input
            type="text"
            value={quickText}
            onChange={(e) => setQuickText(e.target.value)}
            placeholder="Tanya Cikgu Digital..."
            className="flex-1 text-xs px-2.5 py-1.5 rounded-lg bg-slate-50 focus:outline-none focus:ring-1 focus:ring-[#065F46]"
            autoFocus
          />
          <button
            type="submit"
            aria-label="Hantar Soalan"
            className="p-1.5 rounded-lg bg-[#065F46] text-white hover:bg-[#047857]"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      )}

      {/* Compact Bottom-Right Comic Widget Card */}
      <div className="relative comic-card bg-white rounded-2xl p-2 flex items-center gap-2.5">
        <div
          aria-hidden="true"
          className="pointer-events-none washi-tape-cream absolute -top-2 -left-2 w-8 h-3 -rotate-[25deg]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none washi-tape-cream absolute -top-2 -right-2 w-8 h-3 rotate-[25deg]"
        />
        <div className="relative shrink-0">
          {status === 'listening' && (
            <span className="animate-pulse-ring absolute inset-0 rounded-xl border-2 border-amber-400 pointer-events-none" />
          )}
          <div className={`w-12 h-12 rounded-xl overflow-hidden border-2 bg-slate-50 ${portraitBorderClass}`}>
            <CikguPortraitSvg status={status} />
          </div>
        </div>

        <div className="min-w-0 pr-1">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display font-extrabold text-xs sm:text-sm text-slate-950 whitespace-nowrap">
              Cikgu Digital
            </span>
            <button
              type="button"
              onClick={() => {
                setShowMicMenu(false);
                setMinimized(true);
              }}
              aria-label="Minimumkan Cikgu Digital"
              title="Minimumkan"
              className="w-5 h-5 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center"
            >
              <Minus className="w-3 h-3" />
            </button>
          </div>

          <div className="flex items-center gap-1.5 mt-1">
            {micBlocked ? (
              <button
                type="button"
                onClick={() => setShowMicMenu((v) => !v)}
                className="inline-flex items-center gap-1 text-[11px] font-extrabold text-amber-700 hover:underline whitespace-nowrap"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Aktifkan Mikrofon</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleToggleTalk()}
                className={`inline-flex items-center gap-1 text-[11px] font-extrabold whitespace-nowrap ${
                  voiceLoopActive || status === 'listening' || status === 'speaking'
                    ? 'text-rose-600'
                    : 'text-[#065F46] hover:text-[#047857]'
                }`}
              >
                {voiceLoopActive || status === 'listening' || status === 'speaking' ? (
                  <>
                    <MicOff className="w-3.5 h-3.5" />
                    <span>Henti</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-3.5 h-3.5" />
                    <span>Klik &amp; Bercakap</span>
                  </>
                )}
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                void refreshMicStatus();
                setShowMicMenu((v) => !v);
              }}
              title="Menu Mikrofon"
              aria-label="Menu Mikrofon"
              className={`p-1 rounded-md border transition-colors ${
                showMicMenu
                  ? 'bg-emerald-100 border-slate-900 text-slate-950'
                  : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <SlidersHorizontal className="w-3 h-3" />
            </button>

            <button
              type="button"
              onClick={onToggleWhiteboard}
              title="Papan Putih Visual"
              aria-label="Papan Putih Visual"
              className={`p-1 rounded-md border transition-colors ${
                whiteboardOpen
                  ? 'bg-amber-200 border-slate-900 text-slate-950'
                  : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Monitor className="w-3 h-3" />
            </button>

            <button
              type="button"
              onClick={() => setShowQuickInput((v) => !v)}
              title="Taip Soalan"
              aria-label="Taip Soalan"
              className="p-1 rounded-md bg-slate-50 border border-slate-300 text-slate-700 hover:bg-slate-100"
            >
              <Keyboard className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
