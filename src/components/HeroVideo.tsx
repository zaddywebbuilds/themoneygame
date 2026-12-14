import { useEffect, useRef, useState } from 'react';
import { siteConfig } from '../data/siteConfig';

/**
 * The product animation in the hero.
 * Starts by itself, silent, as soon as the page opens, inline on phones. No controls.
 * It plays once and rests on its last frame; it pauses while scrolled away and resumes on return.
 * Only visitors who ask their device for reduced motion see the still poster.
 */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [motion, setMotion] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setMotion(false);
  }, []);

  useEffect(() => {
    const v = ref.current;
    if (!v || !motion) return;
    v.muted = true;
    const start = () => {
      if (v.paused && !v.ended) v.play().catch(() => {});
    };
    start();
    v.addEventListener('canplay', start);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
        else if (!v.paused) v.pause();
      },
      { threshold: 0 },
    );
    io.observe(v);
    // Some phones block autoplay until the first touch: start on that touch too.
    const onTouch = () => start();
    window.addEventListener('touchstart', onTouch, { once: true, passive: true });
    window.addEventListener('scroll', onTouch, { once: true, passive: true });
    return () => {
      io.disconnect();
      v.removeEventListener('canplay', start);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('scroll', onTouch);
    };
  }, [motion]);

  return (
    <div className="hero-video">
      <video
        ref={ref}
        className="hero-video-el"
        src={motion ? siteConfig.commercialVideoUrl : undefined}
        poster={siteConfig.commercialVideoPoster}
        width={siteConfig.commercialVideoWidth}
        height={siteConfig.commercialVideoHeight}
        muted
        autoPlay={motion}
        playsInline
        disablePictureInPicture
        preload={motion ? 'auto' : 'none'}
        aria-label="THE MONEY GAME product animation"
      />
    </div>
  );
}
