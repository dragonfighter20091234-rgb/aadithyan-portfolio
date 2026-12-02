import * as THREE from "three";

export function initHeroScene(canvas) {
  if (!canvas || !window.WebGLRenderingContext) return () => {};

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: window.innerWidth > 700,
      powerPreference: "low-power",
      stencil: false,
      depth: true,
    });
  } catch {
    canvas.closest(".hero-scene")?.classList.add("scene-fallback-only");
    return () => {};
  }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 80);
  camera.position.set(0, 0, 10);
  const group = new THREE.Group();
  group.position.set(2.35, -0.12, 0);
  scene.add(group);

  const orbMaterial = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      uniform float uTime;
      uniform vec2 uPointer;
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying float vWave;
      void main() {
        vec3 p = position;
        float wave = sin(p.y * 4.6 + uTime * 0.42) * cos(p.x * 3.5 - uTime * 0.3);
        p += normal * wave * 0.055;
        vWave = wave;
        vNormal = normalize(normalMatrix * normal);
        vPosition = p;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec3 vNormal;
      varying vec3 vPosition;
      varying float vWave;
      void main() {
        vec3 n = normalize(vNormal);
        vec3 viewDir = normalize(-vPosition);
        float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 2.4);
        float bands = 0.5 + 0.5 * sin(vPosition.y * 7.0 + vPosition.x * 4.0 + uTime * 0.28);
        vec3 deep = vec3(0.12, 0.10, 0.36);
        vec3 violet = vec3(0.55, 0.43, 0.94);
        vec3 ice = vec3(0.63, 0.70, 1.0);
        vec3 color = mix(deep, violet, clamp(bands * 0.74 + vWave * 0.3, 0.0, 1.0));
        color = mix(color, ice, fresnel * 0.8);
        gl_FragColor = vec4(color, 0.92);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  });

  const orbGeometry = new THREE.IcosahedronGeometry(1.52, 4);
  const orb = new THREE.Mesh(orbGeometry, orbMaterial);
  group.add(orb);

  const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0xa18cff,
    transparent: true,
    opacity: 0.38,
    side: THREE.DoubleSide,
  });
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(2.0, 0.008, 4, 140),
    ringMaterial,
  );
  ring.rotation.set(1.03, -0.25, -0.35);
  group.add(ring);

  const innerRingMaterial = new THREE.MeshBasicMaterial({
    color: 0x7775dc,
    transparent: true,
    opacity: 0.24,
  });
  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.8, 0.004, 3, 100),
    innerRingMaterial,
  );
  innerRing.rotation.set(0.78, 0.2, 0.5);
  group.add(innerRing);

  const rockMaterial = new THREE.MeshStandardMaterial({
    color: 0x7366c5,
    roughness: 0.65,
    metalness: 0.18,
    flatShading: true,
  });
  const rocks = [];
  const rockGeometry = new THREE.IcosahedronGeometry(1, 0);
  for (let index = 0; index < 9; index += 1) {
    const rock = new THREE.Mesh(rockGeometry, rockMaterial);
    const angle = (index / 9) * Math.PI * 2;
    const radius = 2.55 + (index % 3) * 0.35;
    rock.position.set(
      Math.cos(angle) * radius,
      Math.sin(angle * 2) * 0.62,
      Math.sin(angle) * radius * 0.42,
    );
    const scale = 0.08 + (index % 3) * 0.045;
    rock.scale.setScalar(scale);
    rock.rotation.set(angle, angle * 0.65, angle * 0.3);
    rock.userData.phase = angle;
    rock.userData.baseY = rock.position.y;
    rocks.push(rock);
    group.add(rock);
  }

  scene.add(new THREE.AmbientLight(0x9b91ff, 1.65));
  const keyLight = new THREE.PointLight(0xc7c1ff, 20, 18);
  keyLight.position.set(3.8, 3.2, 5);
  scene.add(keyLight);
  const fillLight = new THREE.PointLight(0x5742cb, 15, 18);
  fillLight.position.set(-4, -2, 2);
  scene.add(fillLight);

  const pixelRatio = Math.min(
    window.devicePixelRatio || 1,
    window.innerWidth < 700 ? 1.5 : 2,
  );
  renderer.setPixelRatio(pixelRatio);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const pointer = new THREE.Vector2();
  const targetRotation = new THREE.Vector2();
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.x = width < 600 ? 0.55 : 0;
    group.position.x = width < 600 ? 0.85 : 2.35;
    camera.updateProjectionMatrix();
  };
  const onPointerMove = (event) => {
    pointer.set(
      (event.clientX / Math.max(1, window.innerWidth)) * 2 - 1,
      (event.clientY / Math.max(1, window.innerHeight)) * 2 - 1,
    );
    targetRotation.set(pointer.y * -0.09, pointer.x * 0.12);
  };
  const onDeviceOrientation = (event) => {
    if (event.gamma == null || event.beta == null) return;
    targetRotation.set(
      THREE.MathUtils.clamp((event.beta - 45) / 500, -0.1, 0.1),
      THREE.MathUtils.clamp(event.gamma / 300, -0.12, 0.12),
    );
  };

  let inView = true;
  let pageVisible = !document.hidden;
  let animationFrame = 0;
  const clock = new THREE.Clock();
  const render = () => {
    if (!inView || !pageVisible) return;
    animationFrame = requestAnimationFrame(render);
    const elapsed = clock.getElapsedTime();
    orbMaterial.uniforms.uTime.value = elapsed;
    group.rotation.x += (targetRotation.x - group.rotation.x) * 0.025;
    group.rotation.y += (targetRotation.y - group.rotation.y) * 0.025;
    orb.rotation.y = elapsed * 0.06;
    orb.rotation.x = Math.sin(elapsed * 0.12) * 0.035;
    ring.rotation.z = -0.35 + Math.sin(elapsed * 0.16) * 0.018;
    rocks.forEach((rock) => {
      rock.position.y =
        rock.userData.baseY +
        Math.sin(elapsed * 0.35 + rock.userData.phase) * 0.055;
      rock.rotation.y += 0.0008;
    });
    renderer.render(scene, camera);
  };
  const stop = () => {
    cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  };
  const start = () => {
    if (!animationFrame && inView && pageVisible) {
      clock.start();
      render();
    }
  };
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    if (inView) start();
    else stop();
  });
  visibilityObserver.observe(canvas);
  const onVisibilityChange = () => {
    pageVisible = !document.hidden;
    if (pageVisible) start();
    else stop();
  };
  resize();
  start();
  window.addEventListener("resize", resize, { passive: true });
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  window.addEventListener("deviceorientation", onDeviceOrientation, {
    passive: true,
  });
  document.addEventListener("visibilitychange", onVisibilityChange);

  const cleanup = () => {
    window.removeEventListener("pagehide", cleanup);
    stop();
    visibilityObserver.disconnect();
    window.removeEventListener("resize", resize);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("deviceorientation", onDeviceOrientation);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    const disposedGeometries = new Set();
    const disposedMaterials = new Set();
    scene.traverse((object) => {
      if (!object.isMesh) return;
      if (!disposedGeometries.has(object.geometry)) {
        disposedGeometries.add(object.geometry);
        object.geometry.dispose();
      }
      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];
      materials.forEach((material) => {
        if (disposedMaterials.has(material)) return;
        disposedMaterials.add(material);
        Object.values(material).forEach((value) => {
          if (value?.isTexture) value.dispose();
        });
        material.dispose();
      });
    });
    renderer.dispose();
  };
  window.addEventListener("pagehide", cleanup, { once: true });
  return cleanup;
}
