export default function NotFound() {
  return (
    <section className="py-24 text-center">
      <h1 className="display text-4xl font-bold">Página no encontrada</h1>
      <a href={import.meta.env.BASE_URL} className="btn mt-8">
        Volver al inicio
      </a>
    </section>
  );
}
