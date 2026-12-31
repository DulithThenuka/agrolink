import React, { useEffect, useRef, useState } from 'react';

/**
 * TopographicFieldCanvas
 * Inspired by glsl-studies, maptoposter, and dimensional-drawing.
 * Renders subtle cartographic elevation contour lines of Sri Lanka's agricultural
 * highlands via a lightweight custom WebGL fragment shader, with graceful fallback.
 */
const VERTEX_SHADER = `
  attribute vec2 a_pos;
  void main() {
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform vec2 u_res;
  uniform float u_time;
  uniform vec2 u_mouse;
  uniform vec3 u_bg;
  uniform vec3 u_line;
  uniform vec3 u_accent;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / u_res.xy;
    float aspect = u_res.x / max(u_res.y, 1.0);
    vec2 p = vec2(uv.x * aspect, uv.y) * 2.35;

    // Gentle drift + subtle pointer parallax
    vec2 drift = vec2(u_time * 0.025, u_time * 0.014);
    vec2 pointer = (u_mouse - 0.5) * 0.16;

    float h = fbm(p + drift + pointer);
    float h2 = fbm(p * 1.4 - drift * 0.6 + vec2(4.2, 1.9));
    float elev = mix(h, h2, 0.35);

    // Cartographic contour rings
    float levels = 11.0;
    float f = fract(elev * levels);
    float contour = 1.0 - smoothstep(0.0, 0.055, abs(f - 0.5));

    // Secondary index contour every 3rd band
    float majorF = fract(elev * (levels / 3.0));
    float majorContour = 1.0 - smoothstep(0.0, 0.032, abs(majorF - 0.5));

    vec3 col = u_bg;
    col = mix(col, u_line, contour * 0.24);
    col = mix(col, u_accent, majorContour * 0.22);

    // Soft radial vignette so edges blend seamlessly
    float dist = length(uv - vec2(0.5));
    col = mix(col, u_bg, smoothstep(0.38, 0.78, dist));

    gl_FragColor = vec4(col, 1.0);
  }
`;

export const TopographicFieldCanvas = ({
  theme = 'light',
  className = '',
}) => {
  const canvasRef = useRef(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', { alpha: false, antialias: true });
    if (!gl) {
      setFallback(true);
      return;
    }

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vs || !fs) {
      setFallback(true);
      return;
    }

    const program = gl.createProgram();
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      setFallback(true);
      return;
    }

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_pos');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'u_res');
    const uTime = gl.getUniformLocation(program, 'u_time');
    const uMouse = gl.getUniformLocation(program, 'u_mouse');
    const uBg = gl.getUniformLocation(program, 'u_bg');
    const uLine = gl.getUniformLocation(program, 'u_line');
    const uAccent = gl.getUniformLocation(program, 'u_accent');

    if (theme === 'dark') {
      gl.uniform3f(uBg, 0.078, 0.161, 0.118);      // #14291E botanical
      gl.uniform3f(uLine, 0.518, 0.702, 0.596);    // #84B398 moss
      gl.uniform3f(uAccent, 0.784, 0.608, 0.235);  // #C89B3C ochre
    } else {
      gl.uniform3f(uBg, 0.969, 0.961, 0.941);      // #F7F5F0 rice paper
      gl.uniform3f(uLine, 0.118, 0.302, 0.212);    // #1E4D36 field moss
      gl.uniform3f(uAccent, 0.722, 0.365, 0.169);  // #B85D2B terracotta
    }

    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        mouse.tx = (e.clientX - rect.left) / rect.width;
        mouse.ty = 1.0 - (e.clientY - rect.top) / rect.height;
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = canvas.clientWidth || 600;
      const h = canvas.clientHeight || 400;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uRes, canvas.width, canvas.height);
    };
    resize();
    window.addEventListener('resize', resize);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId;
    const start = performance.now();

    const render = (now) => {
      const elapsed = reducedMotion ? 0 : (now - start) * 0.001;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!reducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', resize);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [theme]);

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none ${theme === 'dark' ? 'bg-botanical' : 'bg-canvas'} ${className}`}
      />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none block w-full h-full ${className}`}
    />
  );
};

export default TopographicFieldCanvas;
