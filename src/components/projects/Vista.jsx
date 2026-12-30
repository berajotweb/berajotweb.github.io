import { useAnchoElemento } from "../../hooks/useAnchoElemento.js";

const ESCRITORIO = 900; // desde este ancho se muestra la versión de escritorio a escala

export default function Vista({ url, titulo, imagen }) {
  const [caja, ancho] = useAnchoElemento();
  const grande = ancho >= ESCRITORIO;
  const escala = ancho / 1280;

  return (
    <div
      ref={caja}
      className="relative aspect-[4/3] w-full overflow-hidden md:aspect-video"
    >
      {imagen ? (
        <img
          src={imagen}
          alt={`Captura de ${titulo}`}
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
      ) : grande ? (
        <iframe
          src={url}
          title={titulo}
          loading="lazy"
          tabIndex={-1}
          scrolling="no"
          className="pointer-events-none absolute left-0 top-0 origin-top-left border-0 bg-white"
          style={{ width: 1280, height: 720, transform: `scale(${escala})` }}
        />
      ) : (
        <div className="portada flex h-full flex-col items-center justify-center gap-3 p-6 text-center">
          <img src="./marca-oscuro.png" alt="" className="h-16 w-16" />
          <p className="display text-2xl font-bold">{titulo}</p>
          <p className="text-sm opacity-80">{new URL(url).host}</p>
        </div>
      )}
    </div>
  );
}
