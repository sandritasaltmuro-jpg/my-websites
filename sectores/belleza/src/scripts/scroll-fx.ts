/**
 * scroll-fx.ts (kit belleza · Glossy) — Efectos ligados al scroll (ref. True Kind, 9 dic).
 * --------------------------------------------------------------------
 * Complementa a animations.ts (que hace las entradas una sola vez). Aquí, lo que
 * avanza y retrocede con el scroll:
 *   data-draw          → en un <path pathLength="1">: la línea se dibuja al bajar (LineaMano)
 *   data-scrub-line    → línea de un titular gigante que sube desde su máscara
 *   data-scrub-fill    → texto que se rellena de color de izquierda a derecha al leer (Manifiesto)
 *   data-parallax="0.3"→ elemento que se mueve más despacio/rápido que el scroll
 *   data-fondo-vivo    → fondo de textura (FondoVivo) que se desplaza un poco hacia el ratón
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

  // ---- Fondos vivos: siguen al ratón (solo con ratón; en móvil se quedan con su deriva lenta) ----
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll<HTMLElement>('[data-fondo-vivo]').forEach((fondo) => {
      const zona = fondo.parentElement!;
      let frame = 0;
      zona.addEventListener('pointermove', (e) => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const r = zona.getBoundingClientRect();
          fondo.style.setProperty('--mx', (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
          fondo.style.setProperty('--my', (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
        });
      });
      zona.addEventListener('pointerleave', () => {
        fondo.style.setProperty('--mx', '0');
        fondo.style.setProperty('--my', '0');
      });
    });
  }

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

  // ---- Texto que se rellena al hacer scroll (fondo 200 % con el corte a la mitad) ----
  document.querySelectorAll<HTMLElement>('[data-scrub-fill]').forEach((el) => {
    gsap.fromTo(
      el,
      { backgroundPosition: '100% 0' },
      {
        backgroundPosition: '0% 0',
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 45%', scrub: 0.4 },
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
