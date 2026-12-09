/**
 * scroll-fx.ts (kit belleza · Glossy) — Efectos ligados al scroll (ref. True Kind, 9 dic).
 * --------------------------------------------------------------------
 * Complementa a animations.ts (que hace las entradas una sola vez). Aquí, lo que
 * avanza y retrocede con el scroll:
 *   data-draw          → en un <path pathLength="1">: la línea se dibuja al bajar (LineaMano)
 *   data-scrub-line    → línea de un titular gigante que sube desde su máscara (Manifiesto)
 *   data-parallax="0.3"→ elemento que se mueve más despacio/rápido que el scroll
 *
 * - Con "reducir movimiento" no se hace nada: todo queda en su sitio y visible.
 * - Sin JavaScript tampoco: el CSS deja todo visible por defecto (aquí se esconde
 *   justo antes de animar).
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initScrollFx() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // ---- Líneas a mano que se dibujan ----
  document.querySelectorAll<SVGPathElement>('[data-draw]').forEach((path) => {
    const svg = path.closest('svg')!;
    gsap.fromTo(
      path,
      { strokeDasharray: 1, strokeDashoffset: 1 },
      {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: { trigger: svg, start: 'top 85%', end: 'bottom 35%', scrub: 0.6 },
      }
    );
  });

  // ---- Titular gigante: cada línea sube desde su máscara con el scroll ----
  document.querySelectorAll<HTMLElement>('[data-scrub-line]').forEach((line, i) => {
    gsap.fromTo(
      line,
      { yPercent: 105 },
      {
        yPercent: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: line.parentElement!,
          start: 'top 95%',
          end: 'top 55%',
          scrub: 0.5,
        },
        delay: i * 0.02,
      }
    );
  });

  // ---- Parallax suave ----
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const speed = Number(el.dataset.parallax ?? 0.3);
    gsap.fromTo(
      el,
      { y: () => window.innerHeight * speed * 0.5 },
      {
        y: () => -window.innerHeight * speed * 0.5,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement!,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      }
    );
  });
}
