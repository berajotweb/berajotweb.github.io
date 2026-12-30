// Mueve la luz del fondo siguiendo al cursor
export function useLuzCursor() {
  return (e) => {
    e.currentTarget.style.setProperty("--mx", `${e.clientX}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY}px`);
  };
}
