import { useEffect, useState } from "react";
import Proyectos from "./Proyectos.jsx";
import { PERFIL, SERVICIOS, ENFOQUE, HABILIDADES, REDES } from "./data/data.js";

const ENLACES = [["servicios", "Servicios"], ["sobre-mi", "Sobre mí"], ["proyectos", "Proyectos"], ["contacto", "Contacto"]];

const Icono = ({ d }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    <path d={d} />
  </svg>
);
const SOL = "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500 19 19M5 19l1.500-1.500M17.500 6.500 19 5";
const LUNA = "M21 13A9 9 0 1 1 11 3a7 7 0 0 0 10 10z";

function temaInicial() {
  try {
    const t = localStorage.getItem("tema-portafolio");
    if (t === "claro" || t === "oscuro") return t;
  } catch { /* sin almacenamiento */ }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "oscuro" : "claro";
}

function Diagnostico() {
  const [i, setI] = useState(0);
  const s = SERVICIOS[i];
  return (
    <div className="panel rounded-3xl p-6 md:p-8">
      <h2 className="display text-xl font-bold">¿Qué necesita tu negocio?</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {SERVICIOS.map((x, n) => (
          <button key={x.titulo} onClick={() => setI(n)} aria-pressed={n === i} className="chip">{x.necesidad}</button>
        ))}
      </div>
      <div key={i} className="aparece line mt-6 border-t pt-5" aria-live="polite">
        <p className="display accent text-2xl font-bold">{s.titulo}</p>
        <p className="soft mt-2">{s.texto}</p>
        <a className="accent mt-3 inline-block font-semibold underline underline-offset-4"
          href={`mailto:${PERFIL.email}?subject=${encodeURIComponent("Consulta: " + s.titulo)}`}>
          Consultar este servicio
        </a>
      </div>
    </div>
  );
}

const Seccion = ({ id, titulo, children }) => (
  <section id={id} className="line scroll-mt-32 border-t py-16 md:py-20">
    <h2 className="display mb-8 text-3xl font-bold md:text-4xl">{titulo}</h2>
    {children}
  </section>
);

export default function App() {
  const [tema, setTema] = useState(temaInicial);
  const oscuro = tema === "oscuro";

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    try { localStorage.setItem("tema-portafolio", tema); } catch { /* sin almacenamiento */ }
  }, [tema]);

  const luz = (e) => {
    e.currentTarget.style.setProperty("--mx", `${e.clientX}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY}px`);
  };

  const version = oscuro ? "oscuro" : "claro";
  const marca = (
    <a href="#inicio" className="display flex items-center gap-2 text-lg font-bold">
      <img src={`./marca-${version}.png`} alt="" width={44} height={44} />
      <span>Berajot<span className="accent">Web</span></span>
    </a>
  );

  return (
    <div onPointerMove={luz} className="min-h-screen">
      <div className="fondo" aria-hidden="true" />
      <header className="barra line sticky top-0 z-20 border-b backdrop-blur-md">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          {marca}
          <button className="btn-linea md:order-last" onClick={() => setTema(oscuro ? "claro" : "oscuro")}>
            <Icono d={oscuro ? SOL : LUNA} /> {oscuro ? "Modo claro" : "Modo oscuro"}
          </button>
          <ul className="flex w-full justify-between gap-6 text-sm font-medium md:w-auto">
            {ENLACES.map(([id, t]) => <li key={id}><a className="enlace" href={`#${id}`}>{t}</a></li>)}
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5">
        <section id="inicio" className="grid scroll-mt-32 grid-cols-1 items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="accent mb-4 font-semibold">{PERFIL.rol}</p>
            <h1 className="display text-4xl font-extrabold leading-tight md:text-6xl">{PERFIL.titulo}</h1>
            <p className="soft mt-6 max-w-prose text-lg">{PERFIL.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contacto" className="btn">Cotizar un proyecto</a>
              <a href="#proyectos" className="btn-linea">Ver proyectos</a>
            </div>
          </div>
          <Diagnostico />
        </section>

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

        <Seccion id="sobre-mi" titulo="Sobre mí">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            <p className="soft text-lg">{PERFIL.sobreMi}</p>
            <div className="panel rounded-3xl p-6">
              <h3 className="display text-xl font-bold">Mi enfoque de trabajo</h3>
              <dl className="mt-4 space-y-4">
                {ENFOQUE.map(([t, d]) => (
                  <div key={t}><dt className="accent font-semibold">{t}</dt><dd className="soft">{d}</dd></div>
                ))}
              </dl>
            </div>
          </div>
          <h3 className="display mb-5 mt-14 text-2xl font-bold">Habilidades por especialidad</h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {Object.entries(HABILIDADES).map(([area, lista]) => (
              <div key={area} className="panel rounded-2xl p-5">
                <h4 className="font-semibold">{area}</h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {lista.map((h) => <li key={h} className="line rounded-full border px-3 py-1 text-sm">{h}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </Seccion>

        <Seccion id="proyectos" titulo="Proyectos"><Proyectos /></Seccion>

        <Seccion id="contacto" titulo="Hablemos de tu proyecto">
          <p className="soft max-w-xl">Cuéntame qué hace tu empresa y qué quieres mejorar. Te respondo con preguntas concretas o una propuesta.</p>
          <a href={`mailto:${PERFIL.email}?subject=${encodeURIComponent("Proyecto para mi empresa")}`} className="btn mt-6">
            Enviar correo
          </a>
          <p className="soft mt-3 text-sm">{PERFIL.email}</p>
        </Seccion>
      </main>

      <footer className="pie line border-t">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-5 py-12 md:grid-cols-3">
          <div><img src={`./logo-${version}.png`} alt="Berajot Web, soluciones digitales inteligentes" className="w-52" /><p className="soft mt-3 text-sm">Desarrollo freelance para empresas y profesionales.</p></div>
          <div>
            <h2 className="font-semibold">Navegación</h2>
            <ul className="soft mt-3 space-y-2 text-sm">
              {ENLACES.map(([id, t]) => <li key={id}><a className="enlace" href={`#${id}`}>{t}</a></li>)}
            </ul>
          </div>
          <div>
            <h2 className="font-semibold">Sígueme</h2>
            <ul className="mt-3 flex gap-3">
              {REDES.map((r) => <li key={r.nombre}><a href={r.href} aria-label={r.nombre} className="btn-linea !p-3"><Icono d={r.d} /></a></li>)}
            </ul>
            <a className="enlace soft mt-4 inline-block text-sm" href={`mailto:${PERFIL.email}`}>{PERFIL.email}</a>
          </div>
        </div>
        <ul className="line soft flex flex-wrap justify-center gap-6 border-t px-5 pt-5 text-sm">
          <li><a className="enlace" href="./privacidad.html">Política de privacidad</a></li>
          <li><a className="enlace" href="./terminos.html">Términos y condiciones</a></li>
        </ul>
        <p className="soft px-5 py-5 text-center text-sm">© {new Date().getFullYear()} {PERFIL.nombre}. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}
