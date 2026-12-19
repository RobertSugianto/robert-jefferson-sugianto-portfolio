import { useEffect } from 'react';

export function useHeroParallax(heroLayerRef, projectsSectionRef) {
  useEffect(() => {
    let rafId = null;

    const updateParallax = () => {
      rafId = null;
      const heroLayer = heroLayerRef.current;
      const projectSection = projectsSectionRef.current;
      if (!heroLayer || !projectSection) return;

      const projRect = projectSection.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const progress = Math.min(
        1,
        Math.max(0, (viewportHeight - projRect.top) / (viewportHeight * 0.7))
      );

      const maxBlur = window.innerWidth < 768 ? 8 : 10;
      const blurPx = (progress * maxBlur).toFixed(1);
      const scale = (1 + progress * 0.03).toFixed(3);

      heroLayer.style.filter = progress > 0 ? `blur(${blurPx}px)` : 'none';
      heroLayer.style.transform = progress > 0 ? `scale(${scale})` : 'scale(1)';
    };

    const onScrollOrResize = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateParallax);
      }
    };

    updateParallax();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [heroLayerRef, projectsSectionRef]);
}

export default useHeroParallax;
