/*
  Animaciones del sitio Lúmina con Motion.
  Aparición progresiva (fade + desplazamiento vertical de 16 px)
  respetando prefers-reduced-motion.
*/

import { animate, inView, stagger } from "motion";

const DESPLAZAMIENTO = 16; // píxeles que sube el elemento al aparecer

export function iniciarAnimaciones(): void {
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducirMovimiento) return;

  document.querySelectorAll<HTMLElement>("[data-revelar]").forEach((elemento) => {
    inView(
      elemento,
      () => {
        animate(
          elemento,
          { opacity: [0, 1], y: [DESPLAZAMIENTO, 0] },
          { duration: 0.55, ease: "easeOut" },
        );
      },
      { amount: 0.25 },
    );
  });

  document.querySelectorAll<HTMLElement>("[data-revelar-cascada]").forEach((grupo) => {
    const hijos = Array.from(grupo.children) as HTMLElement[];
    inView(
      grupo,
      () => {
        animate(
          hijos,
          { opacity: [0, 1], y: [DESPLAZAMIENTO, 0] },
          { duration: 0.45, ease: "easeOut", delay: stagger(0.1) },
        );
      },
      { amount: 0.15 },
    );
  });
}
