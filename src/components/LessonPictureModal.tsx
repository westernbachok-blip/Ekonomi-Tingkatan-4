import React, { useEffect, useState } from 'react';
import { ExternalLink, Globe2, Image as ImageIcon, Loader2, X } from 'lucide-react';
import type { WhiteboardPicture } from '../types';
import type { PictureSpecItem } from '../data/lessonPictures';

interface LessonPictureModalProps {
  isOpen: boolean;
  cacheKey: string;
  sectionTitle: string;
  subtitle?: string;
  specs: PictureSpecItem[];
  onClose: () => void;
}

const clientPictureCache = new Map<string, WhiteboardPicture[]>();

function PictureCardImage({ pic }: { pic: WhiteboardPicture }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed || !pic.imageUrl) {
    return (
      <div className="w-full aspect-[16/10] rounded-xl bg-slate-100 border border-slate-200/80 flex flex-col items-center justify-center gap-1.5 text-slate-500 p-4 text-center">
        <Globe2 className="w-6 h-6 text-slate-400" />
        <span className="text-xs font-semibold">Gambar dalam talian tidak dapat dimuatkan.</span>
      </div>
    );
  }

  return (
    <div className="w-full aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 ring-1 ring-slate-900/5">
      <img
        src={pic.imageUrl}
        alt={pic.title}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export function LessonPictureModal({
  isOpen,
  cacheKey,
  sectionTitle,
  subtitle,
  specs,
  onClose,
}: LessonPictureModalProps) {
  const [pictures, setPictures] = useState<WhiteboardPicture[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const cached = clientPictureCache.get(cacheKey);
    if (cached && cached.length > 0) {
      setPictures(cached);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setPictures([]);

    fetch('/api/pictures/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: specs }),
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Search failed'))))
      .then((data: { results?: WhiteboardPicture[] }) => {
        if (cancelled) return;
        const resolved = (Array.isArray(data.results) ? data.results : []).filter(
          (item) => item.source === 'online'
        );
        if (resolved.length > 0) {
          clientPictureCache.set(cacheKey, resolved);
          setPictures(resolved);
        } else {
          setPictures(
            specs.map((s) => ({
              title: s.title,
              caption: s.caption,
              imageUrl: '',
              source: 'online',
            }))
          );
        }
      })
      .catch(() => {
        if (cancelled) return;
        setPictures(
          specs.map((s) => ({
            title: s.title,
            caption: s.caption,
            imageUrl: '',
            source: 'online',
          }))
        );
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, cacheKey, specs]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Galeri Gambar: ${sectionTitle}`}
      className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      onClick={onClose}
    >
      <div
        className="bg-gradient-to-b from-[#E8F8F1] to-[#F2FBF7] rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto border border-emerald-200/90 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-[#E8F8F1]/95 backdrop-blur-sm px-5 sm:px-7 pt-5 pb-3.5 flex items-center justify-between gap-4 border-b border-emerald-200/70 rounded-t-3xl">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#FDE047] border border-amber-300/80 shadow-xs text-slate-900 flex items-center justify-center shrink-0">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                Galeri Gambar Dalam Talian
              </div>
              <h2 className="font-display font-extrabold text-base sm:text-xl text-slate-900 truncate">
                {sectionTitle}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup Galeri Gambar"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold shadow-xs transition-colors shrink-0"
          >
            <X className="w-3.5 h-3.5" />
            <span>Tutup</span>
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-4">
          {subtitle && (
            <p className="text-xs sm:text-sm font-medium text-slate-700 px-1">
              {subtitle}
            </p>
          )}

          {loading ? (
            <div className="py-16 flex flex-col items-center justify-center gap-3 text-center">
              <Loader2 className="w-8 h-8 animate-spin text-emerald-700" />
              <div className="font-display font-extrabold text-base text-slate-900">
                Mencari gambar dalam talian berkaitan kandungan...
              </div>
              <p className="text-xs text-slate-600 max-w-md">
                Menghimpunkan foto rujukan dalam talian yang paling hampir dengan topik perbincangan ini.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {pictures.map((pic, idx) => {
                const warmPill = idx % 3 !== 2;
                return (
                  <div
                    key={`${cacheKey}-${idx}`}
                    className="rounded-2xl bg-white p-3.5 shadow-[0_6px_22px_rgba(15,23,42,0.06)] border border-emerald-950/5 hover:shadow-[0_10px_28px_rgba(6,95,70,0.10)] transition-shadow flex flex-col gap-3"
                  >
                    <PictureCardImage pic={pic} />
                    <div className="px-0.5 pb-1 space-y-1.5 flex-1">
                      <div className="flex items-start justify-between gap-2.5">
                        <h3 className="font-display font-extrabold text-sm sm:text-[15px] text-slate-900 leading-snug">
                          {pic.title}
                        </h3>
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-[11px] font-semibold whitespace-nowrap shrink-0 ${
                            warmPill
                              ? 'bg-[#FEF9C3] border-amber-200/90 text-slate-700'
                              : 'bg-[#E6F7F0] border-emerald-200/90 text-emerald-800'
                          }`}
                        >
                          <span>Carian Dalam Talian</span>
                          <ExternalLink className="w-2.5 h-2.5 opacity-80" />
                        </span>
                      </div>
                      {pic.caption && (
                        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                          {pic.caption}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
