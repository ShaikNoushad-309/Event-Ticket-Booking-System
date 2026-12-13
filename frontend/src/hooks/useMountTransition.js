import { useEffect, useState } from "react";

/**
 * Keeps an element mounted long enough to play its exit transition.
 * mounted → render it at all; visible → apply the "open" classes.
 */
export default function useMountTransition(isOpen, duration = 300) {
  const [mounted, setMounted] = useState(isOpen);
  const [visible, setVisible] = useState(isOpen);

  useEffect(() => {
    let timer;
    if (isOpen) {
      setMounted(true);
      timer = setTimeout(() => setVisible(true), 10); // next frame → enter transition
    } else {
      setVisible(false);
      timer = setTimeout(() => setMounted(false), duration);
    }
    return () => clearTimeout(timer);
  }, [isOpen, duration]);

  return { mounted, visible };
}
