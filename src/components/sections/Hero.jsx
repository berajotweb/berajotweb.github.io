import Diagnostico from "./Diagnostico.jsx";
import { PERFIL } from "../../data/perfil.js";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="grid scroll-mt-32 grid-cols-1 items-center gap-10 py-16 md:grid-cols-2 md:py-24"
    >
      <div>
        <p className="accent mb-4 font-semibold">{PERFIL.rol}</p>
        <h1 className="display text-4xl font-extrabold leading-tight md:text-6xl">
          {PERFIL.titulo}
        </h1>
        <p className="soft mt-6 max-w-prose text-lg">{PERFIL.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#contacto" className="btn">
            Cotizar un proyecto
          </a>
          <a href="#proyectos" className="btn-linea">
            Ver proyectos
          </a>
        </div>
      </div>
      <Diagnostico />
    </section>
  );
}
