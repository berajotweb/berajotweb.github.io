import Icono from "../ui/Icono.jsx";
import { ENLACES } from "../../data/navegacion.js";
import { PERFIL } from "../../data/perfil.js";
import { REDES } from "../../data/redes.js";

const LEGALES = [
  ["./privacidad.html", "Política de privacidad"],
  ["./terminos.html", "Términos y condiciones"],
];

export default function Footer({ tema }) {
  return (
    <footer className="pie line border-t">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-12 text-center md:grid-cols-3 md:gap-8 md:text-left">
        <div className="flex flex-col items-center md:items-start">
          <img
            src={`./logo-${tema}.png`}
            alt="BerajotWeb, soluciones digitales inteligentes"
            className="w-48"
          />
          <p className="soft mt-4 max-w-xs text-sm">
            Desarrollo freelance para empresas y profesionales.
          </p>
        </div>

        <nav aria-label="Pie de página" className="flex flex-col items-center">
          <div className="md:min-w-32">
            <h2 className="font-semibold">Navegación</h2>
            <ul className="soft mt-4 space-y-2 text-sm">
              {ENLACES.map(([id, t]) => (
                <li key={id}>
                  <a className="enlace" href={`#${id}`}>{t}</a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div className="flex flex-col items-center md:items-end md:text-right">
          <h2 className="font-semibold">Sígueme</h2>
          <ul className="mt-4 flex flex-wrap justify-center gap-3">
            {REDES.map((r) => (
              <li key={r.nombre}>
                <a href={r.href} aria-label={r.nombre} target='_blank' className="btn-linea !p-3">
                  <Icono d={r.d} />
                </a>
              </li> 
            ))}
          </ul>
          <a className="enlace soft mt-4 break-all text-sm" href={`mailto:${PERFIL.email}`}>
            {PERFIL.email}
          </a>
        </div>
      </div>

      <div className="line soft border-t text-sm">
        <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-4 px-5 py-6 text-center md:flex-row md:justify-between">
          <p>
            © {new Date().getFullYear()} {PERFIL.nombre}. Todos los derechos reservados.
          </p>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {LEGALES.map(([href, t]) => (
              <li key={href}>
                <a className="enlace" href={href}>{t}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}