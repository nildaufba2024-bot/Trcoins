"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

function clock(seconds: number) {
  const value = Math.floor(Number.isFinite(seconds) ? seconds : 0);
  return `${Math.floor(value / 60)}:${String(value % 60).padStart(2, "0")}`;
}

function VideoIcon({ name }: { name: "play" | "pause" | "sound" | "muted" | "expand" }) {
  const path = {
    play: <path d="m7 4 14 8-14 8z" fill="currentColor" stroke="none" />,
    pause: <><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor" stroke="none" /></>,
    sound: <><path d="M4 9v6h4l5 4V5L8 9H4Z" /><path d="M16 9a4 4 0 0 1 0 6M18 6a8 8 0 0 1 0 12" /></>,
    muted: <><path d="M4 9v6h4l5 4V5L8 9H4Z" /><path d="m17 9 5 6m0-6-5 6" /></>,
    expand: <><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" /></>,
  }[name];
  return <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{path}</svg>;
}

export function HomeVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const [muted, setMuted] = useState(true);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(6);

  useEffect(() => {
    const onFullscreenChange = () => {
      if (!document.fullscreenElement && videoRef.current) videoRef.current.controls = false;
    };
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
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

  function toggleAudio() {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  }

  async function expandVideo() {
    const video = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!video) return;
    video.controls = true;
    if (video.requestFullscreen) {
      try { await video.requestFullscreen(); } catch { video.controls = false; }
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    } else {
      video.controls = false;
    }
  }

  return <div className={`home-video-stage${started ? " is-started" : ""}${playing ? " is-playing" : ""}`}>
    <div className="home-video-cover" aria-hidden="true">
      <picture className="home-video-cover-ball"><source type="image/avif" srcSet="/assets/tr-visual-v2/service-matches-640.avif 1x, /assets/tr-visual-v2/service-matches-1000.avif 2x" /><img src="/assets/tr-visual-v2/service-matches-640.webp" alt="" width="640" height="427" /></picture>
      <picture className="home-video-cover-coin"><source type="image/avif" srcSet="/assets/gtr/elements/coin-element-192.avif" /><img src="/assets/gtr/elements/coin-element-192.webp" alt="" width="192" height="128" /></picture>
      <div className="home-video-cover-copy"><span className="home-video-cover-game">EA FC <em>27</em></span><strong>SUAS COINS<br />NO <em>EA FC 27</em></strong><span className="home-video-cover-proof"><Icon name="i-game" /> PS/Xbox e PC <Icon name="i-bolt" /> 3 métodos</span></div>
    </div>
    <video ref={videoRef} className="home-video-film" muted={muted} playsInline preload="metadata" poster="/assets/video/tr-coins-home-cover.webp" aria-label="Vídeo TR COINS em formato vertical" onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)} onTimeUpdate={(event) => setPosition(event.currentTarget.currentTime)} onPlay={() => { setStarted(true); setPlaying(true); }} onPause={() => setPlaying(false)} onEnded={(event) => { event.currentTarget.currentTime = 0; setPosition(0); setPlaying(false); setStarted(false); }}>
      <source src="/assets/video/tr-coins-opening-audio-540.mp4" type="video/mp4" media="(max-width: 650px)" />
      <source src="/assets/video/tr-coins-opening-audio-720.mp4" type="video/mp4" />
    </video>
    {!playing && <button className="home-video-play" type="button" onClick={togglePlayback} aria-label="Reproduzir vídeo"><VideoIcon name="play" /></button>}
    <div className="home-video-controls" aria-label="Controles do vídeo">
      <button type="button" className="home-video-control" onClick={togglePlayback} aria-label={playing ? "Pausar vídeo" : "Reproduzir vídeo"}><VideoIcon name={playing ? "pause" : "play"} /></button>
      <span className="home-video-clock">{clock(position)} / {clock(duration)}</span>
      <input type="range" aria-label="Progresso do vídeo" min="0" max={duration || 6} step="0.1" value={position} onChange={(event) => { const video = videoRef.current; if (video) video.currentTime = Number(event.target.value); setPosition(Number(event.target.value)); }} />
      <button type="button" className="home-video-control" onClick={toggleAudio} aria-label={muted ? "Ativar áudio" : "Silenciar vídeo"}><VideoIcon name={muted ? "muted" : "sound"} /></button>
      <button type="button" className="home-video-control" onClick={expandVideo} aria-label="Expandir vídeo"><VideoIcon name="expand" /></button>
    </div>
  </div>;
}
