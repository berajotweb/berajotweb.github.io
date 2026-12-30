import { useEffect, useRef, useState } from "react";

export function useCarrusel(total, duracion) {
  const [i, setI] = useState(0);
  const [auto, setAuto] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [encima, setEncima] = useState(false);
  const inicioX = useRef(null);
  const corriendo = auto && !encima && total > 1;
  const ir = (n) => setI((n + total) % total);

  useEffect(() => {
    if (!corriendo) return;
    const t = setTimeout(() => setI((n) => (n + 1) % total), duracion);
    return () => clearTimeout(t);
  }, [i, corriendo, total, duracion]);

  const deslizar = {
    onTouchStart: (e) => {
      inicioX.current = e.touches[0].clientX;
    },
    onTouchEnd: (e) => {
      const dx = e.changedTouches[0].clientX - inicioX.current;
      if (Math.abs(dx) > 50) ir(dx < 0 ? i + 1 : i - 1);
    },
  };

  return { i, ir, auto, setAuto, setEncima, corriendo, deslizar };
}
