import { useCallback, useLayoutEffect, useRef, useState } from 'react';

const ALL_ANIM_CLASSES = [
  'anim-from-right',
  'anim-from-left',
  'anim-from-bottom',
  'anim-from-top',
];

export function useDirectionalSwipe({
  initialIndex = 0,
  forwardClass = 'anim-from-right',
  backwardClass = 'anim-from-left',
} = {}) {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [transitionState, setTransitionState] = useState({
    dirClass: '',
    tick: 0,
  });
  const containerRef = useRef(null);

  const selectIndex = useCallback(
    (nextIndex) => {
      setActiveIndex((prevIndex) => {
        if (nextIndex === prevIndex) return prevIndex;
        const dirClass = nextIndex > prevIndex ? forwardClass : backwardClass;
        setTransitionState((prev) => ({
          dirClass,
          tick: prev.tick + 1,
        }));
        return nextIndex;
      });
    },
    [forwardClass, backwardClass]
  );

  const resetIndex = useCallback((nextIndex = 0) => {
    setActiveIndex(nextIndex);
    setTransitionState((prev) => ({ dirClass: '', tick: prev.tick }));
  }, []);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el || !transitionState.dirClass) return;
    el.classList.remove(...ALL_ANIM_CLASSES);
    void el.offsetWidth;
    el.classList.add(transitionState.dirClass);
  }, [transitionState]);

  return {
    activeIndex,
    selectIndex,
    resetIndex,
    containerRef,
  };
}

export default useDirectionalSwipe;
