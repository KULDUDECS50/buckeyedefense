// @ts-nocheck
"use client";
/* eslint-disable */
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Scroll reveals, FAQ accordions and the hero / emblem character fields. Re-runs per page. */
export default function SiteEffects() {
  const path = usePathname();
  useEffect(() => {

    (function () {
      const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // 1. Scroll reveals & FAQ interactions (independent of canvas)
      try {
        if (!reducedMotion && 'IntersectionObserver' in window) {
          document.documentElement.classList.add('js-animate');
          const revealTargets = document.querySelectorAll('.reveal-fade, .reveal-simple, .update-row, #footer-wordmark');
          const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
              }
            });
          }, { threshold: 0.15 });
          revealTargets.forEach((el) => observer.observe(el));
        }

        // FAQ Accordion
        const faqItems = document.querySelectorAll('.faq-item');
        faqItems.forEach((item) => {
          const trigger = item.querySelector('.faq-trigger');
          if (!trigger) return;
          trigger.addEventListener('click', () => {
            const isOpen = item.getAttribute('data-open') === 'true';
            item.setAttribute('data-open', isOpen ? 'false' : 'true');
            trigger.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
          });
        });

        // Footer email form
        const form = document.getElementById('footer-form');
        const emailInput = document.getElementById('footer-email');
        const statusEl = document.getElementById('footer-form-status');
        if (form && emailInput && statusEl) {
          form.addEventListener('submit', (e) => {
            e.preventDefault();
            const val = emailInput.value.trim();
            if (!val || !val.includes('@')) {
              statusEl.textContent = 'Please enter a valid email address.';
              return;
            }
            statusEl.textContent = 'Thank you. Please also complete the interest form to join.';
            emailInput.value = '';
          });
        }
      } catch (err) {
        document.documentElement.classList.remove('js-animate');
      }

      // Deterministic 2D value noise for organic dot-matrix / ASCII fields
      function hash2(x, y) {
        const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
        return n - Math.floor(n);
      }

      function smoothNoise(x, y) {
        const ix = Math.floor(x);
        const iy = Math.floor(y);
        const fx = x - ix;
        const fy = y - iy;
        const ux = fx * fx * (3 - 2 * fx);
        const uy = fy * fy * (3 - 2 * fy);
        const a = hash2(ix, iy);
        const b = hash2(ix + 1, iy);
        const c = hash2(ix, iy + 1);
        const d = hash2(ix + 1, iy + 1);
        return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
      }

      function fbm(x, y) {
        let v = 0;
        let amp = 0.55;
        let freq = 1;
        for (let i = 0; i < 3; i++) {
          v += amp * smoothNoise(x * freq, y * freq);
          freq *= 2.02;
          amp *= 0.48;
        }
        return v;
      }

      // 2. Hero Dot-Matrix / ASCII Character Field (#0)
      try {
        const heroCanvas = document.getElementById('hero-canvas');
        if (heroCanvas && heroCanvas.getContext) {
          const ctx = heroCanvas.getContext('2d');
          let w = 0;
          let h = 0;
          let dpr = 1;
          let isVisible = true;
          const startTime = performance.now();
          const glyphs = ['.', '·', ':', '+', '×'];

          function resizeHero() {
            const rect = heroCanvas.parentElement.getBoundingClientRect();
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = Math.max(1, Math.floor(rect.width));
            h = Math.max(1, Math.floor(rect.height));
            heroCanvas.width = w * dpr;
            heroCanvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            drawHero(performance.now());
          }

          function drawHero(now) {
            ctx.clearRect(0, 0, w, h);
            const elapsed = reducedMotion ? 1500 : (now - startTime);
            const resolveT = Math.min(1, elapsed / 1200);
            const easeResolve = 1 - Math.pow(1 - resolveT, 3);
            const spacing = reducedMotion ? 14 : (18 - 4 * easeResolve);
            const fadeAlpha = reducedMotion ? 1 : easeResolve;
            const drift = reducedMotion ? 0 : elapsed * 0.00018;

            ctx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            const cols = Math.ceil(w / spacing) + 1;
            const rows = Math.ceil(h / spacing) + 1;

            for (let r = 0; r < rows; r++) {
              const y = r * spacing + spacing * 0.5;
              const ny = y / h;
              for (let c = 0; c < cols; c++) {
                const x = c * spacing + spacing * 0.5;
                const nx = x / w;

                // Denser toward lower left and lower right, lighter through the middle
                const edgeBias = Math.pow(Math.abs(nx - 0.5) * 2, 1.35) * 0.34;
                const lowerBias = ny * 0.28;
                const n = fbm(nx * 4.2 + drift, ny * 3.1 - drift * 0.65);
                const density = n + edgeBias + lowerBias - 0.32;

                if (density < 0.24) continue;

                const strength = Math.min(1, (density - 0.24) / 0.55);
                const alpha = (0.28 + strength * 0.62) * fadeAlpha;

                // Light-grey monochrome palette matching #f5f5f5 -> #cfd3d7
                const shade = Math.round(238 - strength * 34);
                ctx.fillStyle = `rgba(${shade}, ${shade + 1}, ${shade + 3}, ${alpha.toFixed(3)})`;

                if (strength < 0.52) {
                  const rad = 1.2 + strength * 1.6;
                  ctx.beginPath();
                  ctx.arc(x, y, rad, 0, Math.PI * 2);
                  ctx.fill();
                } else {
                  const gIdx = Math.min(glyphs.length - 1, Math.floor((strength - 0.45) * glyphs.length * 1.4));
                  ctx.fillText(glyphs[gIdx], x, y);
                }
              }
            }
          }

          resizeHero();

          if ('ResizeObserver' in window) {
            new ResizeObserver(resizeHero).observe(heroCanvas.parentElement);
          } else {
            window.addEventListener('resize', resizeHero);
          }

          if ('IntersectionObserver' in window) {
            new IntersectionObserver((entries) => {
              isVisible = entries[0].isIntersecting;
            }, { threshold: 0.01 }).observe(heroCanvas);
          }

          if (!reducedMotion) {
            let rafId;
            function loop(now) {
              if (isVisible && !document.hidden) {
                drawHero(now);
              }
              if (heroCanvas.isConnected) rafId = requestAnimationFrame(loop);
            }
            rafId = requestAnimationFrame(loop);
          }
        }
      } catch (err) {
        // Fallback: silent, page stays intact
      }

      // 3. Vision Dotted / ASCII Irregular Ring Emblem (#2)
      try {
        const emblemCanvas = document.getElementById('emblem-canvas');
        if (emblemCanvas && emblemCanvas.getContext) {
          const ectx = emblemCanvas.getContext('2d');
          let ew = 0;
          let eh = 0;
          let edpr = 1;
          let emblemVisible = false;
          let revealStart = null;
          const emblemGlyphs = ['.', '·', ':', '+'];

          function resizeEmblem() {
            const rect = emblemCanvas.parentElement.getBoundingClientRect();
            edpr = Math.min(window.devicePixelRatio || 1, 2);
            ew = Math.max(1, Math.floor(rect.width));
            eh = Math.max(1, Math.floor(rect.height));
            emblemCanvas.width = ew * edpr;
            emblemCanvas.height = eh * edpr;
            ectx.setTransform(edpr, 0, 0, edpr, 0, 0);
            drawEmblem(performance.now());
          }

          function drawEmblem(now) {
            ectx.clearRect(0, 0, ew, eh);
            const spacing = Math.max(10, Math.round(14 * (ew / 650)));
            const cx = ew * 0.49;
            const cy = eh * 0.51;
            const baseR = Math.min(ew, eh) * 0.34;

            let sweepProgress = 1;
            if (!reducedMotion) {
              if (revealStart === null) {
                sweepProgress = 1; // Draw complete first frame before scroll trigger
              } else {
                const t = Math.min(1, (now - revealStart) / 1100);
                sweepProgress = 1 - Math.pow(1 - t, 3);
              }
            }

            const pulse = reducedMotion ? 0 : Math.sin(now * 0.0012) * 0.04;
            ectx.font = '700 10px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
            ectx.textAlign = 'center';
            ectx.textBaseline = 'middle';

            for (let y = spacing * 0.5; y < eh; y += spacing) {
              for (let x = spacing * 0.5; x < ew; x += spacing) {
                const dx = x - cx;
                const dy = y - cy;
                const dist = Math.hypot(dx, dy);
                const angle = Math.atan2(dy, dx); // -PI to PI

                // Clockwise progress starting from upper-left (-2.35 rad)
                let relAngle = angle - (-2.35);
                if (relAngle < 0) relAngle += Math.PI * 2;
                const angleNorm = relAngle / (Math.PI * 2);

                if (angleNorm > sweepProgress) continue;

                // Gap on the right side (around angle 0)
                const gapDist = Math.abs(angle);
                const gapMask = gapDist < 0.34 ? 0 : Math.min(1, (gapDist - 0.34) / 0.25);

                // Thicker upper-left arc, thinner upper-right arc
                const thickness = baseR * (0.34 + 0.16 * Math.cos(angle + 2.2));
                const ringDist = Math.abs(dist - baseR);
                const n = fbm(x * 0.014, y * 0.014);

                let density = (1 - ringDist / (thickness * (0.75 + n * 0.75))) * gapMask;

                // Two small detached clusters at upper right and lower left
                const c1 = Math.hypot(x - ew * 0.80, y - eh * 0.22);
                const c2 = Math.hypot(x - ew * 0.16, y - eh * 0.82);
                if (c1 < baseR * 0.24) {
                  density = Math.max(density, (1 - c1 / (baseR * 0.24)) * (0.65 + n * 0.4));
                }
                if (c2 < baseR * 0.20) {
                  density = Math.max(density, (1 - c2 / (baseR * 0.20)) * (0.6 + n * 0.4));
                }

                // Soft feathery outer specks
                if (density < 0.18) continue;

                const strength = Math.min(1, (density - 0.18) / 0.75 + pulse);
                const shade = Math.round(236 - strength * 36);
                ectx.fillStyle = `rgb(${shade}, ${shade + 1}, ${shade + 3})`;

                if (strength < 0.58) {
                  const rad = 1.4 + strength * 2.1;
                  ectx.beginPath();
                  ectx.arc(x, y, rad, 0, Math.PI * 2);
                  ectx.fill();
                } else {
                  const idx = Math.min(emblemGlyphs.length - 1, Math.floor((strength - 0.5) * emblemGlyphs.length * 1.6));
                  ectx.fillText(emblemGlyphs[idx], x, y);
                }
              }
            }
          }

          resizeEmblem();

          if ('ResizeObserver' in window) {
            new ResizeObserver(resizeEmblem).observe(emblemCanvas.parentElement);
          } else {
            window.addEventListener('resize', resizeEmblem);
          }

          if ('IntersectionObserver' in window) {
            new IntersectionObserver((entries) => {
              emblemVisible = entries[0].isIntersecting;
              if (emblemVisible && revealStart === null) {
                revealStart = performance.now();
              }
            }, { threshold: 0.12 }).observe(emblemCanvas);
          }

          if (!reducedMotion) {
            function emblemLoop(now) {
              if (emblemVisible && !document.hidden) {
                drawEmblem(now);
              }
              if (emblemCanvas.isConnected) requestAnimationFrame(emblemLoop);
            }
            requestAnimationFrame(emblemLoop);
          }
        }
      } catch (err) {
        // Fallback: silent
      }
    })();
  
  }, [path]);
  return null;
}
