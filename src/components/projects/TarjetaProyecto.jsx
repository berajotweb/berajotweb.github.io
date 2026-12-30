import Vista from "./Vista.jsx";

export default function TarjetaProyecto({ proyecto: p, activo }) {
  return (
    <article inert={!activo} className="flex w-full shrink-0 flex-col">
      <div className="line flex items-center gap-2 border-b px-4 py-3">
        {["#ff5f57", "#febc2e", "#28c840"].map((c) => (
          <span
            key={c}
            className="h-3 w-3 shrink-0 rounded-full"
            style={{ background: c }}
          />
        ))}
        <span className="soft line ml-2 truncate rounded-full border px-4 py-0.5 text-xs">
          {new URL(p.url).host}
        </span>
      </div>
      <Vista url={p.url} titulo={p.titulo} imagen={p.imagen} />
      <div className="line grid flex-1 grid-cols-1 gap-4 border-t p-5 md:grid-cols-2 md:p-8">
        <div>
          <h3 className="display text-2xl font-bold">{p.titulo}</h3>
          <p className="soft mt-2">{p.descripcion}</p>
        </div>
        <div className="flex flex-col items-start justify-between gap-4 md:items-end">
          <ul className="flex flex-wrap gap-2 md:justify-end">
            {p.stack.map((s) => (
              <li
                key={s}
                className="line rounded-full border px-3 py-1 text-sm"
              >
                {s}
              </li>
            ))}
          </ul>
          <a
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn w-full justify-center md:w-auto"
          >
            Visitar sitio
          </a>
        </div>
      </div>
    </article>
  );
}
