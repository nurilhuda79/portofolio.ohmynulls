import React, { useEffect, useState, useRef } from 'react';

export default function CustomCursor() {
  const [cursorState, setCursorState] = useState({
    type: 'default', // 'default', 'service', 'view', 'pointer', 'hidden'
    text: ''
  });
  const [visible, setVisible] = useState(false);
  const cursorRef = useRef(null);
  const posRef = useRef({ x: -100, y: -100, targetX: -100, targetY: -100 });

  useEffect(() => {
    // Disable on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const handleMouseMove = (e) => {
      posRef.current.targetX = e.clientX;
      posRef.current.targetY = e.clientY;
      if (!visible) setVisible(true);

      // Inspect hovered target
      const target = e.target.closest('[data-cursor]');
      if (target) {
        const mode = target.getAttribute('data-cursor');
        const label = target.getAttribute('data-cursor-label') || '';
        setCursorState({ type: mode, text: label });
      } else {
        const isClickable = e.target.closest('a, button, input, textarea, select, [role="button"]');
        if (isClickable) {
          setCursorState({ type: 'pointer', text: '' });
        } else {
          setCursorState({ type: 'default', text: '' });
        }
      }
    };

    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Smooth lerp RAF loop
    let animId;
    const lerp = (start, end, factor) => start + (end - start) * factor;

    const render = () => {
      const { targetX, targetY } = posRef.current;
      posRef.current.x = lerp(posRef.current.x, targetX, 0.2);
      posRef.current.y = lerp(posRef.current.y, targetY, 0.2);

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${posRef.current.x}px, ${posRef.current.y}px, 0)`;
      }
      animId = requestAnimationFrame(render);
    };
    animId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(animId);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 will-change-transform"
      style={{ transform: 'translate3d(-100px, -100px, 0)' }}
    >
      {cursorState.type === 'view' ? (
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-neon text-black font-mono font-bold text-xs uppercase tracking-widest shadow-[0_0_30px_oklch(0.92_0.23_128_/_0.7)] transition-all duration-200 transform scale-100">
          VIEW
        </div>
      ) : cursorState.type === 'service' ? (
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-black font-mono font-bold text-[10px] uppercase tracking-wider shadow-lg transition-all duration-200">
          <span className="w-2 h-2 rounded-full bg-neon animate-pulse" />
          SERVICE
        </div>
      ) : cursorState.type === 'pointer' ? (
        <div className="w-9 h-9 rounded-full border border-neon/80 bg-neon/15 backdrop-blur-[1px] transition-all duration-200 flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-neon" />
        </div>
      ) : (
        <div className="w-3.5 h-3.5 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.9)] transition-transform duration-150" />
      )}
    </div>
  );
}
