const Seccion = ({ id, titulo, children }) => (
  <section id={id} className="line scroll-mt-32 border-t py-16 md:py-20">
    <h2 className="display mb-8 text-3xl font-bold md:text-4xl">{titulo}</h2>
    {children}
  </section>
);

export default Seccion;
