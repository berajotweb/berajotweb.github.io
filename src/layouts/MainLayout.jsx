import Header from "../components/layout/Header.jsx";
import Footer from "../components/layout/Footer.jsx";
import { useTema } from "../hooks/useTema.js";
import { useLuzCursor } from "../hooks/useLuzCursor.js";

export default function MainLayout({ children }) {
  const { tema, oscuro, alternar } = useTema();
  const luz = useLuzCursor();

  return (
    <div onPointerMove={luz} className="min-h-screen">
      <div className="fondo" aria-hidden="true" />
      <Header tema={tema} oscuro={oscuro} alternar={alternar} />
      <main className="mx-auto max-w-6xl px-5">{children}</main>
      <Footer tema={tema} />
    </div>
  );
}
