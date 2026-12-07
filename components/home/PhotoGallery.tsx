"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import type { Img } from "@/lib/content";
import { ArrowIcon, CloseIcon } from "../icons";

/* The fanned photo stack beside the letter. Each photo opens a full-screen
   gallery: arrows, arrow keys and swipe move through it, Escape closes. */
export function PhotoGallery({ photos }: { photos: Img[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const n = photos.length;

  const go = useCallback((step: number) => setIndex((i) => (i === null ? i : (i + step + n) % n)), [n]);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    if (index !== null && !d.open) d.showModal();
    if (index === null && d.open) d.close();
  }, [index]);

  const photo = index === null ? null : photos[index];

  return (
    <>
      <div className="lr-stack">
        {photos.map((p, i) => (
          <button type="button" className="lr-photo" key={p.src} style={{ "--i": i } as CSSProperties} onClick={() => setIndex(i)} aria-label={`View photo ${i + 1} of ${n}: ${p.alt}`}>
            <Image src={p.src} alt="" width={p.width} height={p.height} sizes="(max-width: 900px) 45vw, 300px" />
          </button>
        ))}
        <span className="lr-hint" aria-hidden="true">
          Tap a photo to view
        </span>
      </div>

      <dialog
        ref={dialog}
        className="gal"
        aria-label="Photo gallery"
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setIndex(null);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          touchX.current = null;
        }}
      >
        {photo && (
          <>
            <figure className="gal-fig" key={photo.src}>
              <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes="90vw" />
              <figcaption>
                <span className="num">
                  {index! + 1} / {n}
                </span>
                {photo.alt}
              </figcaption>
            </figure>
            <button type="button" className="gal-btn gal-prev" onClick={() => go(-1)} aria-label="Previous photo">
              <ArrowIcon />
            </button>
            <button type="button" className="gal-btn gal-next" onClick={() => go(1)} aria-label="Next photo">
              <ArrowIcon />
            </button>
            <button type="button" className="gal-close" onClick={() => setIndex(null)} aria-label="Close gallery">
              <CloseIcon />
            </button>
            <div className="gal-thumbs">
              {photos.map((p, i) => (
                <button type="button" key={p.src} className={i === index ? "is-on" : undefined} onClick={() => setIndex(i)} aria-label={`Photo ${i + 1}`} aria-current={i === index}>
                  <Image src={p.src} alt="" width={p.width} height={p.height} sizes="64px" />
                </button>
              ))}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
