import { PERFIL } from "../data/perfil.js";

export const enlaceCorreo = (asunto) =>
  `mailto:${PERFIL.email}${asunto ? `?subject=${encodeURIComponent(asunto)}` : ""}`;
// cambios