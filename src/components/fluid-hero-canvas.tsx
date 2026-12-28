"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { SIMPLEX_NOISE_GLSL, mountWaveSurface } from "@/lib/webgl-wave";

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uScroll;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vNormal;

  ${SIMPLEX_NOISE_GLSL}

  void main() {
    vUv = uv;
    vec3 pos = position;
    float n1 = snoise(vec3(pos.xy * 0.65 + uMouse * 0.35, uTime * 0.18));
    float n2 = snoise(vec3(pos.xy * 1.4 - uMouse * 0.2, uTime * 0.24 + 4.2));
    float elevation = n1 * 0.48 + n2 * 0.22;
    pos.z += elevation + uScroll * -0.45;
    vElevation = elevation;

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

    float edge = smoothstep(0.95, 0.28, length((vUv - vec2(0.58, 0.48)) * vec2(1.35, 1.55)));
    gl_FragColor = vec4(col, edge * 0.92);
  }
`;

export function FluidHeroCanvas() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    return mountWaveSurface({
      host,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uScroll: { value: 0 },
      },
      cameraFov: 42,
      cameraPosition: [0, -0.35, 4.35],
      planeSize: [9.5, 6.2, 110, 80],
      meshPosition: [1.15, 0.05, 0],
      meshRotation: [-0.28, -0.18, 0.08],
      mouseLerp: 0.045,
      trackScroll: true,
      onFrame: ({ uniforms, mesh, mouse, scroll }) => {
        uniforms.uScroll.value = scroll;
        mesh.rotation.y = -0.18 + mouse.x * 0.06;
        mesh.rotation.x = -0.28 + mouse.y * 0.04;
      },
    });
  }, []);

  return <div ref={hostRef} className="hero-canvas-layer" aria-hidden="true" />;
}
