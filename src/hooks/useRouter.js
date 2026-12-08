import { useContext } from 'react';
import { RouterContext } from '../context/routerContextObj';

export function useRouter() {
  return useContext(RouterContext);
}
