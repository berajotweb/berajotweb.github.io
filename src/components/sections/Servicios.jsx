import Seccion from "../ui/Seccion.jsx";
import { SERVICIOS } from "../../data/servicios.js";

export default function Servicios() {
  return (
    <Seccion id="servicios" titulo="Servicios">
      <ul className="grid grid-cols-1 gap-x-10 md:grid-cols-2">
        {SERVICIOS.map((s) => (
          <li key={s.titulo} className="fila line border-b py-5">
            <h3 className="display text-xl font-bold">{s.titulo}</h3>
            <p className="soft mt-1">{s.texto}</p>
          </li>
        ))}
      </ul>
    </Seccion>
  );
}
