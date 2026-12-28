"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { PROJECT_THEME_CONFIG, type ProjectTheme } from "@/lib/projects";
import { SIMPLEX_NOISE_GLSL, mountWaveSurface } from "@/lib/webgl-wave";

const VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uFreq;
  uniform float uSpeed;
  uniform float uAmp;
  varying vec2 vUv;
  varying float vElevation;
  varying vec3 vNormal;

  ${SIMPLEX_NOISE_GLSL}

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

export function CaseStudyShader({ kind }: { kind: ProjectTheme }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const { shader: theme } = PROJECT_THEME_CONFIG[kind];

    return mountWaveSurface({
      host,
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uBase: { value: new THREE.Color(...theme.base) },
        uMid: { value: new THREE.Color(...theme.mid) },
        uAccent: { value: new THREE.Color(...theme.accent) },
        uRim: { value: new THREE.Color(...theme.rim) },
        uFreq: { value: theme.freq },
        uSpeed: { value: theme.speed },
        uAmp: { value: theme.amp },
      },
      cameraFov: 40,
      cameraPosition: [0, -0.2, 4.1],
      planeSize: [10.5, 5.2, 92, 56],
      meshPosition: [0.85, 0.1, 0],
      meshRotation: [-0.22, -0.14, 0.04],
      mouseLerp: 0.04,
    });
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
