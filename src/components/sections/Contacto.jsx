import Seccion from "../ui/Seccion.jsx";
import { PERFIL } from "../../data/perfil.js";
import { enlaceCorreo } from "../../utils/correo.js";

export default function Contacto() {
  return (
    <Seccion id="contacto" titulo="Hablemos de tu proyecto">
      <p className="soft max-w-xl">
        Cuéntame qué hace tu empresa y qué quieres mejorar. Te respondo con
        preguntas concretas o una propuesta.
      </p>
      <a href={enlaceCorreo("Proyecto para mi empresa")} className="btn mt-6">
        Enviar correo
      </a>
      <p className="soft mt-3 text-sm">{PERFIL.email}</p>
    </Seccion>
  );
}
