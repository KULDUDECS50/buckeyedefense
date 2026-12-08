"use client";
import { useEffect, useRef } from "react";
import type { StaticImageData } from "next/image";

const RAMP = " .:-=+*#%@"; // light -> dark

/** Renders a photo as live ASCII: a slow light wave drifts across it and the cursor ripples it. */
export default function Banner({ src, alt, focusY = 0.5 }: { src: StaticImageData; alt: string; focusY?: number }) {
  const wrapRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = new Image();
    img.src = src.src;

    let W = 0, H = 0, cols = 0, rows = 0, cw = 0, ch = 0;
    let lum = new Float32Array(0);
    let born = new Float32Array(0);
    let red = new Uint8Array(0);
    let start = 0;
    let px = -1e4, py = -1e4;

    const sample = () => {
      if (!img.complete || !img.naturalWidth) return;
      const r = wrap.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.style.width = W + "px"; canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const fs = W < 700 ? 8 : 10;
      ctx.font = `500 ${fs}px "Roboto Mono", monospace`;
      ctx.textBaseline = "top";
      cw = ctx.measureText("M").width; ch = fs * 1.1;
      cols = Math.ceil(W / cw); rows = Math.ceil(H / ch);

      // object-fit: cover, sampled at one pixel per character cell
      const off = document.createElement("canvas");
      off.width = cols; off.height = rows;
      const o = off.getContext("2d", { willReadFrequently: true })!;
      const boxAR = W / H, imgAR = img.naturalWidth / img.naturalHeight;
      let sw = img.naturalWidth, sh = img.naturalHeight, sx = 0, sy = 0;
      if (imgAR > boxAR) { sw = sh * boxAR; sx = (img.naturalWidth - sw) / 2; }
      else { sh = sw / boxAR; sy = (img.naturalHeight - sh) * focusY; }
      o.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
      const d = o.getImageData(0, 0, cols, rows).data;
      lum = new Float32Array(cols * rows);
      red = new Uint8Array(cols * rows);
      let lo = 1, hi = 0;
      for (let i = 0; i < cols * rows; i++) {
        const v = (0.2126 * d[i * 4] + 0.7152 * d[i * 4 + 1] + 0.0722 * d[i * 4 + 2]) / 255;
        lum[i] = v; if (v < lo) lo = v; if (v > hi) hi = v;
        const R = d[i * 4], G = d[i * 4 + 1], B = d[i * 4 + 2];
        red[i] = R > 110 && R > G * 1.7 && R > B * 1.7 ? 1 : 0;
      }
      // histogram-equalize so the full character ramp is used, then lift toward light
      const order = Array.from(lum.keys()).sort((a, b) => lum[a] - lum[b]);
      const eq = new Float32Array(lum.length);
      order.forEach((idx, rank) => { eq[idx] = rank / (order.length - 1 || 1); });
      for (let i = 0; i < lum.length; i++) lum[i] = Math.pow(eq[i], 0.8);
      void lo; void hi;
      born = new Float32Array(cols * rows);
      for (let i = 0; i < born.length; i++) born[i] = Math.random() * 0.6 + (i % cols) / cols * 0.4;
      if (!start) start = performance.now();
    };

    const draw = (now: number) => {
      if (!lum.length) return;
      const t = (now - start) / 1000;
      const reveal = reduced ? 1 : Math.min(1, t / 1.1);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#221a1b";
      const accent: string[] = [];
      for (let r = 0; r < rows; r++) {
        let line = "", aline = "", hasA = false;
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          if (born[i] > reveal) { line += " "; aline += " "; continue; }
          let v = 1 - lum[i]; // darkness
          if (!reduced) {
            v += 0.07 * Math.sin(c * 0.09 - t * 0.9 + r * 0.05);
            const dx = c * cw - px, dy = r * ch - py;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) v += 0.08 * Math.cos(dist * 0.07 - t * 4) * (1 - dist / 120);
          }
          if (!(v > 0)) v = 0;
          v = Math.min(0.999, v * 0.92);
          const chr = RAMP[Math.floor(v * RAMP.length)];
          if (red[i]) { const rc = RAMP[Math.max(6, Math.floor(v * RAMP.length))]; aline += rc; line += " "; hasA = true; } else { line += chr; aline += " "; }
        }
        ctx.fillText(line, 0, r * ch);
        accent[r] = hasA ? aline : "";
      }
      ctx.fillStyle = "#8c1d2a";
      for (let r = 0; r < rows; r++) if (accent[r]) ctx.fillText(accent[r], 0, r * ch);
    };

    let raf = 0, visible = true;
    const loop = (now: number) => { draw(now); if (visible && !reduced) raf = requestAnimationFrame(loop); };
    const kick = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); };
    img.onload = () => { sample(); kick(); };
    document.fonts?.ready.then(() => { sample(); kick(); });

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); else cancelAnimationFrame(raf); });
    io.observe(wrap);
    const ro = new ResizeObserver(() => { sample(); kick(); });
    ro.observe(wrap);
    const onMove = (e: PointerEvent) => { const r = wrap.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; };
    const onLeave = () => { px = py = -1e4; };
    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, [src, focusY]);

  return (
    <figure ref={wrapRef} className="banner" role="img" aria-label={alt}>
      <canvas ref={canvasRef} />
    </figure>
  );
}
