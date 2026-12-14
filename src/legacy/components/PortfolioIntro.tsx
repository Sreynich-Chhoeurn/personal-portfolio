import { useEffect, useRef, useState } from "react";
import { ArrowRight, Volume2, VolumeX } from "lucide-react";

const INTRO_VIDEO = "/Woman_typing_at_desk_c141cd34.mp4";

export default function PortfolioIntro() {
  const [isVisible, setIsVisible] = useState(true);
  const [isLeaving, setIsLeaving] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeTimerRef = useRef<number | undefined>(undefined);

  const dismissIntro = () => {
    if (isLeaving) return;

    setIsLeaving(true);
    closeTimerRef.current = window.setTimeout(() => setIsVisible(false), 420);
  };

  const toggleSound = () => {
    const video = videoRef.current;
    const nextMuted = !isMuted;

    setIsMuted(nextMuted);

    if (!video) return;

    video.muted = nextMuted;
    void video.play();
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    void video.play().catch(() => {
      // Muted autoplay is supported by modern browsers. The visible skip action
      // still lets visitors enter the portfolio if a browser blocks playback.
    });

    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <section
      className={isLeaving ? "portfolio-intro is-leaving" : "portfolio-intro"}
      aria-label="Portfolio introduction"
    >
      <video
        ref={videoRef}
        className="portfolio-intro-video"
        autoPlay
        loop
        muted={isMuted}
        playsInline
        preload="auto"
        onError={dismissIntro}
      >
        <source src={INTRO_VIDEO} type="video/mp4" />
      </video>
      <div className="portfolio-intro-copy">
        <p className="portfolio-intro-kicker">Hello, I&apos;m</p>
        <h1>Sreynich Chhoeurn</h1>
        <p className="portfolio-intro-role">Junior Full-Stack Developer</p>
        <p className="portfolio-intro-summary">
          Building thoughtful digital experiences with clarity and care.
        </p>
      </div>
      <button className="portfolio-intro-skip" type="button" onClick={dismissIntro}>
        Enter portfolio <ArrowRight size={17} aria-hidden="true" />
      </button>
      <button
        className="portfolio-intro-sound"
        type="button"
        onClick={toggleSound}
        aria-pressed={!isMuted}
      >
        {isMuted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
        {isMuted ? "Enable sound" : "Sound on"}
      </button>
    </section>
  );
}
