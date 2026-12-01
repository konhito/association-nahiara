import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const warm = new THREE.Color(0xffdfac);

function crystalGeometry(radius, thickness) {
  const vertices = [0, 0, thickness, 0, 0, -thickness];
  const faces = [];
  for (let index = 0; index < 16; index++) {
    const angle = Math.PI / 2 + index * Math.PI / 8;
    const length = index % 2 ? radius * .34 : radius * (index % 4 ? .83 : 1);
    vertices.push(Math.cos(angle) * length, Math.sin(angle) * length, 0);
  }
  for (let index = 0; index < 16; index += 2) {
    const point = index + 2;
    const before = (index + 15) % 16 + 2;
    const after = index + 3;
    const x = vertices[point * 3] * .42;
    const y = vertices[point * 3 + 1] * .42;
    const ridge = vertices.length / 3;
    vertices.push(x, y, thickness * .71, x, y, -thickness * .71);
    faces.push(0, before, ridge, before, point, ridge, point, after, ridge, after, 0, ridge);
    faces.push(1, ridge + 1, before, before, ridge + 1, point, point, ridge + 1, after, after, ridge + 1, 1);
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

function timberGrain(motif) {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 256;
  const brush = canvas.getContext("2d");
  brush.fillStyle = "#efebe5";
  brush.fillRect(0, 0, 64, 256);
  for (let index = 0; index < 35; index++) {
    const x = (index * 13.71) % 64;
    const bend = Math.sin(index * 4.3) * 3;
    brush.strokeStyle = `rgba(94,64,40,${.06 + index % 7 * .018})`;
    brush.lineWidth = .45 + index % 4 * .31;
    brush.beginPath();
    brush.moveTo(x + bend, 0);
    brush.bezierCurveTo(x - bend, 85, x + bend, 171, x, 256);
    brush.stroke();
  }
  if (motif) {
    const growth =
      "M32 241 Q29 226 32 210 Q34 196 32 184 Q26 160 32 141 Q37 116 32 95 Q27 69 32 49 " +
      "M32 228 Q24 229 15 241 M31 221 Q41 227 48 238 M31 216 Q19 217 11 226 " +
      "M32 204 C15 192 21 175 32 168 C44 176 48 192 32 204 " +
      "M32 145 Q17 139 12 119 Q30 120 32 145 M34 130 Q40 107 53 104 Q53 121 34 130 " +
      "M32 49 C21 44 24 29 32 24 C40 29 43 44 32 49 C41 34 52 37 53 47 " +
      "C52 55 41 58 32 49 C42 53 42 65 32 69 C22 65 22 53 32 49 C23 58 12 55 11 47 C12 37 23 34 32 49";
    const pollination =
      "M31 193 C9 173 49 161 34 145 C20 132 51 120 39 103 " +
      "M32 116 C27 104 27 90 32 82 C37 90 37 104 32 116 " +
      "M30 100 C8 94 8 75 16 73 C24 75 28 87 30 100 M34 100 C56 94 56 75 48 73 C40 75 36 87 34 100 " +
      "M30 106 C16 102 13 116 19 122 C25 126 29 115 30 106 M34 106 C48 102 51 116 45 122 C39 126 35 115 34 106 " +
      "M31 85 Q26 75 24 71 M33 85 Q38 75 40 71 " +
      "M23 58 Q11 51 19 42 Q28 43 23 58 M39 47 Q31 37 40 30 Q49 34 39 47 " +
      "M33 29 Q23 20 31 14 Q41 17 33 29 M31 222 Q16 215 19 205 Q32 204 31 222 " +
      "M38 207 Q42 196 49 200 Q50 210 38 207";
    const engraving = new Path2D(motif === "growth" ? growth : pollination);
    brush.lineCap = "round";
    brush.lineJoin = "round";
    brush.lineWidth = 7;
    brush.strokeStyle = "#fff4d5";
    brush.translate(.9, 0);
    brush.stroke(engraving);
    brush.translate(-.9, 0);
    brush.lineWidth = 5.5;
    brush.strokeStyle = "#4a2b18";
    brush.stroke(engraving);
  }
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
  const studio = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const reflections = pmrem.fromScene(studio, .06);
  studio.dispose();
  pmrem.dispose();
  scene.environment = reflections.texture;
  scene.environmentIntensity = .48;
  const camera = new THREE.PerspectiveCamera(32, 1, .1, 60);
  camera.position.set(0, 2.85, 13.9);
  camera.lookAt(0, 2.98, 0);

  const tree = new THREE.Group();
  const crown = new THREE.Group();
  const height = 4.9;
  const radius = 1.22;
  scene.add(tree, crown);
  const grain = timberGrain();
  const carvedGrain = timberGrain("growth");
  const pollinatorGrain = timberGrain("pollination");
  const finishes = {
    pine: { color: 0xa47c56, cap: 0xb58a58, roughness: .53 },
    carved: { color: 0xac8051, cap: 0xba8953, roughness: .61 },
    smoked: { color: 0x654335, cap: 0x78503b, roughness: .7 },
  };
  const timber = new THREE.MeshPhysicalMaterial({
    color: finishes.carved.color, map: carvedGrain, bumpMap: carvedGrain, bumpScale: .013,
    roughness: finishes.carved.roughness, clearcoat: .22, clearcoatRoughness: .42,
  });
  const baseTimber = timber.clone();
  baseTimber.map = grain;
  baseTimber.bumpMap = null;
  const pollinatorTimber = timber.clone();
  pollinatorTimber.map = pollinatorGrain;
  pollinatorTimber.bumpMap = pollinatorGrain;
  const ringProfile = [[-.06, -.024], [-.05, -.035], [.04, -.035], [.054, -.024], [.054, .024],
    [.04, .035], [-.05, .035], [-.06, .024], [-.06, -.024]];
  const base = new THREE.Mesh(new THREE.LatheGeometry(
    ringProfile.map(([offset, y]) => new THREE.Vector2(radius + offset, y)), 112,
  ), baseTimber);
  tree.add(base);

  const tip = new THREE.Vector3(0, height, 0);
  const slatLength = Math.hypot(height, radius);
  const slatGeometry = new RoundedBoxGeometry(.078, slatLength, .106, 2, .011);
  const slatPoints = slatGeometry.attributes.position;
  for (let i = 0; i < slatPoints.count; i++) {
    const taper = 1 - .34 * (slatPoints.getY(i) / slatLength + .5);
    slatPoints.setX(i, slatPoints.getX(i) * taper);
    slatPoints.setZ(i, slatPoints.getZ(i) * taper);
  }
  for (let i = 0; i < 8; i++) {
    const angle = (i + .5) * Math.PI / 4;
    const bottom = new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius);
    const direction = tip.clone().sub(bottom);
    const slat = new THREE.Mesh(slatGeometry, i % 2 ? pollinatorTimber : timber);
    slat.position.copy(bottom).addScaledVector(direction, .5);
    slat.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
    slat.rotateY(-angle + Math.PI / 2);
    tree.add(slat);
  }
  const tipCap = new THREE.Mesh(
    new THREE.LatheGeometry([[0, -.305], [.175, -.305], [.194, -.29], [.191, -.273], [.005, .3], [0, .308]]
      .map(([r, y]) => new THREE.Vector2(r, y)), 16),
    new THREE.MeshPhysicalMaterial({ color: finishes.carved.cap, roughness: .42, clearcoat: .32, metalness: .13 }),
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
  const spill = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 4.6), new THREE.MeshBasicMaterial({
    map: glow, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .35,
  }));
  spill.rotation.x = -Math.PI / 2;
  spill.position.set(0, -.42, .05);
  scene.add(spill);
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
    color: 0xffe6c4, emissive: 0x9e511c, emissiveIntensity: .18, transparent: true,
    envMap: reflections.texture, envMapIntensity: .53,
    opacity: .53, metalness: .68, roughness: .115, side: THREE.DoubleSide, depthWrite: false,
    clearcoat: 1, clearcoatRoughness: .08, iridescence: .18, flatShading: true,
  }));
  const facets = new THREE.LineSegments(new THREE.EdgesGeometry(crystal, 7), new THREE.LineBasicMaterial({
    color: 0xffdbaa, transparent: true, opacity: .5, depthWrite: false,
  }));
  star.add(facets);
  crown.add(star);

  scene.add(new THREE.HemisphereLight(0xffead5, 0x20332b, .85));
  const key = new THREE.DirectionalLight(0xffdfbd, 2.1);
  key.position.set(-3, 5, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9ab9d9, .95);
  rim.position.set(3, 4, -4);
  scene.add(rim);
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
    setFinish(finish) {
      if (lost) return;
      const material = finishes[finish];
      baseTimber.color.setHex(material.color);
      baseTimber.roughness = material.roughness;
      tipCap.material.color.setHex(material.cap);
      for (const [slatMaterial, carving] of [[timber, carvedGrain], [pollinatorTimber, pollinatorGrain]]) {
        slatMaterial.color.setHex(material.color);
        slatMaterial.map = finish === "carved" ? carving : grain;
        slatMaterial.roughness = material.roughness;
        slatMaterial.bumpMap = finish === "carved" ? carving : null;
        slatMaterial.needsUpdate = true;
      }
      if (paused) render(performance.now());
    },
    drawPostcard(context, centerX, top, height) {
      if (lost) return;
      renderer.render(scene, camera);
      const width = height * canvas.width / canvas.height;
      context.drawImage(canvas, centerX - width / 2, top, width, height);
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      scene.traverse((object) => {
        object.geometry?.dispose();
        for (const material of [object.material].flat()) material?.dispose();
      });
      glow.dispose();
      grain.dispose();
      carvedGrain.dispose();
      pollinatorGrain.dispose();
      reflections.dispose();
      renderer.dispose();
      canvas.remove();
      delete host.dataset.webgl;
    },
  };
}
