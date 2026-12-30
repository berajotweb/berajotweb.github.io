import Hero from "../components/sections/Hero.jsx";
import Servicios from "../components/sections/Servicios.jsx";
import SobreMi from "../components/sections/SobreMi.jsx";
import Habilidades from "../components/sections/Habilidades.jsx";
import Proyectos from "../components/sections/Proyectos.jsx";
import Contacto from "../components/sections/Contacto.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <Servicios />
      <SobreMi />
      <Habilidades />
      <Proyectos />
      <Contacto />
    </>
  );
}
