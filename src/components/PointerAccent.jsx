import React, { useEffect, useRef } from 'react';
import './PointerAccent.css';

export default function PointerAccent() {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const rafRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    if (!isDesktop) return;

    const onMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;
    };

    const tick = () => {
      const { x, y } = pos.current;
      if (outerRef.current && innerRef.current) {
        outerRef.current.style.transform = `translate3d(${x - 10}px, ${y - 10}px, 0)`; // 20px outer -> center
        innerRef.current.style.transform = `translate3d(${x - 3}px, ${y - 3}px, 0)`; // 6px inner -> center
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    document.addEventListener('mousemove', onMove);
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener('mousemove', onMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <div ref={outerRef} className="pointer-accent-outer" aria-hidden="true" />
      <div ref={innerRef} className="pointer-accent-inner" aria-hidden="true" />
    </>
  );
}
