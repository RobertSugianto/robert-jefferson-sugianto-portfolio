import { useEffect } from 'react';

export function useHeroParallax(heroLayerRef, projectsSectionRef) {
  useEffect(() => {
    let rafId = null;

    const updateParallax = () => {
      rafId = null;
      const heroLayer = heroLayerRef.current;
      const projectSection = projectsSectionRef.current;
      if (!heroLayer || !projectSection) return;

      const scrollY = window.scrollY || window.pageYOffset || 0;

      // Always keep hero sharp when at the very top (fixes tablet/phone stuck blur)
      if (scrollY <= 4) {
        heroLayer.style.filter = 'none';
        heroLayer.style.transform = 'scale(1)';
        return;
      }

      const heroHeight = heroLayer.offsetHeight || 1;
      const endScroll = Math.max(heroHeight * 0.75, 280);
      const progress = Math.min(1, Math.max(0, scrollY / endScroll));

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
