/**
 * animations.ts (kit belleza · Glossy) — Entradas de textos, bloques e imágenes con GSAP.
 * Copia del sistema de Brava (kit gym), sin pantalla de carga.
 * --------------------------------------------------------------------
 * Inspiradas en lusion.co: titulares que suben línea a línea desde una máscara,
 * curvas suaves tipo "expo" y pequeños retrasos escalonados.
 *
 * Uso en el HTML (sin escribir JavaScript en cada componente):
 *   data-reveal="lines"   → texto que entra línea a línea (titulares)
 *   data-reveal="up"      → bloque que sube y aparece (párrafos, botones, tarjetas)
 *   data-reveal="image"   → imagen que se destapa de abajo arriba con un ligero zoom
 *   data-delay="0.2"      → retraso opcional en segundos
 *   data-reveal-group     → en un contenedor: sus elementos entran juntos, cuando el
 *                           contenedor llega a la pantalla (p. ej. un titular con una
 *                           línea por <span>, como el del Manifiesto)
 *
 * - Lo que está a la vista al cargar se anima en cuanto cargan las fuentes;
 *   lo demás, al llegar con el scroll (una sola vez).
 * - Con "reducir movimiento" no hay animaciones: todo se muestra tal cual.
 * - Si este script no llega a arrancar, BaseLayout muestra todo a los 4 s
 *   (el contenido nunca queda oculto).
 *
 * Revisión 8 dic (las entradas "se rayaban"):
 * - Antes, a los 4 s se mostraba TODO lo que aún no había entrado; al llegar con el
 *   scroll, esos bloques desaparecían y volvían a animarse (parpadeo). Ahora la
 *   red de seguridad solo actúa si el script no arranca.
 * - Los titulares se dividen en líneas UNA vez al empezar (no en mitad del scroll)
 *   y ya no se "deshacen" al terminar, que provocaba un salto. autoSplit vuelve a
 *   dividirlos si cambian las líneas (giro del móvil, cambio de tamaño).
 * - La máscara de cada línea deja aire arriba y abajo (ver base.css) para que las
 *   tildes de las mayúsculas (AQUÍ, PREGUNTÁIS) no se corten.
 * - Las imágenes esperan a estar cargadas antes de destaparse y la foto se anima
 *   en su propia capa (will-change), así el filtro de película no se recalcula
 *   en cada fotograma.
 * - La cascada inicial cuenta solo los elementos visibles (si se recarga a mitad
 *   de página ya no hay esperas de varios segundos).
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);

// Curvas y tiempos de la marca (un solo sitio para ajustarlos)
const EASE_OUT = 'expo.out';
const EASE_IN_OUT = 'expo.inOut';
const DURATION = 1.2;
const STAGGER = 0.08;
const CASCADE = 0.06; // separación entre elementos que entran a la vez al cargar

type Reveal = {
  el: HTMLElement;
  /** Prepara el estado inicial (oculto) y devuelve la función que lo anima */
  play: (delay: number) => void;
};

const showAll = () => document.documentElement.classList.add('reveal-done');

/* ---------- Titulares: líneas que suben desde una máscara ---------- */
function setupLines(el: HTMLElement): Reveal {
  let tween: gsap.core.Tween | undefined;
  let played = false;

  SplitText.create(el, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'reveal-line',
    // En titulares, el texto completo queda como etiqueta y las líneas se ocultan a
    // lectores de pantalla. En trozos sueltos (un <span> por línea) no se toca nada:
    // un <span> no admite etiqueta y el lector leería el texto vacío
    aria: /^H[1-6]$/.test(el.tagName) ? 'auto' : 'none',
    autoSplit: true, // vuelve a dividir si cambian las líneas (y conserva el progreso)
    onSplit(self) {
      gsap.set(el, { autoAlpha: 1 });
      // Pausada hasta que toque entrar; las líneas quedan ya escondidas bajo su máscara
      tween = gsap.from(self.lines, {
        yPercent: 110,
        duration: DURATION,
        ease: EASE_OUT,
        stagger: STAGGER,
        paused: !played,
      });
      return tween;
    },
  });

  return {
    el,
    play: (d) => {
      played = true;
      gsap.delayedCall(d, () => tween?.play());
    },
  };
}

/* ---------- Imágenes: se destapan de abajo arriba con zoom suave ---------- */
function setupImage(el: HTMLElement): Reveal {
  const inner = el.querySelector<HTMLElement>('img, video, canvas');

  // Espera a que la foto esté cargada (máx. 1,5 s) para que no aparezca de golpe a mitad
  const ready = (): Promise<void> => {
    if (!(inner instanceof HTMLImageElement) || inner.complete) return Promise.resolve();
    return Promise.race([
      inner.decode().catch(() => undefined),
      new Promise<void>((r) => setTimeout(r, 1500)),
    ]) as Promise<void>;
  };

  return {
    el,
    play: (d) => {
      ready().then(() => {
        gsap.set(el, { autoAlpha: 1 });
        const tl = gsap.timeline({
          delay: d,
          onComplete: () => {
            gsap.set(el, { clearProps: 'clipPath' });
            if (inner) gsap.set(inner, { clearProps: 'transform,willChange' });
          },
        });
        tl.fromTo(
          el,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: DURATION * 1.2, ease: EASE_IN_OUT }
        );
        if (inner) {
          tl.fromTo(
            inner,
            { scale: 1.18, willChange: 'transform' },
            { scale: 1, duration: DURATION * 1.6, ease: EASE_OUT },
            0
          );
        }
      });
    },
  };
}

/* ---------- Bloques: suben y aparecen ---------- */
function setupUp(el: HTMLElement): Reveal {
  return {
    el,
    play: (d) => {
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 40 },
        { autoAlpha: 1, y: 0, duration: DURATION, ease: EASE_OUT, delay: d, clearProps: 'transform' }
      );
    },
  };
}

/* ---------- Fundido: solo aparece (velos y sombras que acompañan a una foto) ---------- */
function setupFade(el: HTMLElement): Reveal {
  return {
    el,
    play: (d) => {
      gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: DURATION * 1.2, ease: EASE_OUT, delay: d + 0.35 });
    },
  };
}

function setup(el: HTMLElement): Reveal {
  const extra = Number(el.dataset.delay ?? 0);
  const r =
    el.dataset.reveal === 'lines' ? setupLines(el) :
    el.dataset.reveal === 'image' ? setupImage(el) :
    el.dataset.reveal === 'fade' ? setupFade(el) :
    setupUp(el);
  // Suma el retraso propio del elemento (data-delay) al de la cascada
  return { el, play: (d) => r.play(d + extra) };
}

export function initAnimations() {
  // Avisa a la red de seguridad de BaseLayout de que el script ha arrancado
  (window as any).__glossyAnim = true;

  const items = [...document.querySelectorAll<HTMLElement>('[data-reveal]')];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!items.length || reduce) return showAll();

  const start = () => {
    const reveals = items.map(setup);
    const vh = window.innerHeight;
    let visibleIndex = 0;

    reveals.forEach((r) => {
      const inView = r.el.getBoundingClientRect().top < vh * 0.9;
      if (inView) {
        // Lo visible al cargar: en cascada, como una entrada de escena
        r.play(visibleIndex++ * CASCADE);
      } else {
        const trigger = r.el.closest<HTMLElement>('[data-reveal-group]') ?? r.el;
        ScrollTrigger.create({ trigger, start: 'top 85%', once: true, onEnter: () => r.play(0) });
      }
    });

    // Recalcula posiciones cuando terminan de cargar fotos y fuentes
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
  };

  // Arranca cuando termina la pantalla de carga ("glossy:ready") y están las fuentes
  // (hacen falta para partir bien los titulares en líneas). Si algo falla, a los 4 s arranca igual.
  let started = false;
  const go = () => {
    if (started) return;
    started = true;
    document.fonts.ready.then(start);
  };
  if ((window as any).__glossyReady) go();
  else window.addEventListener('glossy:ready', go, { once: true });
  setTimeout(go, 4000);
}
