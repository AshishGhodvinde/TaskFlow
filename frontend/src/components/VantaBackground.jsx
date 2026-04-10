import { useEffect, useRef } from 'react';


export default function VantaBackground() {
  const containerRef = useRef(null);
  const vantaEffect = useRef(null);

  useEffect(() => {
    let pollTimer;

    const init = () => {
      if (vantaEffect.current) return;
      if (!window.VANTA) return;

      vantaEffect.current = window.VANTA.CELLS({
        el: containerRef.current,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200,
        minWidth: 200,
        scale: 1.0,
        color1: 0x2d1b69,
        color2: 0x7c3aed,
        size: 1.8,
        speed: 0.9,
      });
    };

    if (window.VANTA) {
      init();
    } else {

      pollTimer = setInterval(() => {
        if (window.VANTA) {
          clearInterval(pollTimer);
          init();
        }
      }, 80);
    }

    return () => {
      clearInterval(pollTimer);
      if (vantaEffect.current) {
        vantaEffect.current.destroy();
        vantaEffect.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
      }}
    />
  );
}
