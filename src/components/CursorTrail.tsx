"use client";

import { useEffect, useRef } from "react";

/**
 * Светящийся шлейф за мышью — та же техника, что на сайте DevFest (cursor-light.js), только в синих тонах.
 * Карта 256×256 в WebGL2 перерисовывается каждый кадр: курсор пишет в неё движение (RG) и «тепло» (B),
 * прошлый кадр сдвигается вдоль движения (шлейф тянется и закручивается) и гаснет.
 * Второй проход красит тепло в синюю палитру; слабое тепло прозрачное, поэтому свет лежит прямо на фоне карточки.
 * Слушает свою карточку (родителя). Только для мыши; при «меньше движения» не включается.
 */

// тепло набирается сразу (без задержки за мышью), шлейф держится чуть дольше, чем на DevFest
const CFG = { intensity: 1, saturation: 1.15, decay: 0.965, size: 1.5, fade: 0.985 };
const RADIUS = 1.7; // пятно крупнее, чем на DevFest
// от слабого к самому горячему. Нижние ступени — ровно цвет карточки (ink #242424), поэтому у края шлейфа нет ореола:
// синий сайта → голубой → белый центр → розовый → малиновый → фиолетовый
const PALETTE = ["#242424", "#242424", "#0388ee", "#ffffff", "#ffc4ea", "#ff7cc8", "#b45cff"];
const SIM = 256;

const VERT = `#version 300 es
in vec2 aPos; out vec2 vUv;
void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;

const DRAW = `#version 300 es
precision highp float;
uniform sampler2D uPrev; uniform vec2 uPos; uniform vec2 uMove; uniform float uAspect;
uniform float uRadius; uniform float uHeat; uniform float uFade;
in vec2 vUv; out vec4 outColor;
void main(){
  vec2 p = vec2(uPos.x, uPos.y / uAspect);
  vec2 q = vec2(vUv.x, vUv.y / uAspect);
  float falloff = 1.0 - smoothstep(-8.0, 0.9, distance(p, q) / uRadius);
  vec2 push = vec2(-uMove.x, uMove.y) * falloff;
  vec4 c = texture(uPrev, vUv + push * 0.01) * uFade;
  c.r += push.x; c.g += push.y;
  c.rg = clamp(c.rg, -1.0, 1.0);
  c.b += uHeat * falloff;
  outColor = vec4(c.rgb, 1.0);
}`;

const SHOW = `#version 300 es
precision highp float;
uniform sampler2D uDraw; uniform vec3 uC[7]; uniform float uSize; uniform float uSat; uniform float uIntensity;
in vec2 vUv; out vec4 outColor;
float band(float at, float width, float t){ return smoothstep(at - width * 0.5, at + width * 0.5, t); }
void main(){
  float t = clamp(texture(uDraw, vUv).b * uSize * 1.25, 0.0, 1.0);
  vec3 col = uC[0];
  col = mix(col, uC[1], band(0.40, 1.00, t));
  col = mix(col, uC[2], band(0.70, 1.00, t));
  col = mix(col, uC[3], band(0.81, 0.72, t));
  col = mix(col, uC[4], band(0.91, 0.52, t));
  col = mix(col, uC[5], band(0.80, 0.50, t));
  col = mix(col, uC[6], band(0.87, 0.27, t));
  float lum = dot(col, vec3(0.2126729, 0.7151522, 0.0721750));
  col = clamp(mix(vec3(lum), col, uSat) * uIntensity, 0.0, 1.0);
  float a = smoothstep(0.18, 0.5, t);
  outColor = vec4(col * a, a);
}`;

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

type Prog = { p: WebGLProgram; u: Record<string, WebGLUniformLocation | null> };

function program(gl: WebGL2RenderingContext, fs: string): Prog {
  const sh = (type: number, src: string) => {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || "shader");
    return s;
  };
  const p = gl.createProgram()!;
  gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, fs));
  gl.bindAttribLocation(p, 0, "aPos");
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "link");
  const u: Prog["u"] = {};
  const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) {
    const info = gl.getActiveUniform(p, i)!;
    u[info.name.replace("[0]", "")] = gl.getUniformLocation(p, info.name);
  }
  return { p, u };
}

function target(gl: WebGL2RenderingContext) {
  const tex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, SIM, SIM, 0, gl.RGBA, gl.HALF_FLOAT, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  const fb = gl.createFramebuffer()!;
  gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  return { tex, fb };
}

export function CursorTrail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let gl: WebGL2RenderingContext | null = null;
    let draw: Prog, show: Prog;
    let a: ReturnType<typeof target>, b: ReturnType<typeof target>;
    const colors = PALETTE.flatMap(hex);
    const pos = [0.5, 0.5], prev = [0.5, 0.5];
    let heat = 0, inside = false, idle = 0, still = 0, raf = 0, last = 0, w = 1, h = 1, radiusPx = 150;

    // WebGL поднимаем только при первом наведении — пять карточек не держат контексты зря
    const init = () => {
      if (gl) return true;
      const ctx = canvas.getContext("webgl2", { alpha: true, antialias: false, premultipliedAlpha: true });
      if (!ctx || !ctx.getExtension("EXT_color_buffer_float")) return false;
      gl = ctx;
      draw = program(gl, DRAW);
      show = program(gl, SHOW);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      a = target(gl);
      b = target(gl);
      resize();
      return true;
    };

    const resize = () => {
      const r = host.getBoundingClientRect();
      w = r.width || 1;
      h = r.height || 1;
      // свет мягкий — хватает разрешения 1x
      const W = Math.max(1, Math.round(w)), H = Math.max(1, Math.round(h));
      if (canvas.width !== W || canvas.height !== H) {
        canvas.width = W;
        canvas.height = H;
      }
      radiusPx = 150 * RADIUS * (Math.max(h, 460) / 500);
    };

    const frame = (dt: number) => {
      const g = gl!;
      const dx = pos[0] - prev[0], dy = pos[1] - prev[1];
      const moving = Math.abs(dx) > 0.001 || Math.abs(dy) > 0.001;
      if (inside && moving) heat = 1.3;
      const heatNow = heat;
      heat *= CFG.decay;
      if (heat < 0.001) heat = 0;

      g.bindFramebuffer(g.FRAMEBUFFER, b.fb);
      g.viewport(0, 0, SIM, SIM);
      g.useProgram(draw.p);
      g.activeTexture(g.TEXTURE0);
      g.bindTexture(g.TEXTURE_2D, a.tex);
      g.uniform1i(draw.u.uPrev, 0);
      g.uniform2f(draw.u.uPos, pos[0], pos[1]);
      g.uniform2f(draw.u.uMove, dx * 10000, dy * 10000);
      g.uniform1f(draw.u.uAspect, w / h);
      g.uniform1f(draw.u.uRadius, radiusPx / w);
      g.uniform1f(draw.u.uHeat, heatNow);
      g.uniform1f(draw.u.uFade, CFG.fade);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
      [a, b] = [b, a];

      g.bindFramebuffer(g.FRAMEBUFFER, null);
      g.viewport(0, 0, canvas.width, canvas.height);
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT);
      g.useProgram(show.p);
      g.activeTexture(g.TEXTURE0);
      g.bindTexture(g.TEXTURE_2D, a.tex);
      g.uniform1i(show.u.uDraw, 0);
      g.uniform3fv(show.u.uC, colors);
      g.uniform1f(show.u.uSize, CFG.size);
      g.uniform1f(show.u.uSat, CFG.saturation);
      g.uniform1f(show.u.uIntensity, CFG.intensity);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);

      prev[0] = pos[0];
      prev[1] = pos[1];
      still = moving ? 0 : still + dt;
      idle = inside ? 0 : idle + dt;
    };

    const loop = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, last ? (now - last) / 1000 : 1 / 60);
      last = now;
      // рисуем, пока шлейф жив: мышь двигалась последние 2.5 с или свет ещё гаснет после ухода
      if ((inside && still < 2.5) || (!inside && idle < 6)) {
        frame(dt);
        raf = requestAnimationFrame(loop);
      } else last = 0;
    };

    const setPos = (e: PointerEvent, both: boolean) => {
      const r = host.getBoundingClientRect();
      pos[0] = (e.clientX - r.left) / r.width;
      pos[1] = 1 - (e.clientY - r.top) / r.height;
      if (both) {
        prev[0] = pos[0];
        prev[1] = pos[1];
      }
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !init()) return;
      if (!inside) {
        inside = true;
        idle = 0;
        resize();
        setPos(e, true);
      } else setPos(e, false);
      still = 0;
      if (!raf) raf = requestAnimationFrame(loop);
    };
    const leave = () => {
      inside = false;
    };

    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    window.addEventListener("resize", resize);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
