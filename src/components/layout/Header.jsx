import Marca from "./Marca.jsx";
import Icono from "../ui/Icono.jsx";
import { ENLACES } from "../../data/navegacion.js";
import { SOL, LUNA } from "../../constants/iconos.js";

export default function Header({ tema, oscuro, alternar }) {
  return (
    <header className="barra line sticky top-0 z-20 border-b backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
        <Marca version={tema} />
        <button className="btn-linea md:order-last" onClick={alternar}>
          <Icono d={oscuro ? SOL : LUNA} />{" "}
          {oscuro ? "Modo claro" : "Modo oscuro"}
        </button>
        <ul className="flex w-full justify-between gap-6 text-sm font-medium md:w-auto">
          {ENLACES.map(([id, t]) => (
            <li key={id}>
              <a className="enlace" href={`#${id}`}>
                {t}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
