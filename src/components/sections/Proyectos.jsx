import Seccion from "../ui/Seccion.jsx";
import Carrusel from "../projects/Carrusel.jsx";
import { PROYECTOS } from "../../data/proyectos.js";

export default function Proyectos() {
  return (
    <Seccion id="proyectos" titulo="Proyectos">
      <Carrusel proyectos={PROYECTOS} />
    </Seccion>
  );
}
