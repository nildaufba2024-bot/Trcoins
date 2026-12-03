"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function HomeVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      videoRef.current?.pause();
      setPlaying(false);
    }
  }, []);

  async function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      try {
        await video.play();
      } catch {
        setPlaying(false);
      }
    } else {
      video.pause();
    }
  }

  return <div className="home-video-stage">
    <div className="home-video-media">
      <video ref={videoRef} autoPlay muted loop playsInline preload="metadata" poster="/assets/video/tr-coins-opening-poster.webp" aria-label="Vídeo de abertura TR COINS com moedas douradas e futebol" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source src="/assets/video/tr-coins-opening-540.mp4" type="video/mp4" media="(max-width: 650px)" />
        <source src="/assets/video/tr-coins-opening-720.mp4" type="video/mp4" />
      </video>
      <button className="home-video-toggle" type="button" onClick={togglePlayback} aria-label={playing ? "Pausar vídeo" : "Reproduzir vídeo"}>{playing ? "Pausar" : "Reproduzir"}</button>
    </div>
    <div className="home-video-copy">
      <p className="eyebrow">TR COINS · EA FC 27</p>
      <h1>SEU TIME.<br />SEU JOGO.<br /><em>SUAS COINS.</em></h1>
      <p className="home-video-lead">Escolha o que precisa e continue pela tela certa.</p>
      <Link className="button button-lime home-video-cta" href="/coins">Comprar coins</Link>
    </div>
  </div>;
}
