import { useContext } from 'react';
import { RadheContext } from '../context/radheContextObj';

export function useRadhe() {
  return useContext(RadheContext);
}
