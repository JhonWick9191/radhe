import { createContext } from 'react';

export const RadheContext = createContext({
  isVisible: false,
  isFading: false,
  position: { x: 0, y: 0, placement: 'above' },
  cycleKey: 0,
  triggerRadhe: () => {},
});
