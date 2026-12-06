"use client";

import { useEffect, useRef } from "react";
import type { HomeHero } from "@/lib/content";
import { CloseIcon, PlayIcon } from "./icons";

/* A muted preview that loops while on screen; clicking it plays the full film in a dialog. */
export function Showreel({ preview, film, poster, title, caption }: HomeHero["showreel"]) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const clipRef = useRef<HTMLVideoElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const filmRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const clip = clipRef.current;
    if (!clip || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        clip.preload = "auto";
        clip.play().catch(() => {});
      } else clip.pause();
    });
    io.observe(clip);
    return () => io.disconnect();
  }, []);

  const open = () => {
    dialogRef.current?.showModal();
    filmRef.current?.play().catch(() => {});
  };
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button className="reel" ref={btnRef} type="button" aria-haspopup="dialog" onClick={open}>
        <video ref={clipRef} className="reel-clip" src={preview} poster={poster} muted loop playsInline preload="none" aria-hidden="true" />
        <span className="reel-play" aria-hidden="true">
          <PlayIcon />
        </span>
        <span className="reel-label">
          <b>{title}</b>
          <small>{caption}</small>
        </span>
      </button>

      <dialog
        className="reel-dialog"
        ref={dialogRef}
        aria-label={title}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onClose={() => {
          filmRef.current?.pause();
          btnRef.current?.focus();
        }}
      >
        <button className="reel-close" type="button" aria-label="Close video" onClick={close}>
          <CloseIcon />
        </button>
        <video ref={filmRef} controls playsInline preload="none" poster={poster}>
          <source src={film} type="video/mp4" />
        </video>
      </dialog>
    </>
  );
}
