"use client";
import { useEffect, useRef } from "react";

type P = { x: number; y: number; z: number; nx: number; ny: number; nz: number };
type V = [number, number, number];

const norm = (v: V): V => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };

/** A detailed twin-tail fighter sampled as a dense point cloud with normals (nose at +x, up +y). */
function buildJet(): P[] {
  const pts: P[] = [];
  const push = (x: number, y: number, z: number, n: V) => pts.push({ x, y, z, nx: n[0], ny: n[1], nz: n[2] });

  const tri = (a: V, b: V, c: V, steps: number, flip = false) => {
    const e1: V = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const e2: V = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = norm([e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]]);
    if (flip) n = [-n[0], -n[1], -n[2]];
    for (let i = 0; i <= steps; i++)
      for (let j = 0; j <= steps - i; j++) {
        const u = i / steps, v = j / steps, w = 1 - u - v;
        push(a[0] * w + b[0] * u + c[0] * v, a[1] * w + b[1] * u + c[1] * v, a[2] * w + b[2] * u + c[2] * v, n);
      }
  };
  const quad = (a: V, b: V, c: V, d: V, steps: number) => { tri(a, b, c, steps); tri(a, c, d, steps); };

  // Fuselage: chined cross-section (wider than tall), pointed nose, flat tail
  for (let i = 0; i <= 200; i++) {
    const u = -1 + (2.1 * i) / 200; // -1 .. 1.1
    let rw: number, rh: number;
    if (u > 0.55) { const k = (1.1 - u) / 0.55; rw = 0.12 * Math.pow(k, 0.75); rh = 0.085 * Math.pow(k, 0.75); }
    else if (u < -0.85) { rw = 0.12; rh = 0.075; }
    else { rw = 0.12; rh = 0.085; }
    for (let k = 0; k < 56; k++) {
      const a = (k / 56) * Math.PI * 2;
      const c = Math.cos(a), s = Math.sin(a);
      // superellipse for the chined look
      const e = 0.7;
      const cy = Math.sign(c) * Math.pow(Math.abs(c), e), sz = Math.sign(s) * Math.pow(Math.abs(s), e);
      push(u, rh * cy, rw * sz, norm([0, cy / rh, sz / rw]));
    }
  }
  // Canopy bubble
  for (let i = 0; i <= 60; i++) {
    const u = 0.28 + (0.4 * i) / 60;
    const k = Math.sin(((u - 0.28) / 0.4) * Math.PI);
    for (let j = 0; j <= 24; j++) {
      const a = (j / 24) * Math.PI;
      const cy = Math.sin(a), cz = Math.cos(a);
      push(u, 0.075 + 0.06 * k * cy, 0.05 * k * cz, norm([0, cy, cz]));
    }
  }
  for (const s of [1, -1]) {
    // Intakes (boxy, alongside the fuselage)
    quad([0.35, 0.05, 0.11 * s], [-0.15, 0.05, 0.16 * s], [-0.15, -0.07, 0.16 * s], [0.35, -0.07, 0.11 * s], 22);
    quad([0.35, 0.05, 0.11 * s], [-0.15, 0.05, 0.16 * s], [-0.15, 0.05, 0.1 * s], [0.35, 0.05, 0.08 * s], 16);
    // Main diamond wing (top + bottom), slight anhedral
    tri([0.32, 0, 0.13 * s], [-0.42, -0.02, 0.86 * s], [-0.62, 0, 0.12 * s], 70);
    tri([-0.42, -0.02, 0.86 * s], [-0.56, -0.02, 0.86 * s], [-0.62, 0, 0.12 * s], 18);
    // Horizontal stabilizers
    tri([-0.66, 0, 0.1 * s], [-1.0, -0.01, 0.46 * s], [-1.02, 0, 0.1 * s], 30);
    // Canted vertical tails
    tri([-0.55, 0.06, 0.11 * s], [-0.95, 0.42, 0.22 * s], [-0.98, 0.06, 0.12 * s], 34);
    tri([-0.95, 0.42, 0.22 * s], [-1.05, 0.42, 0.22 * s], [-0.98, 0.06, 0.12 * s], 10);
    // Twin nozzles
    for (let i = 0; i <= 14; i++) {
      const u = -1.0 - (0.1 * i) / 14;
      for (let k = 0; k < 28; k++) {
        const a = (k / 28) * Math.PI * 2;
        push(u, 0.05 * Math.cos(a), 0.055 * s + 0.05 * Math.sin(a), [0, Math.cos(a), Math.sin(a)]);
      }
    }
    // Wing-tip missiles
    for (let i = 0; i <= 40; i++) {
      const u = -0.62 + (0.5 * i) / 40;
      for (let k = 0; k < 10; k++) {
        const a = (k / 10) * Math.PI * 2;
        push(u, -0.02 + 0.014 * Math.cos(a), 0.88 * s + 0.014 * Math.sin(a), [0, Math.cos(a), Math.sin(a)]);
      }
    }
  }
  return pts;
}

const RAMP = " .`,:;-=+*%#@";

/** One detailed 3D ASCII fighter. It idles in a slow turn; drag to rotate it. */
export default function AsciiJets() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!.parentElement as HTMLElement;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const jet = buildJet();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0, H = 0, cols = 0, rows = 0, cw = 0, ch = 0;
    let chars = new Uint8Array(0), depth = new Float32Array(0);
    const resize = () => {
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const fs = W < 700 ? 6 : W < 1100 ? 7.5 : 9;
      ctx.font = `500 ${fs}px "Roboto Mono", ui-monospace, monospace`;
      ctx.textBaseline = "top";
      cw = ctx.measureText("M").width; ch = fs * 1.12;
      cols = Math.ceil(W / cw); rows = Math.ceil(H / ch);
      chars = new Uint8Array(cols * rows);
      depth = new Float32Array(cols * rows);
    };
    resize();

    // Drag to rotate (with momentum); idle motion continues underneath.
    let uYaw = 0, uPitch = 0, vYaw = 0, vPitch = 0, dragging = false, lx = 0, ly = 0;
    const onDown = (e: PointerEvent) => {
      dragging = true; lx = e.clientX; ly = e.clientY;
      wrap.setPointerCapture(e.pointerId); wrap.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
      vYaw = dx * 0.008; vPitch = dy * 0.006;
      uYaw += vYaw; uPitch = Math.max(-1.2, Math.min(1.2, uPitch + vPitch));
    };
    const onUp = (e: PointerEvent) => {
      dragging = false; wrap.style.cursor = "grab";
      if (wrap.hasPointerCapture(e.pointerId)) wrap.releasePointerCapture(e.pointerId);
    };
    wrap.style.cursor = "grab";
    wrap.style.touchAction = "pan-y";
    wrap.addEventListener("pointerdown", onDown);
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerup", onUp);
    wrap.addEventListener("pointercancel", onUp);

    const L = norm([0.35, 0.85, 0.4]);

    const draw = (time: number) => {
      const t = reduced ? 0 : time / 1000;
      if (!dragging) {
        uYaw += vYaw; uPitch = Math.max(-1.2, Math.min(1.2, uPitch + vPitch));
        vYaw *= 0.94; vPitch *= 0.94;
        uPitch *= 0.985; // ease back toward level flight
      }
      chars.fill(0); depth.fill(-1e9);

      const yaw = -0.55 + Math.sin(t * 0.22) * 0.45 + uYaw;
      const pitch = Math.sin(t * 0.5) * 0.03;
      const roll = Math.sin(t * 0.3) * 0.18 - vYaw * 6;
      const cyw = Math.cos(yaw), syw = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const cr = Math.cos(roll), sr = Math.sin(roll);
      const tilt = 0.52 + uPitch; const ct = Math.cos(tilt), st = Math.sin(tilt); // camera looks down; drag up/down to orbit
      const sc = Math.min(W * 0.26, H * 0.62);
      const ox = W * 0.5, oy = H * 0.7 + Math.sin(t * 0.8) * 3;

      for (let i = 0; i < jet.length; i++) {
        const p = jet[i];
        let y = p.y * cr - p.z * sr, z = p.y * sr + p.z * cr, x = p.x;
        let ny = p.ny * cr - p.nz * sr, nz = p.ny * sr + p.nz * cr, nx = p.nx;
        let q = x * cp - y * sp; y = x * sp + y * cp; x = q;
        q = nx * cp - ny * sp; ny = nx * sp + ny * cp; nx = q;
        q = x * cyw + z * syw; z = -x * syw + z * cyw; x = q;
        q = nx * cyw + nz * syw; nz = -nx * syw + nz * cyw; nx = q;
        q = y * ct - z * st; z = y * st + z * ct; y = q;
        q = ny * ct - nz * st; nz = ny * st + nz * ct; ny = q;

        const persp = 3 / (3 + z);
        const c = Math.floor((ox + x * sc * persp) / cw);
        const r = Math.floor((oy - y * sc * persp) / ch);
        if (c < 0 || r < 0 || c >= cols || r >= rows) continue;
        const idx = r * cols + c;
        if (-z <= depth[idx]) continue;
        depth[idx] = -z;
        const d = nx * L[0] + ny * L[1] + nz * L[2];
        const half = Math.abs(d) * 0.7 + 0.15;                    // two-sided half-lambert
        const spec = Math.pow(Math.max(0, d), 18) * 0.25;          // small highlight
        const fog = 1 - Math.min(0.55, Math.max(0, (z + 0.9) * 0.3)); // farther = lighter
        const lum = Math.min(1, (half + spec) * fog);
        chars[idx] = 1 + Math.min(RAMP.length - 2, Math.floor(lum * (RAMP.length - 1)));
      }

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#f1e4e5";
      for (let r = 0; r < rows; r++) {
        let line = "", any = false;
        for (let c = 0; c < cols; c++) {
          const v = chars[r * cols + c];
          if (v) any = true;
          line += v ? RAMP[v] : " ";
        }
        if (any) ctx.fillText(line, 0, r * ch);
      }
    };

    let raf = 0, visible = true;
    const loop = (now: number) => { draw(now); if (visible && !reduced) raf = requestAnimationFrame(loop); };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    io.observe(wrap);
    const ro = new ResizeObserver(() => { resize(); draw(performance.now()); });
    ro.observe(wrap);

    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      wrap.removeEventListener("pointerdown", onDown);
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerup", onUp);
      wrap.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div ref={wrapRef} className="footer-ascii" aria-hidden="true">
      <canvas ref={canvasRef} />
    </div>
  );
}
