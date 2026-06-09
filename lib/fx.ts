export type Fx = "on" | "off";

export function getFx(): Fx {
  if (typeof window === "undefined") return "on";
  try {
    if (localStorage.getItem("fx3d") === "off") return "off";
  } catch {
    /* ignore */
  }
  return "on";
}

export function setFx(v: Fx) {
  try {
    localStorage.setItem("fx3d", v);
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent<Fx>("fx3dchange", { detail: v }));
}

export function toggleFx(): Fx {
  const next: Fx = getFx() === "on" ? "off" : "on";
  setFx(next);
  return next;
}
