import { useLayoutEffect, useRef } from 'react';
import { useRadhe } from '../hooks/useRadhe';
import './RadheOverlay.css';

export default function RadheOverlay() {
  const { isVisible, isFading, position, cycleKey } = useRadhe();
  const anchorRef = useRef(null);

  useLayoutEffect(() => {
    if (!isVisible || !anchorRef.current) return;
    anchorRef.current.style.setProperty('--radhe-x', `${position.x}px`);
    anchorRef.current.style.setProperty('--radhe-y', `${position.y}px`);
  }, [isVisible, position, cycleKey]);

  if (!isVisible) {
    return null;
  }

  const placementClass =
    position.placement === 'below' ? 'radhe-badge--below' : 'radhe-badge--above';

  return (
    <div
      ref={anchorRef}
      key={cycleKey}
      className={`radhe-badge ${placementClass}${isFading ? ' is-fading' : ''}`}
      aria-live="polite"
      aria-atomic="true"
      lang="hi"
    >
      <span className="radhe-badge__text hindi-text">राधे राधे</span>
    </div>
  );
}
