import React, { useEffect, useRef } from 'react';
import './CustomCursor.css';

export default function CustomCursor() {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const rafRef = useRef(null);
  const posRef = useRef({ x: 0, y: 0 });
  const visibleRef = useRef(true);

  useEffect(() => {
    // Hide on small screens
    const isDesktop = window.matchMedia('(min-width: 768px)').matches;
    if (!isDesktop) return;

    const move = (e) => {
      posRef.current.x = e.clientX;
      posRef.current.y = e.clientY;
    };

    const onEnterLeave = (e) => {
      const tgt = e.target;
      const hovering = !!tgt.closest && !!tgt.closest('a, button');
      if (hovering) {
        outerRef.current.classList.add('cursor-hover');
        innerRef.current.classList.add('cursor-hover');
      } else {
        outerRef.current.classList.remove('cursor-hover');
        innerRef.current.classList.remove('cursor-hover');
      }
    };

    const loop = () => {
      const { x, y } = posRef.current;
      if (outerRef.current && innerRef.current) {
        outerRef.current.style.transform = `translate3d(${x - 16}px, ${y - 16}px, 0)`;
        innerRef.current.style.transform = `translate3d(${x - 4}px, ${y - 4}px, 0)`;
      }
      rafRef.current = requestAnimationFrame(loop);
    };

    document.addEventListener('mousemove', move);
    document.addEventListener('mouseover', onEnterLeave);
    document.addEventListener('mouseout', onEnterLeave);
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', onEnterLeave);
      document.removeEventListener('mouseout', onEnterLeave);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Do not render on small screens — CSS also hides it below 768px
  return (
    <>
      <div ref={outerRef} className="custom-cursor-outer" aria-hidden="true"></div>
      <div ref={innerRef} className="custom-cursor-inner" aria-hidden="true"></div>
    </>
  );
}
