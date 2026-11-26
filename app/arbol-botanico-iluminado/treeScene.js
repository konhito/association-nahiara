import * as THREE from "three";

const warm = new THREE.Color(0xffdfac);

function crystalGeometry(radius, thickness) {
  const vertices = [0, 0, thickness, 0, 0, -thickness];
  const faces = [];
  for (let index = 0; index < 16; index++) {
    const angle = Math.PI / 2 + index * Math.PI / 8;
    const length = index % 2 ? radius * .34 : radius * (index % 4 ? .83 : 1);
    vertices.push(Math.cos(angle) * length, Math.sin(angle) * length, 0);
    const a = index + 2;
    const b = (index + 1) % 16 + 2;
    faces.push(0, a, b, 1, b, a);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(faces);
  const faceted = geometry.toNonIndexed();
  geometry.dispose();
  faceted.computeVertexNormals();
  return faceted;
}

function glowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const context = canvas.getContext("2d");
  const radial = context.createRadialGradient(64, 64, 0, 64, 64, 64);
  radial.addColorStop(0, "rgba(255,238,191,1)");
  radial.addColorStop(.13, "rgba(255,214,142,.65)");
  radial.addColorStop(.4, "rgba(255,164,60,.17)");
  radial.addColorStop(1, "rgba(255,153,51,0)");
  context.fillStyle = radial;
  context.fillRect(0, 0, 128, 128);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function mountTree(host) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.24;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, .1, 60);
  camera.position.set(0, 2.85, 13.9);
  camera.lookAt(0, 2.98, 0);

  const tree = new THREE.Group();
  const crown = new THREE.Group();
  const height = 4.9;
  const radius = 1.22;
  scene.add(tree, crown);
  const timber = new THREE.MeshStandardMaterial({ color: 0x9b7854, emissive: 0x21180d, metalness: .04, roughness: .6 });
  const base = new THREE.Mesh(new THREE.TorusGeometry(radius, .035, 12, 96), timber);
  base.rotation.x = Math.PI / 2;
  tree.add(base);

  const tip = new THREE.Vector3(0, height, 0);
  for (let i = 0; i < 8; i++) {
    const angle = (i + .5) * Math.PI / 4;
    const bottom = new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
    const direction = tip.clone().sub(bottom);
    const slat = new THREE.Mesh(new THREE.BoxGeometry(.078, direction.length(), .106), timber);
    slat.position.copy(bottom).addScaledVector(direction, .5);
    slat.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
    slat.rotateY(-angle + Math.PI / 2);
    tree.add(slat);
  }
  const tipCap = new THREE.Mesh(
    new THREE.ConeGeometry(.194, .61, 8),
    new THREE.MeshStandardMaterial({ color: 0xb58a58, roughness: .38, metalness: .12 }),
  );
  tipCap.position.y = height - .08;
  tipCap.rotation.y = Math.PI / 8;
  tree.add(tipCap);

  const tubeRadius = .052;
  const tubeLength = height * .93;
  const light = new THREE.Mesh(
    new THREE.CapsuleGeometry(tubeRadius, tubeLength - 2 * tubeRadius, 6, 32),
    new THREE.ShaderMaterial({
      uniforms: {
        centerColor: { value: new THREE.Color(0xfff3cc) },
        edgeColor: { value: new THREE.Color(0xd98a39) },
      },
      vertexShader: `
        varying vec3 tubeNormal;
        varying vec3 toEye;
        void main() {
          vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
          tubeNormal = normalMatrix * normal;
          toEye = -viewPosition.xyz;
          gl_Position = projectionMatrix * viewPosition;
        }`,
      fragmentShader: `
        uniform vec3 centerColor;
        uniform vec3 edgeColor;
        varying vec3 tubeNormal;
        varying vec3 toEye;
        void main() {
          float facing = max(dot(normalize(tubeNormal), normalize(toEye)), 0.0);
          gl_FragColor = vec4(mix(edgeColor, centerColor, facing * facing), 1.0);
          #include <colorspace_fragment>
        }`,
      toneMapped: false,
    }),
  );
  light.position.y = tubeLength / 2 + .06;
  tree.add(light);

  const glow = glowTexture();
  function halo(parent, x, y, z, width, height, opacity) {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: glow, transparent: true, opacity, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    sprite.position.set(x, y, z);
    sprite.scale.set(width, height, 1);
    parent.add(sprite);
    return sprite;
  }
  halo(tree, 0, height / 2, 0, .48, height * 1.36, .28);
  halo(scene, 0, -.25, -.85, 4.5, .68, .42);
  const crownHalo = halo(crown, 0, 0, -.15, 2.8, 2.8, .58);
  halo(crown, 0, 0, .29, .85, .85, .68);
  const pulse = halo(tree, 0, 0, .07, .56, .9, 0);

  const embers = new THREE.Group();
  scene.add(embers);
  for (let index = 0; index < 18; index++) {
    const angle = index * 2.39996;
    const distance = 1.54 + index % 4 * .29;
    const size = .11 + index % 3 * .035;
    halo(embers, Math.cos(angle) * distance, .15 + index % 7 * .26, Math.sin(angle) * distance, size, size, .9);
  }

  const crystal = crystalGeometry(.71, .22);
  const star = new THREE.Mesh(crystal, new THREE.MeshPhysicalMaterial({
    color: 0xffdba1, emissive: 0xa76221, emissiveIntensity: .48, transparent: true,
    opacity: .66, metalness: .42, roughness: .16, side: THREE.DoubleSide, depthWrite: false,
    clearcoat: 1, flatShading: true,
  }));
  const facets = new THREE.LineSegments(new THREE.EdgesGeometry(crystal, 7), new THREE.LineBasicMaterial({
    color: 0xffdfab, transparent: true, opacity: .64,
  }));
  star.add(facets);
  crown.add(star);

  scene.add(new THREE.HemisphereLight(0xffead5, 0x20332b, 1.55));
  const key = new THREE.DirectionalLight(0xffe0b5, 2.4);
  key.position.set(-3, 5, 4);
  scene.add(key);
  for (const y of [1, 2.6, 4.1]) {
    const inner = new THREE.PointLight(warm, 7, 3);
    inner.position.set(0, y, 0);
    scene.add(inner);
  }

  let frame = 0;
  let lastTime;
  let elapsed = 0;
  let rotation = 0;
  let signalStart = -Infinity;
  let paused = host.dataset.paused === "true" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  function render(time) {
    if (!paused && lastTime !== undefined) elapsed += Math.min(time - lastTime, 50);
    lastTime = time;
    tree.position.y = .05 + Math.sin(elapsed / 2450) * .035;
    tree.rotation.y = .36 + elapsed / 11000 + rotation;
    embers.rotation.y = -elapsed / 17500;
    embers.position.y = Math.sin(elapsed / 2300) * .14;
    crown.position.y = 6.04 + Math.sin(elapsed / 1900) * .045;
    star.rotation.y = .24 + Math.sin(elapsed / 3250) * .38;
    star.rotation.z = Math.sin(elapsed / 4200) * .045;
    const signalAge = elapsed - signalStart;
    const climb = THREE.MathUtils.clamp(signalAge / 820, 0, 1);
    pulse.position.y = .15 + climb * (height - .15);
    pulse.material.opacity = Math.sin(Math.PI * climb) * .95;
    const flare = Math.max(0, 1 - Math.abs(signalAge - 930) / 420);
    crownHalo.material.opacity = .58 + flare * .42;
    crownHalo.scale.setScalar(2.8 + flare * .65);
    renderer.render(scene, camera);
    if (!paused) frame = requestAnimationFrame(render);
  }
  function resize() {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    if (paused) render(performance.now());
  }
  function setPaused(value) {
    cancelAnimationFrame(frame);
    paused = value;
    lastTime = undefined;
    render(performance.now());
  }
  const canvas = renderer.domElement;
  let lost = false;
  canvas.addEventListener("webglcontextlost", () => {
    lost = true;
    observer.disconnect();
    cancelAnimationFrame(frame);
    delete host.dataset.webgl;
  });
  host.append(canvas);
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  setPaused(paused);
  host.dataset.webgl = "true";

  return {
    setPaused(value) {
      if (!lost) setPaused(value);
    },
    turn(direction) {
      if (lost) return;
      rotation += direction * Math.PI / 9;
      if (paused) render(performance.now());
    },
    signal() {
      if (!paused && !lost) signalStart = elapsed;
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scene.traverse((object) => {
        object.geometry?.dispose();
        for (const material of [object.material].flat()) material?.dispose();
      });
      glow.dispose();
      renderer.dispose();
      canvas.remove();
      delete host.dataset.webgl;
    },
  };
}
