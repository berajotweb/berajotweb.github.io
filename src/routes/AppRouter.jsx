import Home from "../pages/Home.jsx";
import NotFound from "../pages/NotFound.jsx";

// Para una página nueva: créala en pages/ y regístrala aquí
const RUTAS = {
  "/": Home,
  "/index.html": Home,
};

export default function AppRouter() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  const ruta = window.location.pathname.replace(base, "") || "/";
  const Pagina = RUTAS[ruta] ?? NotFound;
  return <Pagina />;
}
