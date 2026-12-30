export default function Marca({ version }) {
  return (
    <a
      href="#inicio"
      className="display flex items-center gap-2 text-lg font-bold"
    >
      <img src={`./marca-${version}.png`} alt="" width={44} height={44} />
      <span>
        Berajot<span className="accent">Web</span>
      </span>
    </a>
  );
}
