"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import MacWindow from "@/components/projects/MacWindow";
import MorphLink from "@/components/projects/MorphLink";

interface ProjectVideoProps {
  title: string;
  src: string;
  label: string;
  /** Optional link to the project page. The pause button is in the title bar, outside of it. */
  link?: { href: string; label: string };
  playLabel: string;
  pauseLabel: string;
}

export default function ProjectVideo({
  title,
  src,
  label,
  link,
  playLabel,
  pauseLabel,
}: ProjectVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const shouldPlay = useRef(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) shouldPlay.current = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || video.closest("[inert]")) video.pause();
        else if (shouldPlay.current) video.play().catch(() => {});
      },
      { threshold: 0.4 }
    );
    observer.observe(video);

    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;

    shouldPlay.current = video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  const video = (
    <video
      ref={videoRef}
      src={`${src}.mp4`}
      poster={`${src}.jpg`}
      aria-label={label}
      className="aspect-video w-full object-cover"
      width={1280}
      height={720}
      muted
      loop
      playsInline
      preload="none"
      onPlay={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
    />
  );

  const pause = (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? pauseLabel : playLabel}
      className="relative -mr-4 ml-auto flex h-9 w-11 cursor-pointer items-center justify-center text-neutral-400 transition-colors hover:text-white"
    >
      {playing ? <Pause size={15} aria-hidden /> : <Play size={15} aria-hidden />}
    </button>
  );

  return (
    <MacWindow title={title} action={pause}>
      {link ? (
        <MorphLink {...link} className="block">
          {video}
        </MorphLink>
      ) : (
        video
      )}
    </MacWindow>
  );
}
