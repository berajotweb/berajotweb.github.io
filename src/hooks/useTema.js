import { useEffect, useState } from "react";

function temaInicial() {
  try {
    const t = localStorage.getItem("tema-portafolio");
    if (t === "claro" || t === "oscuro") return t;
  } catch {
    /* sin almacenamiento */
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "oscuro"
    : "claro";
}

export function useTema() {
  const [tema, setTema] = useState(temaInicial);
  const oscuro = tema === "oscuro";

  useEffect(() => {
    document.documentElement.dataset.tema = tema;
    try {
      localStorage.setItem("tema-portafolio", tema);
    } catch {
      /* sin almacenamiento */
    }
  }, [tema]);

  return { tema, oscuro, alternar: () => setTema(oscuro ? "claro" : "oscuro") };
}
