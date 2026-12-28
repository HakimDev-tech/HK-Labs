import * as THREE from "three";

export const SIMPLEX_NOISE_GLSL = /* glsl */ `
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
`;

export interface WaveSurfaceOptions {
  host: HTMLDivElement;
  vertexShader: string;
  fragmentShader: string;
  uniforms: Record<string, THREE.IUniform>;
  cameraFov: number;
  cameraPosition: [number, number, number];
  planeSize: [number, number, number, number];
  meshPosition: [number, number, number];
  meshRotation: [number, number, number];
  mouseLerp: number;
  trackScroll?: boolean;
  onFrame?: (ctx: {
    uniforms: Record<string, THREE.IUniform>;
    mesh: THREE.Mesh;
    elapsed: number;
    mouse: THREE.Vector2;
    scroll: number;
  }) => void;
}

export function mountWaveSurface(opts: WaveSurfaceOptions): () => void {
  const { host } = opts;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
  } catch {
    return () => {};
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(host.clientWidth, host.clientHeight);
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    opts.cameraFov,
    Math.max(host.clientWidth, 1) / Math.max(host.clientHeight, 1),
    0.1,
    20
  );
  camera.position.set(...opts.cameraPosition);
  camera.lookAt(0, 0, 0);

  const geometry = new THREE.PlaneGeometry(...opts.planeSize);
  const material = new THREE.ShaderMaterial({
    vertexShader: opts.vertexShader,
    fragmentShader: opts.fragmentShader,
    uniforms: opts.uniforms,
    transparent: true,
    depthWrite: false,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(...opts.meshPosition);
  mesh.rotation.set(...opts.meshRotation);
  scene.add(mesh);

  const targetMouse = new THREE.Vector2(0, 0);
  let targetScroll = 0;
  let currentScroll = 0;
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
  if (opts.trackScroll) {
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  window.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", onVisibility);

  function animate() {
    rafId = requestAnimationFrame(animate);
    if (!isVisible || isHidden) return;

    const elapsed = clock.getElapsedTime();
    const uTime = opts.uniforms.uTime;
    const uMouse = opts.uniforms.uMouse;
    if (uTime) uTime.value = elapsed;
    if (uMouse && uMouse.value instanceof THREE.Vector2) {
      uMouse.value.lerp(targetMouse, opts.mouseLerp);
    }

    if (opts.trackScroll) {
      currentScroll += (targetScroll - currentScroll) * 0.06;
    }

    const mouseVec =
      uMouse && uMouse.value instanceof THREE.Vector2
        ? uMouse.value
        : targetMouse;

    opts.onFrame?.({
      uniforms: opts.uniforms,
      mesh,
      elapsed,
      mouse: mouseVec,
      scroll: currentScroll,
    });

    renderer.render(scene, camera);
  }

  animate();

  return () => {
    cancelAnimationFrame(rafId);
    observer.disconnect();
    window.removeEventListener("pointermove", onPointerMove);
    if (opts.trackScroll) {
      window.removeEventListener("scroll", onScroll);
    }
    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVisibility);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    if (renderer.domElement.parentNode === host) {
      host.removeChild(renderer.domElement);
    }
  };
}
