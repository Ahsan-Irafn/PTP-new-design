"use client";

import { useEffect, useRef, useState } from "react";

export default function HeroBackground({ poster }) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => {
      video.muted = true;
      if (preference.matches) video.pause();
      else video.play().catch(() => setPlaying(false));
    };
    syncPreference();
    preference.addEventListener("change", syncPreference);
    return () => {
      preference.removeEventListener("change", syncPreference);
      video.pause();
    };
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.muted = true;
      video.play().catch(() => setPlaying(false));
    } else video.pause();
  }

  return <>
    <div className="hero-motion-media" aria-hidden="true">
      <video
        ref={videoRef}
        className="hero-background-video"
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => { setFailed(true); setPlaying(false); }}
      >
        <source src="/videos/construction-hero.mp4" type="video/mp4" />
      </video>
    </div>
    {!failed && <button type="button" className="hero-video-toggle" onClick={togglePlayback} aria-label={playing ? "Pause background video" : "Play background video"}>
      <span aria-hidden="true">{playing ? "\u2161" : "\u25b6"}</span>
      {playing ? "Pause video" : "Play video"}
    </button>}
  </>;
}
