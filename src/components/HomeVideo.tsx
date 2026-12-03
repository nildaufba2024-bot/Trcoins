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
  const [duration, setDuration] = useState(10);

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
      <picture className="home-video-cover-ball"><img src="/assets/home-model/video-ball.webp" alt="" width="696" height="744" /></picture>
      <div className="home-video-cover-copy"><span className="home-video-cover-game"><span className="home-video-cover-ea">EA<br />SPORTS</span><span className="home-video-cover-fc">FC<em>27</em></span></span><strong>SUAS COINS<br />NO <em>EA FC 27</em></strong><span className="home-video-cover-proof"><span><Icon name="i-game" />PS / XBOX e PC</span><span><Icon name="i-bolt" />3 MÉTODOS</span><span><Icon name="i-shield" />SEGURANÇA</span></span></div>
    </div>
    <video ref={videoRef} className="home-video-film" muted={muted} playsInline preload="metadata" poster="/assets/video/tr-coins-home-cover.webp" aria-label="Vídeo horizontal TR COINS" onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)} onTimeUpdate={(event) => setPosition(event.currentTarget.currentTime)} onPlay={() => { setStarted(true); setPlaying(true); }} onPause={() => setPlaying(false)} onEnded={(event) => { event.currentTarget.currentTime = 0; setPosition(0); setPlaying(false); setStarted(false); }}>
      <source src="/assets/video/tr-coins-new-10s.mp4" type="video/mp4" />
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
