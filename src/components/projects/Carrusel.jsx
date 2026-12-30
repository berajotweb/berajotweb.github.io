import TarjetaProyecto from "./TarjetaProyecto.jsx";
import Icono from "../ui/Icono.jsx";
import { useCarrusel } from "../../hooks/useCarrusel.js";
import { ANTERIOR, SIGUIENTE } from "../../constants/iconos.js";

export default function Carrusel({ proyectos: PROYECTOS, duracion = 6000 }) {
  const { i, ir, auto, setAuto, setEncima, corriendo, deslizar } = useCarrusel(
    PROYECTOS.length,
    duracion,
  );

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
          {...deslizar}
        >
          <div
            className="flex transition-transform duration-700 ease-out"
            style={{ transform: `translateX(-${i * 100}%)` }}
          >
            {PROYECTOS.map((p, n) => (
              <TarjetaProyecto key={p.titulo} proyecto={p} activo={n === i} />
            ))}
          </div>
        </div>
        {[
          ["Proyecto anterior", -1, ANTERIOR, "left-2 md:-left-4"],
          ["Proyecto siguiente", 1, SIGUIENTE, "right-2 md:-right-4"],
        ].map(([t, paso, d, lado]) => (
          <button
            key={t}
            aria-label={t}
            onClick={() => ir(i + paso)}
            className={`flecha absolute top-1/3 ${lado}`}
          >
            <Icono d={d} className="h-6 w-6" />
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
                style={{ animationDuration: `${duracion}ms` }}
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
