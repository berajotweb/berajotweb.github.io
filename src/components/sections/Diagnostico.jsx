import { useState } from "react";
import { SERVICIOS } from "../../data/servicios.js";
import { enlaceCorreo } from "../../utils/correo.js";

export default function Diagnostico() {
  const [i, setI] = useState(0);
  const s = SERVICIOS[i];
  return (
    <div className="panel rounded-3xl p-6 md:p-8">
      <h2 className="display text-xl font-bold">¿Qué necesita tu negocio?</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {SERVICIOS.map((x, n) => (
          <button
            key={x.titulo}
            onClick={() => setI(n)}
            aria-pressed={n === i}
            className="chip"
          >
            {x.necesidad}
          </button>
        ))}
      </div>
      <div
        key={i}
        className="aparece line mt-6 border-t pt-5"
        aria-live="polite"
      >
        <p className="display accent text-2xl font-bold">{s.titulo}</p>
        <p className="soft mt-2">{s.texto}</p>
        <a
          className="accent mt-3 inline-block font-semibold underline underline-offset-4"
          href={enlaceCorreo("Consulta: " + s.titulo)}
        >
          Consultar este servicio
        </a>
      </div>
    </div>
  );
}
