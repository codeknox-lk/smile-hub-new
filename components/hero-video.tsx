"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type HeroVideoProps = { mediaClassName: string };

/** Shows a sharp first frame straight away, then plays the video once the page has finished loading. */
export function HeroVideo({ mediaClassName }: HeroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (connection?.saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: number | undefined;
    const start = () => {
      timer = window.setTimeout(() => {
        setSrc(window.matchMedia("(min-width: 1024px)").matches ? "/videos/hero-1080.mp4" : "/videos/hero-mobile.mp4");
      }, 600);
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(timer);
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  };

  return (
    <>
      <picture>
        <source media="(min-width: 1024px)" srcSet="/images/hero-poster.webp" />
        <img src="/images/hero-poster-mobile.webp" alt="" fetchPriority="high" className={mediaClassName} />
      </picture>
      {src ? (
        <video
          ref={videoRef}
          src={src}
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => { setReady(true); setPaused(false); }}
          onPause={() => setPaused(true)}
          className={`${mediaClassName} transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
        />
      ) : null}
      {ready ? (
        <button
          type="button"
          onClick={toggle}
          aria-label={paused ? "Play background video" : "Pause background video"}
          className="absolute right-4 top-28 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--line)] bg-white/90 text-[color:var(--ink)] shadow-sm transition-colors hover:bg-white sm:right-8 lg:top-36"
        >
          {paused ? <Play aria-hidden="true" className="h-4 w-4" /> : <Pause aria-hidden="true" className="h-4 w-4" />}
        </button>
      ) : null}
    </>
  );
}
