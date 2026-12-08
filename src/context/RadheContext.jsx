import { useCallback, useEffect, useRef, useState } from 'react';
import { RadheContext } from './radheContextObj';

const HOLD_DURATION_MS = 650;
const FADE_DURATION_MS = 300;

function computeAnchorPosition(element) {
  if (!(element instanceof Element)) {
    return {
      x: Math.round(window.innerWidth / 2),
      y: 72,
      placement: 'below',
    };
  }

  const rect = element.getBoundingClientRect();
  const isHomeNavLink =
    element.tagName === 'A' &&
    element.getAttribute('href') === '/' &&
    Boolean(element.closest('nav'));

  const clampedX = Math.round(
    Math.min(Math.max(rect.left + rect.width / 2, 54), window.innerWidth - 54)
  );

  if (isHomeNavLink) {
    return {
      x: clampedX,
      y: Math.max(20, Math.round(rect.top - 2)),
      placement: 'above',
    };
  }

  if (rect.top > 40) {
    return {
      x: clampedX,
      y: Math.round(rect.top - 6),
      placement: 'above',
    };
  }

  return {
    x: clampedX,
    y: Math.round(rect.bottom + 6),
    placement: 'below',
  };
}

export function RadheProvider({ children }) {
  const [state, setState] = useState({
    isVisible: false,
    isFading: false,
    position: { x: 0, y: 0, placement: 'above' },
    cycleKey: 0,
  });

  const fadeTimerRef = useRef(null);
  const hideTimerRef = useRef(null);
  const lastTriggerRef = useRef(0);

  const clearTimers = useCallback(() => {
    if (fadeTimerRef.current) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    if (hideTimerRef.current) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const triggerRadhe = useCallback(
    (targetElement = null) => {
      const now = Date.now();
      if (now - lastTriggerRef.current < 160) {
        return;
      }
      lastTriggerRef.current = now;

      clearTimers();
      const position = computeAnchorPosition(targetElement);

      setState((prev) => ({
        isVisible: true,
        isFading: false,
        position,
        cycleKey: prev.cycleKey + 1,
      }));

      fadeTimerRef.current = window.setTimeout(() => {
        setState((prev) => ({ ...prev, isFading: true }));
        fadeTimerRef.current = null;
      }, HOLD_DURATION_MS);

      hideTimerRef.current = window.setTimeout(() => {
        setState((prev) => ({ ...prev, isVisible: false, isFading: false }));
        hideTimerRef.current = null;
      }, HOLD_DURATION_MS + FADE_DURATION_MS);
    },
    [clearTimers]
  );

  useEffect(() => {
    const handleDocumentClick = (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const clickable = target.closest(
        'button, [role="button"], .btn, nav a, footer a, .navbar-brand'
      );
      if (!clickable || clickable.hasAttribute('disabled')) return;

      triggerRadhe(clickable);
    };

    document.addEventListener('click', handleDocumentClick, true);
    return () => {
      document.removeEventListener('click', handleDocumentClick, true);
      clearTimers();
    };
  }, [triggerRadhe, clearTimers]);

  return (
    <RadheContext.Provider value={{ ...state, triggerRadhe }}>
      {children}
    </RadheContext.Provider>
  );
}
