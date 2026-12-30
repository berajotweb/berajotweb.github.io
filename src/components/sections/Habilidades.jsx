import Seccion from "../ui/Seccion";
import { HABILIDADES } from "../../data/habilidades";

export default function Habilidades() {
    return (
        <Seccion id="habilidades" titulo="Habilidades por especialidad">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {Object.entries(HABILIDADES).map(([area, lista]) => (
                    <article
                        key={area}
                        className="panel min-w-0 rounded-2xl p-5 md:p-6"
                    >
                        <h3 className="display accent text-lg font-bold leading-snug">
                            {area}
                        </h3>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {lista.map((h) => (
                                <li
                                    key={h}
                                    className="line rounded-full border px-3 py-1 text-sm"
                                >
                                    {h}
                                </li>
                            ))}
                        </ul>
                    </article>
                ))}
            </div>
        </Seccion>
    );
}
