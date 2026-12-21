"use client";

/* Three.js uniforms are meant to be mutated every frame, outside React rendering. */
/* eslint-disable react-hooks/immutability */

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { AdditiveBlending, type Group, NormalBlending, ShaderMaterial, Vector2, Vector3 } from "three";
import { buildNetwork, buildParticles, phoneOutline } from "./shapes";

const COUNT = 2600;

/** Raw sRGB components: the shaders write straight to the screen. */
const rgb = (hex: string) => new Vector3(...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));
const themes = {
  dark: { a: rgb("#5b8fff"), b: rgb("#a672ff"), s: rgb("#4fe3d0") },
  light: { a: rgb("#2f62e6"), b: rgb("#7a3fe4"), s: rgb("#08685f") },
};

const pointVertex = /* glsl */ `
  attribute vec3 aPhone; attribute float aSeed; attribute float aTint;
  uniform float uMorph, uTime, uSize; uniform vec2 uPointer;
  varying float vTint, vGlow;
  void main() {
    float k = clamp(uMorph * 1.7 - aSeed * 0.7, 0.0, 1.0);
    k = k * k * (3.0 - 2.0 * k);
    vec3 p = mix(position, aPhone, k);
    float travel = sin(k * 3.14159);
    p += travel * 0.55 * vec3(sin(aSeed * 40.0), cos(aSeed * 60.0), sin(aSeed * 90.0));
    p += 0.018 * (1.0 - k * 0.7) * vec3(sin(uTime + aSeed * 50.0), cos(uTime * 0.9 + aSeed * 70.0), 0.0);
    vec2 d = p.xy - uPointer;
    float near = exp(-dot(d, d) * 4.5);
    p.xy += normalize(d + 0.0001) * near * 0.24;
    p.z += near * 0.3;
    vTint = aTint; vGlow = near;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = uSize * (0.65 + aSeed * 0.8 + near * 0.9) / -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;
const pointFragment = /* glsl */ `
  uniform vec3 uA, uB, uS; uniform float uOpacity;
  varying float vTint, vGlow;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.18, r);
    vec3 c = vTint > 1.5 ? uS : mix(uA, uB, clamp(vTint, 0.0, 1.0));
    gl_FragColor = vec4(mix(c, uS, vGlow * 0.8), a * uOpacity);
  }`;
const lineVertex = /* glsl */ `
  attribute float aT; attribute float aSeed; varying float vT, vSeed;
  void main() { vT = aT; vSeed = aSeed; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
/** Each edge carries a pulse, like a signal passing between layers. */
const lineFragment = /* glsl */ `
  uniform vec3 uA, uB, uS; uniform float uTime, uFade, uOpacity; varying float vT, vSeed;
  void main() {
    float head = fract(uTime * (0.16 + vSeed * 0.2) + vSeed * 7.0) * 1.5 - 0.25;
    float pulse = smoothstep(0.14, 0.0, abs(vT - head));
    gl_FragColor = vec4(mix(mix(uA, uB, vT), uS, pulse), (0.3 + pulse * 0.7) * uFade * uOpacity);
  }`;

function Field({ shape, dark }: { shape: number; dark: boolean }) {
  const group = useRef<Group>(null);
  const shapeRef = useRef(shape);
  const pointer = useRef(new Vector2(9, 9));
  const { gl, viewport } = useThree();

  const data = useMemo(() => buildParticles(COUNT), []);
  const wires = useMemo(() => {
    const { edges } = buildNetwork();
    const pos: number[] = [], t: number[] = [], seed: number[] = [];
    edges.forEach(([a, b], i) => { pos.push(...a, ...b); t.push(0, 1); const s = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1; seed.push(s, s); });
    return { pos: new Float32Array(pos), t: new Float32Array(t), seed: new Float32Array(seed) };
  }, []);
  const outline = useMemo(() => {
    const n = 160, pos: number[] = [], t: number[] = [];
    for (let i = 0; i < n; i++) { const a = phoneOutline(i / n), b = phoneOutline((i + 1) / n); pos.push(...a, 0.1, ...b, 0.1); t.push(i / n, (i + 1) / n); }
    return { pos: new Float32Array(pos), t: new Float32Array(t), seed: new Float32Array(n * 2).fill(0.4) };
  }, []);

  const mats = useMemo(() => {
    const c = themes[dark ? "dark" : "light"];
    const shared = { transparent: true, depthWrite: false, blending: dark ? AdditiveBlending : NormalBlending };
    const colors = () => ({ uA: { value: c.a }, uB: { value: c.b }, uS: { value: c.s }, uTime: { value: 0 }, uOpacity: { value: 0 } });
    const line = () => new ShaderMaterial({ ...shared, vertexShader: lineVertex, fragmentShader: lineFragment, uniforms: { ...colors(), uFade: { value: 0 } } });
    return {
      points: new ShaderMaterial({ ...shared, vertexShader: pointVertex, fragmentShader: pointFragment, uniforms: { ...colors(), uMorph: { value: 0 }, uSize: { value: 30 }, uPointer: { value: new Vector2(9, 9) } } }),
      wires: line(),
      outline: line(),
    };
  }, [dark]);
  useEffect(() => () => Object.values(mats).forEach((m) => m.dispose()), [mats]);
  useEffect(() => { shapeRef.current = shape; }, [shape]);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const r = gl.domElement.getBoundingClientRect();
      pointer.current.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2);
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, [gl]);

  const state = useRef({ morph: shape, time: 0, opacity: 0 });
  useFrame((_, delta) => {
    const s = state.current, dt = Math.min(delta, 0.05), g = group.current;
    s.time += dt;
    s.opacity = Math.min(1, s.opacity + dt * 1.4);
    s.morph += Math.sign(shapeRef.current - s.morph) * Math.min(Math.abs(shapeRef.current - s.morph), dt / 1.5);
    const { points, wires: w, outline: o } = mats;
    for (const m of [points, w, o]) { m.uniforms.uTime.value = s.time; m.uniforms.uOpacity.value = s.opacity * (dark ? 0.9 : 0.85); }
    points.uniforms.uMorph.value = s.morph;
    points.uniforms.uSize.value = gl.getPixelRatio() * 25;
    w.uniforms.uFade.value = Math.max(0, 1 - s.morph * 2.4);
    o.uniforms.uFade.value = Math.max(0, s.morph * 2.4 - 1.4);
    if (!g) return;
    // Fit the wider network into narrow canvases; the phone always fits.
    g.scale.setScalar(Math.min(1, viewport.width / (5 - s.morph)));
    const px = Math.abs(pointer.current.x) > 3 ? 0 : pointer.current.x, py = Math.abs(pointer.current.y) > 3 ? 0 : pointer.current.y;
    const sway = Math.sin(s.time * 0.35);
    g.rotation.y += ((s.morph > 0.5 ? -0.32 : 0.42) + sway * 0.14 + px * 0.28 - g.rotation.y) * dt * 3;
    g.rotation.x += (0.06 - py * 0.16 - g.rotation.x) * dt * 3;
    const target = points.uniforms.uPointer.value as Vector2;
    target.lerp(new Vector2((pointer.current.x * viewport.width) / 2, (pointer.current.y * viewport.height) / 2), dt * 9);
  });

  return (
    <group ref={group}>
      <points material={mats.points} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.net, 3]} />
          <bufferAttribute attach="attributes-aPhone" args={[data.phone, 3]} />
          <bufferAttribute attach="attributes-aSeed" args={[data.seed, 1]} />
          <bufferAttribute attach="attributes-aTint" args={[data.tint, 1]} />
        </bufferGeometry>
      </points>
      {([[wires, mats.wires], [outline, mats.outline]] as const).map(([d, m], i) => (
        <lineSegments key={i} material={m} frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[d.pos, 3]} />
            <bufferAttribute attach="attributes-aT" args={[d.t, 1]} />
            <bufferAttribute attach="attributes-aSeed" args={[d.seed, 1]} />
          </bufferGeometry>
        </lineSegments>
      ))}
    </group>
  );
}

export default function MorphField({ shape, dark, running }: { shape: number; dark: boolean; running: boolean }) {
  return (
    <Canvas
      aria-hidden
      dpr={[1, 1.75]}
      frameloop={running ? "always" : "never"}
      camera={{ position: [0, 0, 6.2], fov: 40 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      style={{ pointerEvents: "none" }}
    >
      <Field shape={shape} dark={dark} />
    </Canvas>
  );
}
