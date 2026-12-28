"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vNormal;

  // Compact 3D simplex-style wave field for smooth organic liquid metal
  vec4 permute(vec4 x) {
    return mod(((x * 34.0) + 1.0) * x, 289.0);
  }
  vec4 taylorInvSqrt(vec4 r) {
    return 1.79284291400159 - 0.85373472095314 * r;
  }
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
    float n1 = snoise(vec3(pos.xy * 0.65 + uMouse * 0.35, uTime * 0.18));
    float n2 = snoise(vec3(pos.xy * 1.4 - uMouse * 0.2, uTime * 0.24 + 4.2));
    float elevation = n1 * 0.48 + n2 * 0.22;
    pos.z += elevation + uScroll * -0.45;
    vElevation = elevation;

    // Approximate perturbed normal via directional offset
    float eps = 0.08;
    float nx = snoise(vec3((pos.xy + vec2(eps, 0.0)) * 0.65 + uMouse * 0.35, uTime * 0.18)) - n1;
    float ny = snoise(vec3((pos.xy + vec2(0.0, eps)) * 0.65 + uMouse * 0.35, uTime * 0.18)) - n1;
    vNormal = normalize(vec3(-nx * 2.4, -ny * 2.4, 1.0));

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vNormal;

  void main() {
    vec3 viewDir = normalize(vec3(0.0, 0.0, 1.0));
    vec3 n = normalize(vNormal);

    float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 2.4);

    // Directional cobalt key light + subtle ice-cyan rim light
    vec3 lightDir1 = normalize(vec3(0.6 + uMouse.x * 0.4, 0.5 + uMouse.y * 0.35, 0.75));
    vec3 lightDir2 = normalize(vec3(-0.7, -0.35, 0.55));
    float spec1 = pow(max(dot(reflect(-lightDir1, n), viewDir), 0.0), 22.0);
    float spec2 = pow(max(dot(reflect(-lightDir2, n), viewDir), 0.0), 14.0);

    vec3 obsidian = vec3(0.031, 0.039, 0.059);
    vec3 deepBlue = vec3(0.039, 0.141, 0.388);
    vec3 cobalt   = vec3(0.184, 0.420, 1.0);
    vec3 iceCyan  = vec3(0.490, 0.827, 0.988);

    float crest = smoothstep(-0.35, 0.55, vElevation);
    vec3 col = mix(obsidian, deepBlue, crest * 0.78);
    col = mix(col, cobalt, fresnel * 0.72);
    col += cobalt * spec1 * 0.62;
    col += iceCyan * spec2 * 0.24;

    // Gentle radial edge vignette so it melts cleanly into #080A0F
    float edge = smoothstep(0.95, 0.28, length((vUv - vec2(0.58, 0.48)) * vec2(1.35, 1.55)));
    float alpha = edge * 0.92;

    gl_FragColor = vec4(col, alpha);
  }
`;

export function FluidHeroCanvas() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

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

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.setClearColor(0x000000, 0);
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      Math.max(host.clientWidth, 1) / Math.max(host.clientHeight, 1),
      0.1,
      20
    );
    camera.position.set(0, -0.35, 4.35);
    camera.lookAt(0, 0, 0);

    const geometry = new THREE.PlaneGeometry(9.5, 6.2, 110, 80);
    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uScroll: { value: 0 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
    });

    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(1.15, 0.05, 0);
    mesh.rotation.set(-0.28, -0.18, 0.08);
    scene.add(mesh);

    const targetMouse = new THREE.Vector2(0, 0);
    let targetScroll = 0;
    let isVisible = true;
    let isHidden = document.hidden;
    let rafId = 0;
    const clock = new THREE.Clock();

    function onPointerMove(e: PointerEvent) {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    }

    function onScroll() {
      targetScroll = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);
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
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    function animate() {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || isHidden) return;

      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uMouse.value.lerp(targetMouse, 0.045);
      uniforms.uScroll.value += (targetScroll - uniforms.uScroll.value) * 0.06;

      mesh.rotation.y = -0.18 + uniforms.uMouse.value.x * 0.06;
      mesh.rotation.x = -0.28 + uniforms.uMouse.value.y * 0.04;

      renderer.render(scene, camera);
    }

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={hostRef} className="hero-canvas-layer" aria-hidden="true" />;
}
