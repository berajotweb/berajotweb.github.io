import Seccion from "../ui/Seccion.jsx";
import { PERFIL } from "../../data/perfil.js";
import { ENFOQUE } from "../../data/enfoque.js";
import { HABILIDADES } from "../../data/habilidades.js";

export default function SobreMi() {
  return (
    <Seccion id="sobre-mi" titulo="Sobre mí">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <p className="soft text-lg">{PERFIL.sobreMi}</p>
        <div className="panel rounded-3xl p-6">
          <h3 className="display text-xl font-bold">Mi enfoque de trabajo</h3>
          <dl className="mt-4 space-y-4">
            {ENFOQUE.map(([t, d]) => (
              <div key={t}>
                <dt className="accent font-semibold">{t}</dt>
                <dd className="soft">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Seccion>
  );
}
