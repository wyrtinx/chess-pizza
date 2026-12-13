import { useEffect, useRef, useState } from 'react';

const SHOW_DELAY_MS = 300;
const MIN_VISIBLE_MS = 300;

export function usePendingIndicator(pending: boolean) {
  const [visible, setVisible] = useState(false);
  const shownAt = useRef(0);

  useEffect(() => {
    if (pending && !visible) {
      const timer = window.setTimeout(() => {
        shownAt.current = Date.now();
        setVisible(true);
      }, SHOW_DELAY_MS);
      return () => window.clearTimeout(timer);
    }
    if (!pending && visible) {
      const left = MIN_VISIBLE_MS - (Date.now() - shownAt.current);
      const timer = window.setTimeout(() => setVisible(false), Math.max(left, 0));
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [pending, visible]);

  return visible;
}
