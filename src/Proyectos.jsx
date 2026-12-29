import { useEffect, useRef, useState } from "react";
import { PROYECTOS } from "./data/data.js";

const DURACION = 6000;

// Dibuja el sitio a tamaño real (escritorio o móvil) y lo escala al espacio disponible
function Vista({ url, titulo }) {
  const caja = useRef(null);
  const [ancho, setAncho] = useState(0);
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setAncho(e.contentRect.width));
    ro.observe(caja.current);
    return () => ro.disconnect();
  }, []);
  const movil = ancho < 520;
  const w = movil ? 390 : 1280;
  const h = movil ? 620 : 720;
  return (
    <div
      ref={caja}
      className="relative w-full overflow-hidden bg-white"
      style={{ aspectRatio: `${w} / ${h}` }}
    >
      {ancho > 0 && (
        <iframe
          src={url}
          title={titulo}
          loading="lazy"
          tabIndex={-1}
          className="pointer-events-none absolute left-0 top-0 origin-top-left border-0"
          style={{ width: w, height: h, transform: `scale(${ancho / w})` }}
        />
      )}
    </div>
  );
}

export default function Proyectos() {
  const total = PROYECTOS.length;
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
    const t = setTimeout(() => setI((n) => (n + 1) % total), DURACION);
    return () => clearTimeout(t);
  }, [i, corriendo, total]);

  return (
    <div
      role="region"
      aria-roledescription="carrusel"
      aria-label="Proyectos"
      onPointerEnter={(e) => e.pointerType === "mouse" && setEncima(true)}
      onPointerLeave={() => setEncima(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") ir(i + 1);
        if (e.key === "ArrowLeft") ir(i - 1);
      }}
    >
      <div className="relative">
        <div
          className="panel overflow-hidden rounded-2xl shadow-2xl md:rounded-3xl"
          onTouchStart={(e) => {
            inicioX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - inicioX.current;
            if (Math.abs(dx) > 50) ir(dx < 0 ? i + 1 : i - 1);
          }}
        >
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${i * 100}%)` }}
          >
            {PROYECTOS.map((p, n) => (
              <article
                key={p.titulo}
                inert={n !== i}
                className="flex w-full shrink-0 flex-col"
              >
                <div className="line flex items-center gap-2 border-b px-4 py-3">
                  {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
                    <span
                      key={c}
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{ background: c }}
                    />
                  ))}
                  <span className="soft line ml-2 truncate rounded-full border px-4 py-0.5 text-xs">
                    {new URL(p.url).host}
                  </span>
                </div>
                <Vista url={p.url} titulo={p.titulo} />
                <div className="line grid flex-1 grid-cols-1 gap-4 border-t p-5 md:grid-cols-2 md:p-8">
                  <div>
                    <h3 className="display text-2xl font-bold">{p.titulo}</h3>
                    <p className="soft mt-2">{p.descripcion}</p>
                  </div>
                  <div className="flex flex-col items-start justify-between gap-4 md:items-end">
                    <ul className="flex flex-wrap gap-2 md:justify-end">
                      {p.stack.map((s) => (
                        <li
                          key={s}
                          className="line rounded-full border px-3 py-1 text-sm"
                        >
                          {s}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn w-full justify-center md:w-auto"
                    >
                      Visitar sitio
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
        {[
          ["Proyecto anterior", -1, "m15 18-6-6 6-6", "left-2 md:-left-4"],
          ["Proyecto siguiente", 1, "m9 18 6-6-6-6", "right-2 md:-right-4"],
        ].map(([t, paso, d, lado]) => (
          <button
            key={t}
            aria-label={t}
            onClick={() => ir(i + paso)}
            className={`flecha absolute top-1/3 ${lado}`}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <path d={d} />
            </svg>
          </button>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-center gap-3">
        {PROYECTOS.map((p, n) => (
          <button
            key={p.titulo}
            onClick={() => ir(n)}
            aria-label={`Ver ${p.titulo}`}
            aria-current={n === i}
            className={`line h-2.5 cursor-pointer overflow-hidden rounded-full border transition-all ${n === i ? "w-14" : "w-2.5"}`}
          >
            {n === i && (
              <span
                key={`${i}-${corriendo}`}
                className={`progreso ${corriendo ? "corre" : ""}`}
                style={{ animationDuration: `${DURACION}ms` }}
              />
            )}
          </button>
        ))}
        <button onClick={() => setAuto(!auto)} className="chip ml-2">
          {auto ? "Pausar" : "Reproducir"}
        </button>
      </div>
    </div>
  );
}
