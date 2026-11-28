// Client code for the papercraft preview: paper fibre tiles, hero parallax and wind.
// The loop runs only while the hero is on screen, and not at all when the reader asks for less motion.
import { paperSheet, windSway } from './paperkit.js';

function fibreTile(name: string, opts: Record<string, number | string>) {
  const canvas = paperSheet({ size: 320, ...opts }) as HTMLCanvasElement;
  canvas.toBlob((blob) => {
    if (blob) document.documentElement.style.setProperty(name, `url(${URL.createObjectURL(blob)})`);
  });
}

export function initPapercraft() {
  // Seamless sheets of paper (made once, about 20 ms): cream page, kraft ground, and a pale sheet
  // that is multiplied over coloured paper (the rose band, the primary button, the footer).
  const makeTiles = () => {
    fibreTile('--fibre-page', { color: '#f1e6d0', seed: 7, fibres: 0.8, mottle: 0.035, grain: 0.025, tooth: 0.035 });
    fibreTile('--fibre-ground', { color: '#e3d2b3', seed: 3, fibres: 1, mottle: 0.04, grain: 0.025, tooth: 0.03 });
    fibreTile('--fibre-tint', { color: '#f8f3ea', seed: 5, fibres: 1, mottle: 0.05, grain: 0.035, tooth: 0.05 });
  };
  if ('requestIdleCallback' in window) requestIdleCallback(makeTiles, { timeout: 600 });
  else setTimeout(makeTiles, 50);

  const hero = document.querySelector<HTMLElement>('.pc-hero');
  if (!hero || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const far = hero.querySelector<HTMLElement>('.pc-far');
  const near = hero.querySelector<HTMLElement>('.pc-near');
  const piece = (n: string) => hero.querySelector<SVGElement>(`[data-piece="${n}"]`);
  const flag = piece('flag');
  const hang = piece('hang');
  const waves = ['wave-back', 'wave-mid', 'wave-front'].map(piece);

  // pointer parallax on mouse and pen only; scroll parallax everywhere
  let tx = 0;
  let ty = 0;
  let px = 0;
  let py = 0;
  if (matchMedia('(pointer: fine)').matches) {
    hero.addEventListener(
      'pointermove',
      (e) => {
        const r = hero.getBoundingClientRect();
        tx = (e.clientX - r.left) / r.width - 0.5;
        ty = (e.clientY - r.top) / r.height - 0.5;
      },
      { passive: true },
    );
    hero.addEventListener('pointerleave', () => {
      tx = 0;
      ty = 0;
    });
  }

  let raf = 0;
  let last = 0;
  let time = 0;
  const deg = (rad: number) => ((rad * 180) / Math.PI).toFixed(2);

  const frame = (now: number) => {
    const dt = last ? Math.min(0.05, Math.max(0, (now - last) / 1000)) : 0; // clamp: never a negative step
    last = now;
    time += dt;
    const k = 1 - Math.exp(-dt * 4);
    px += (tx - px) * k;
    py += (ty - py) * k;
    const sy = Math.min(window.scrollY, window.innerHeight);
    if (far) far.style.transform = `translate3d(${(-px * 8).toFixed(2)}px, ${(sy * 0.12 - py * 4).toFixed(2)}px, 0)`;
    if (near) near.style.transform = `translate3d(${(-px * 18).toFixed(2)}px, ${(-py * 4).toFixed(2)}px, 0)`;

    // wind: gust fronts cross the harbour, so neighbours move one after another (windSway from the kit).
    // It fades in after the cards have risen. Idle is a whisper.
    const fade = Math.min(1, Math.max(0, (time - 2.2) / 1.4));
    if (fade > 0) {
      if (flag) flag.style.rotate = `y ${deg(fade * windSway(time, 13.7, 0.7, { amp: 16, hz: 0.9, heroHeight: 1 }))}deg`;
      if (hang) hang.style.rotate = `${deg(fade * windSway(time, 4.2, 0.4, { amp: 3, hz: 0.32, heroHeight: 1 }))}deg`;
      waves.forEach((w, i) => {
        if (!w) return;
        const x = fade * windSway(time, 6 + i * 1.5, i, { amp: 45, hz: 0.22, phase: i * 1.9, heroHeight: 1 }) * (6 + i * 2);
        w.style.translate = `${x.toFixed(2)}px 0`;
      });
    }
    raf = requestAnimationFrame(frame);
  };

  const start = () => {
    if (raf) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  };
  const stop = () => {
    cancelAnimationFrame(raf);
    raf = 0;
  };

  // pause everything (the loop and the CSS animations) while the hero is off screen
  new IntersectionObserver(([entry]) => {
    hero.classList.toggle('pc-paused', !entry.isIntersecting);
    if (entry.isIntersecting) start();
    else stop();
  }).observe(hero);
}
