"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { SceneInput } from "./site-canvas";

/*
 * Святкова сцена «Нічні гірлянди»: ялинка, зібрана з тисячі вогників-гірлянд, і тепле боке навколо.
 * Усе — точки з власним шейдером: мерехтіння, хвиля світла вгору по гірляндах і спалах при наведенні.
 */

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const bulbVertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uBoost;
  uniform float uPixelRatio;
  attribute vec3 aColor;
  attribute float aPhase;
  attribute float aScale;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float twinkle = 0.55 + 0.45 * sin(uTime * (1.1 + aPhase * 1.7) + aPhase * 6.2831);
    // Хвиля світла, що біжить знизу вгору гірляндами.
    float wave = pow(0.5 + 0.5 * sin(position.y * 2.2 - uTime * 1.6), 10.0);
    float b = twinkle + wave * 0.9 + uBoost * 0.45;
    vColor = aColor * (0.55 + 0.55 * b);
    vAlpha = clamp(0.3 + 0.7 * b, 0.0, 1.0);
    gl_PointSize = min(uSize * aScale * (0.75 + 0.35 * b) * uPixelRatio * (100.0 / -mv.z), 120.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const bulbFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float core = smoothstep(0.16, 0.0, d);
    float glow = smoothstep(0.5, 0.0, d);
    float a = (core + glow * glow * 0.6) * vAlpha;
    if (a < 0.01) discard;
    gl_FragColor = vec4(vColor + core * 0.35, a);
  }
`;

const bokehVertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  attribute vec3 aColor;
  attribute float aPhase;
  attribute float aScale;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    p.y += sin(uTime * 0.25 + aPhase * 6.2831) * 0.25;
    p.x += cos(uTime * 0.2 + aPhase * 4.0) * 0.18;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float flicker = 0.75 + 0.25 * sin(uTime * (0.6 + aPhase) + aPhase * 10.0);
    float depth = smoothstep(46.0, 10.0, -mv.z) * smoothstep(0.5, 3.0, -mv.z);
    vColor = aColor;
    vAlpha = flicker * depth;
    gl_PointSize = min(uSize * aScale * uPixelRatio * (100.0 / -mv.z), 220.0);
    gl_Position = projectionMatrix * mv;
  }
`;

const bokehFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float disc = smoothstep(0.5, 0.43, d);
    float rim = smoothstep(0.5, 0.46, d) * (1.0 - smoothstep(0.46, 0.38, d));
    float a = (disc * 0.11 + rim * 0.1) * vAlpha;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor, a);
  }
`;

const WARM = ["#fff1d0", "#ffc46b", "#ffb547", "#ff8a3d"];
const RED = "#ff5a4f";
const PINE = "#3f9a6c";

function pushColor(arr: number[], hex: string) {
  const c = new THREE.Color(hex);
  arr.push(c.r, c.g, c.b);
}

/** Геометрія ялинки: три спіральні гірлянди, тьмяні «хвоїнки» всередині конуса й зірка на верхівці. */
function buildTree(dense: boolean) {
  const rand = mulberry32(2026);
  const pos: number[] = [];
  const col: number[] = [];
  const phase: number[] = [];
  const scale: number[] = [];
  const H = 3.2;
  const R = 1.35;
  const strands = 3;
  const perStrand = dense ? 190 : 120;

  for (let s = 0; s < strands; s += 1) {
    for (let i = 0; i < perStrand; i += 1) {
      const t = i / perStrand;
      const r = R * (1 - t) + 0.04;
      const a = t * Math.PI * 2 * 5.5 + (s * Math.PI * 2) / strands;
      pos.push(Math.cos(a) * r, -H / 2 + t * H, Math.sin(a) * r);
      const hex = s === 0 ? WARM[0] : s === 1 ? WARM[1 + (i % 2)] : i % 3 === 0 ? RED : WARM[3];
      pushColor(col, hex);
      phase.push(rand());
      scale.push(0.9 + rand() * 0.35);
    }
  }

  const filler = dense ? 520 : 260;
  for (let i = 0; i < filler; i += 1) {
    const t = Math.pow(rand(), 0.8);
    const r = R * (1 - t) * (0.55 + rand() * 0.45);
    const a = rand() * Math.PI * 2;
    pos.push(Math.cos(a) * r, -H / 2 + t * H, Math.sin(a) * r);
    pushColor(col, rand() < 0.7 ? PINE : WARM[2]);
    phase.push(rand());
    scale.push(0.4 + rand() * 0.25);
  }

  // Зірка: яскраве ядро й кілька променів-точок.
  const top = H / 2 + 0.22;
  pos.push(0, top, 0);
  pushColor(col, "#fff6da");
  phase.push(0.5);
  scale.push(3.6);
  for (let k = 0; k < 5; k += 1) {
    const a = (k / 5) * Math.PI * 2 + Math.PI / 2;
    for (let j = 1; j <= 3; j += 1) {
      pos.push(Math.cos(a) * 0.08 * j, top + Math.sin(a) * 0.08 * j, 0);
      pushColor(col, "#ffe3a1");
      phase.push(rand());
      scale.push(1.6 - j * 0.3);
    }
  }

  return {
    position: new Float32Array(pos),
    color: new Float32Array(col),
    phase: new Float32Array(phase),
    scale: new Float32Array(scale),
  };
}

const projected = new THREE.Vector3();

/** Ялинка зі світла: у hero праворуч від тексту, далі відпливає й піднімається з кадру. Реагує на курсор. */
export function LightTree({ input, animate, compact }: { input: SceneInput; animate: boolean; compact: boolean }) {
  const group = useRef<THREE.Group>(null);
  const boost = useRef(0);
  const dpr = useThree((s) => s.viewport.dpr);
  const data = useMemo(() => buildTree(!compact), [compact]);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uSize: { value: 1.9 }, uBoost: { value: 0 }, uPixelRatio: { value: 1 } },
        vertexShader: bulbVertex,
        fragmentShader: bulbFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  useFrame((state, delta) => {
    const node = group.current;
    if (!node) return;
    const { camera, clock } = state;
    const progress = input.progress.current;
    const z = camera.position.z - 7;
    const view = state.viewport.getCurrentViewport(camera, [0, 0, z]);
    const wide = view.width / view.height > 1.2;

    const leave = THREE.MathUtils.smoothstep(progress, 0.015, 0.1);
    const exit = wide ? THREE.MathUtils.smoothstep(progress, 0.09, 0.17) : THREE.MathUtils.smoothstep(progress, 0.02, 0.07);
    const tx = wide ? THREE.MathUtils.lerp(0.28, 0.47, leave) * view.width : view.width * 0.34;
    const ty = wide ? (THREE.MathUtils.lerp(-0.03, 0.08, leave) + exit * 1.05) * view.height : (0.27 + exit * 0.9) * view.height;
    node.position.x = THREE.MathUtils.lerp(node.position.x, tx, 0.06);
    node.position.y = THREE.MathUtils.lerp(node.position.y, ty, 0.06);
    node.position.z = z;
    const s = wide ? THREE.MathUtils.lerp(1.12, 0.7, leave) : 0.55;
    node.scale.setScalar(THREE.MathUtils.lerp(node.scale.x || s, s, 0.08));

    // Наведення курсора на ялинку: вона спалахує й крутиться швидше.
    const ndc = projected.copy(node.position).project(camera);
    const cx = ((ndc.x + 1) / 2) * state.size.width;
    const cy = ((1 - ndc.y) / 2) * state.size.height;
    const radius = 1.8 * node.scale.x * (state.size.height / view.height);
    const px = (input.pointer.current.x + 0.5) * state.size.width;
    const py = (input.pointer.current.y + 0.5) * state.size.height;
    const over = Math.hypot(px - cx, py - cy) < radius ? 1 : 0;
    boost.current = THREE.MathUtils.lerp(boost.current, animate ? over : 0, 0.06);
    // Клік-«вибух» кристала в сезон вимкнено.
    input.core.current.r = 0;

    if (animate) {
      node.rotation.y += delta * (0.22 + boost.current * 1.1) + input.pointer.current.x * delta * 0.4;
      node.rotation.x = THREE.MathUtils.lerp(node.rotation.x, input.pointer.current.y * 0.15, 0.05);
    }
    material.uniforms.uTime.value = animate ? clock.elapsedTime : 0;
    material.uniforms.uBoost.value = boost.current;
    material.uniforms.uPixelRatio.value = dpr;
    material.uniforms.uSize.value = 1.9 * node.scale.x;
  });

  return (
    <group ref={group}>
      <points material={material}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.position, 3]} />
          <bufferAttribute attach="attributes-aColor" args={[data.color, 3]} />
          <bufferAttribute attach="attributes-aPhase" args={[data.phase, 1]} />
          <bufferAttribute attach="attributes-aScale" args={[data.scale, 1]} />
        </bufferGeometry>
      </points>
    </group>
  );
}

/** Тепле боке вздовж усього шляху камери: розмиті вогні міста й гірлянд на фоні. */
export function Bokeh({ count, animate }: { count: number; animate: boolean }) {
  const dpr = useThree((s) => s.viewport.dpr);
  const data = useMemo(() => {
    const rand = mulberry32(31);
    const pos = new Float32Array(count * 3);
    const col: number[] = [];
    const phase = new Float32Array(count);
    const scale = new Float32Array(count);
    const palette = ["#ffb547", "#ffc46b", "#fff1d0", "#ff8a3d", RED];
    for (let i = 0; i < count; i += 1) {
      pos[i * 3] = (rand() - 0.5) * 26;
      pos[i * 3 + 1] = (rand() - 0.5) * 16;
      pos[i * 3 + 2] = 4 - rand() * 44;
      pushColor(col, palette[Math.floor(rand() * palette.length)]);
      phase[i] = rand();
      scale[i] = 0.6 + rand() * 1.6;
    }
    return { pos, col: new Float32Array(col), phase, scale };
  }, [count]);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms: { uTime: { value: 0 }, uSize: { value: 2.6 }, uPixelRatio: { value: 1 } },
        vertexShader: bokehVertex,
        fragmentShader: bokehFragment,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    [],
  );

  useFrame((state) => {
    material.uniforms.uTime.value = animate ? state.clock.elapsedTime : 0;
    material.uniforms.uPixelRatio.value = dpr;
  });

  return (
    <points material={material} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.pos, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[data.col, 3]} />
        <bufferAttribute attach="attributes-aPhase" args={[data.phase, 1]} />
        <bufferAttribute attach="attributes-aScale" args={[data.scale, 1]} />
      </bufferGeometry>
    </points>
  );
}
