import { useEffect, useRef } from 'react';

const isFinePointer = () => globalThis.matchMedia?.('(pointer: fine)')?.matches ?? false;

const getInteractiveTarget = (target) => {
  if (!(target instanceof Element)) return null;
  return target.closest('a, button, input, textarea, select, label, [role="button"], [data-cursor="hover"]');
};

const AppCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!isFinePointer()) return undefined;

    const root = document.documentElement;
    const body = document.body;
    body.classList.add('cursor-enabled');

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let ringX = 0;
    let ringY = 0;
    let isHovering = false;
    let isPressed = false;

    const dotEl = dotRef.current;
    const ringEl = ringRef.current;

    const apply = () => {
      const dot = dotRef.current;
      const ring = ringRef.current;
      if (!dot || !ring) {
        rafId = 0;
        return;
      }

      ringX += (targetX - ringX) * 0.18;
      ringY += (targetY - ringY) * 0.18;

      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

      root.style.setProperty('--mx', `${targetX}px`);
      root.style.setProperty('--my', `${targetY}px`);

      const distance = Math.hypot(targetX - ringX, targetY - ringY);
      if (distance > 0.1) {
        rafId = globalThis.requestAnimationFrame(apply);
      } else {
        rafId = 0;
      }
    };

    const schedule = () => {
      if (rafId) return;
      rafId = globalThis.requestAnimationFrame(apply);
    };

    const onMove = (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      body.classList.remove('cursor-hidden');
      schedule();
    };

    const syncHover = (target) => {
      const nextHovering = Boolean(getInteractiveTarget(target));
      if (nextHovering === isHovering) return;
      isHovering = nextHovering;
      body.classList.toggle('cursor-hovering', isHovering);
    };

    const onOver = (event) => syncHover(event.target);

    const onOut = (event) => {
      const related = event.relatedTarget;
      if (getInteractiveTarget(related)) return;
      syncHover(null);
    };

    const onDown = () => {
      if (isPressed) return;
      isPressed = true;
      body.classList.add('cursor-pressed');
    };

    const onUp = () => {
      if (!isPressed) return;
      isPressed = false;
      body.classList.remove('cursor-pressed');
    };

    const onLeave = () => body.classList.add('cursor-hidden');
    const onEnter = () => body.classList.remove('cursor-hidden');

    body.addEventListener('mousemove', onMove, { passive: true });
    body.addEventListener('mouseover', onOver, { passive: true });
    body.addEventListener('mouseout', onOut, { passive: true });
    body.addEventListener('mousedown', onDown, { passive: true });
    body.addEventListener('mouseup', onUp, { passive: true });
    globalThis.addEventListener('blur', onUp);
    body.addEventListener('mouseleave', onLeave, { passive: true });
    body.addEventListener('mouseenter', onEnter, { passive: true });

    if (dotEl) dotEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    if (ringEl) ringEl.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;

    return () => {
      if (rafId) globalThis.cancelAnimationFrame(rafId);
      body.classList.remove('cursor-enabled', 'cursor-hovering', 'cursor-pressed', 'cursor-hidden');
      root.style.removeProperty('--mx');
      root.style.removeProperty('--my');
      body.removeEventListener('mousemove', onMove);
      body.removeEventListener('mouseover', onOver);
      body.removeEventListener('mouseout', onOut);
      body.removeEventListener('mousedown', onDown);
      body.removeEventListener('mouseup', onUp);
      globalThis.removeEventListener('blur', onUp);
      body.removeEventListener('mouseleave', onLeave);
      body.removeEventListener('mouseenter', onEnter);
    };
  }, []);

  if (!isFinePointer()) return null;

  return (
    <>
      <div ref={dotRef} className="app-cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="app-cursor-ring" aria-hidden="true" />
    </>
  );
};

export default AppCursor;
