"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

type ThemeKey = "emberline" | "slate" | "ledger" | "neatline" | "alder";

interface ShaderTheme {
  base: [number, number, number];
  mid: [number, number, number];
  accent: [number, number, number];
  rim: [number, number, number];
  freq: number;
  speed: number;
  amp: number;
}

const THEMES: Record<ThemeKey, ShaderTheme> = {
  emberline: {
    base: [0.031, 0.039, 0.059],
    mid: [0.16, 0.075, 0.055],
    accent: [0.95, 0.42, 0.16],
    rim: [1.0, 0.72, 0.46],
    freq: 0.72,
    speed: 0.19,
    amp: 0.42,
  },
  slate: {
    base: [0.031, 0.039, 0.059],
    mid: [0.055, 0.125, 0.22],
    accent: [0.22, 0.52, 0.88],
    rim: [0.58, 0.82, 0.98],
    freq: 0.56,
    speed: 0.15,
    amp: 0.36,
  },
  ledger: {
    base: [0.031, 0.039, 0.059],
    mid: [0.045, 0.14, 0.34],
    accent: [0.184, 0.42, 1.0],
    rim: [0.49, 0.827, 0.988],
    freq: 0.85,
    speed: 0.16,
    amp: 0.34,
  },
  neatline: {
    base: [0.031, 0.039, 0.059],
    mid: [0.04, 0.17, 0.14],
    accent: [0.12, 0.68, 0.54],
    rim: [0.52, 0.92, 0.82],
    freq: 0.64,
    speed: 0.14,
    amp: 0.32,
  },
  alder: {
    base: [0.031, 0.039, 0.059],
    mid: [0.05, 0.15, 0.24],
    accent: [0.28, 0.64, 0.82],
    rim: [0.68, 0.88, 0.96],
    freq: 0.48,
    speed: 0.12,
    amp: 0.3,
  },
};

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uFreq;
  uniform float uSpeed;
  uniform float uAmp;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vNormal;

  vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod(i, 289.0);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    vUv = uv;
    vec3 pos = position;
    float t = uTime * uSpeed;
    float n1 = snoise(vec3(pos.xy * uFreq + uMouse * 0.25, t));
    float n2 = snoise(vec3(pos.xy * (uFreq * 1.9) - uMouse * 0.15, t * 1.25 + 3.1));
    float elevation = (n1 * 0.72 + n2 * 0.28) * uAmp;
    pos.z += elevation;
    vElevation = elevation;

    float eps = 0.08;
    float nx = snoise(vec3((pos.xy + vec2(eps, 0.0)) * uFreq + uMouse * 0.25, t)) - n1;
    float ny = snoise(vec3((pos.xy + vec2(0.0, eps)) * uFreq + uMouse * 0.25, t)) - n1;
    vNormal = normalize(vec3(-nx * 2.1, -ny * 2.1, 1.0));

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec2 uMouse;
  uniform vec3 uBase;
  uniform vec3 uMid;
  uniform vec3 uAccent;
  uniform vec3 uRim;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vNormal;

  void main() {
    vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0));
    vec3 n = normalize(vNormal);
    float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 2.3);

    vec3 light1 = normalize(vec3(0.55 + uMouse.x * 0.3, 0.45 + uMouse.y * 0.25, 0.8));
    vec3 light2 = normalize(vec3(-0.65, -0.25, 0.6));
    float spec1 = pow(max(dot(reflect(-light1, n), viewDir), 0.0), 20.0);
    float spec2 = pow(max(dot(reflect(-light2, n), viewDir), 0.0), 12.0);

    float crest = smoothstep(-0.28, 0.36, vElevation);
    vec3 col = mix(uBase, uMid, crest * 0.82);
    col = mix(col, uAccent, fresnel * 0.64);
    col += uAccent * spec1 * 0.45;
    col += uRim * spec2 * 0.22;

    float edge = smoothstep(0.95, 0.18, length((vUv - vec2(0.72, 0.42)) * vec2(1.2, 1.75)));
    gl_FragColor = vec4(col, edge * 0.72);
  }
`;

export function CaseStudyShader({ kind }: { kind: string }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const theme = THEMES[(kind as ThemeKey) in THEMES ? (kind as ThemeKey) : "ledger"];

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      40,
      Math.max(host.clientWidth, 1) / Math.max(host.clientHeight, 1),
      0.1,
      20
    );
    camera.position.set(0, -0.2, 4.1);
    camera.lookAt(0, 0, 0);

    const geometry = new THREE.PlaneGeometry(10.5, 5.2, 92, 56);
    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uBase: { value: new THREE.Color(...theme.base) },
      uMid: { value: new THREE.Color(...theme.mid) },
      uAccent: { value: new THREE.Color(...theme.accent) },
      uRim: { value: new THREE.Color(...theme.rim) },
      uFreq: { value: theme.freq },
      uSpeed: { value: theme.speed },
      uAmp: { value: theme.amp },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(0.85, 0.1, 0);
    mesh.rotation.set(-0.22, -0.14, 0.04);
    scene.add(mesh);

    const targetMouse = new THREE.Vector2(0, 0);
    let isVisible = true;
    let isHidden = document.hidden;
    let rafId = 0;
    const clock = new THREE.Clock();

    function onPointerMove(e: PointerEvent) {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    }

    function onResize() {
      if (!host) return;
      const w = Math.max(host.clientWidth, 1);
      const h = Math.max(host.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    function onVisibility() {
      isHidden = document.hidden;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(host);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    function animate() {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || isHidden) return;
      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uMouse.value.lerp(targetMouse, 0.04);
      renderer.render(scene, camera);
    }
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [kind]);

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    />
  );
}
