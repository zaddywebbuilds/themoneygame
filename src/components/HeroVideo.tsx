import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

/**
 * The product animation in the hero.
 * Muted autoplay once it is meaningfully on screen, inline on phones, paused when scrolled away.
 * It does not loop: it rests on its last frame with a replay control.
 * Reduced motion or data saving shows the poster only, with a play control.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState<'idle' | 'playing' | 'paused' | 'ended'>('idle');
  const [muted, setMuted] = useState(true);
  const [src, setSrc] = useState<string | undefined>(undefined);
  const autoplay = useRef(true);
  const pendingPlay = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (reduce || conn?.saveData) autoplay.current = false;

    const attach = () => setSrc(siteConfig.commercialVideoUrl);
    if (!autoplay.current) return;
    if (document.readyState === 'complete') {
      const id = window.setTimeout(attach, 200);
      return () => window.clearTimeout(id);
    }
    window.addEventListener('load', attach, { once: true });
    return () => window.removeEventListener('load', attach);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    if (pendingPlay.current) {
      pendingPlay.current = false;
      v.play().catch(() => {});
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.45) {
          if (autoplay.current && v.paused && !v.ended) v.play().catch(() => {});
        } else if (!v.paused) {
          v.pause();
        }
      },
      { threshold: [0, 0.45, 1] },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  const play = () => {
    const v = ref.current;
    if (!v) return;
    if (!src) {
      autoplay.current = true;
      pendingPlay.current = true;
      setSrc(siteConfig.commercialVideoUrl);
      return;
    }
    if (v.ended) v.currentTime = 0;
    v.play().catch(() => {});
  };
  const pause = () => {
    autoplay.current = false;
    ref.current?.pause();
  };
  const toggleSound = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
    if (!v.muted && v.paused) play();
  };

  return (
    <div className={`hero-video is-${state}`}>
      <video
        ref={ref}
        className="hero-video-el"
        src={src}
        poster={siteConfig.commercialVideoPoster}
        width={siteConfig.commercialVideoWidth}
        height={siteConfig.commercialVideoHeight}
        muted
        playsInline
        preload="none"
        aria-label="THE MONEY GAME product animation"
        onPlay={() => setState('playing')}
        onPause={(e) => setState(e.currentTarget.ended ? 'ended' : 'paused')}
        onEnded={() => setState('ended')}
      />
      <div className="hero-video-controls">
        {state === 'playing' ? (
          <button type="button" className="vid-btn" onClick={pause} aria-label="Pause the animation">
            <Pause size={16} strokeWidth={1.6} aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            className="vid-btn"
            onClick={play}
            aria-label={state === 'ended' ? 'Replay the animation' : 'Play the animation'}
          >
            {state === 'ended' ? (
              <RotateCcw size={16} strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Play size={16} strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
        )}
        {siteConfig.commercialVideoHasAudio && (
          <button
            type="button"
            className="vid-btn"
            onClick={toggleSound}
            aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
            aria-pressed={!muted}
          >
            {muted ? <VolumeX size={16} strokeWidth={1.6} aria-hidden="true" /> : <Volume2 size={16} strokeWidth={1.6} aria-hidden="true" />}
          </button>
        )}
      </div>
    </div>
  );
}
