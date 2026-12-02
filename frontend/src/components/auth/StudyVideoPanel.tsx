'use client';

import React, { useEffect, useRef } from 'react';

const videoSources = {
  login: '/videos/auth-login-study.mp4',
  signup: '/videos/auth-signup-study.mp4',
};

interface StudyVideoPanelProps {
  variant: 'login' | 'signup';
  className?: string;
}

export default function StudyVideoPanel({
  variant,
  className = '',
}: StudyVideoPanelProps) {
  const src = videoSources[variant];
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    const attemptPlay = () => {
      video.play().catch(() => {
        // Ignore autoplay promise rejections on restricted environments
      });
    };

    attemptPlay();
    video.addEventListener('canplay', attemptPlay);
    return () => {
      video.removeEventListener('canplay', attemptPlay);
    };
  }, [src]);

  return (
    <div
      className={`absolute inset-0 w-full h-full overflow-hidden pointer-events-none ${className}`}
    >
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        controls={false}
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover object-center"
        src={src}
      />
      <div className="absolute inset-0 bg-black/30 pointer-events-none" />
    </div>
  );
}