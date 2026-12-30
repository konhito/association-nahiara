import { attachDecemberRings } from "./decemberScene";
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

export function mountTree(host, constellations, orbit, decemberRings) {
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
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
  const slatGeometry = new RoundedBoxGeometry(.045, slatLength, .061, 2, .007);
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
    new THREE.LatheGeometry([[0, -.24], [.09, -.24], [.103, -.22], [.096, -.18], [.012, .19], [0, .22]]
      .map(([r, y]) => new THREE.Vector2(r, y)), 16),
    new THREE.MeshPhysicalMaterial({ color: finishes.carved.cap, roughness: .42, clearcoat: .32, metalness: .13 }),
  );
  tipCap.position.y = height - .08;
  tipCap.rotation.y = Math.PI / 8;
  tipCap.visible = !decemberRings;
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
  if (decemberRings) {
    // A luminous inner lining is visible through the gaps between sheets.
    const lining = new THREE.ConeGeometry(radius - .05, height - .2, 64, 1, true);
    const tint = [];
    const position = lining.attributes.position;
    for (let i = 0; i < position.count; i++) {
      const color = new THREE.Color(position.getY(i) > 0 ? 0xbb9170 : 0xfff5b8);
      tint.push(color.r, color.g, color.b);
    }
    lining.setAttribute("color", new THREE.Float32BufferAttribute(tint, 3));
    const diffuser = new THREE.Mesh(lining, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }));
    diffuser.position.y = (height - .2) / 2;
    tree.add(diffuser);
    for (const fraction of [.18, .47, .76]) {
      // Soft light spilling beyond the paper silhouette.
      halo(tree, 0, height * fraction, 0, 5.8 * (1 - fraction), 3.6, 1.1);
    }
  }
  const crownHalo = halo(crown, 0, 0, -.15, 1.5, 1.5, .34);
  halo(crown, 0, 0, .04, .48, .48, .45);
  const pulse = halo(tree, 0, 0, .07, .56, .9, 0);

  const embers = new THREE.Group();
  scene.add(embers);
  for (let index = 0; index < 18; index++) {
    const angle = index * 2.39996;
    const distance = 1.54 + index % 4 * .29;
    const size = .11 + index % 3 * .035;
    halo(embers, Math.cos(angle) * distance, .15 + index % 7 * .26, Math.sin(angle) * distance, size, size, .9);
  }

  const crystal = crystalGeometry(.45, .13);
  const star = new THREE.Mesh(crystal, new THREE.MeshPhysicalMaterial({
    color: 0xffdfad, emissive: 0xa55722, emissiveIntensity: .12,
    transmission: .92, thickness: .55, ior: 1.48,
    envMapIntensity: .9, metalness: 0, roughness: .12,
    clearcoat: 1, iridescence: .12, flatShading: true,
  }));
  const facets = new THREE.LineSegments(new THREE.EdgesGeometry(crystal, 7), new THREE.LineBasicMaterial({
    color: 0xffdbaa, transparent: true, opacity: .5, depthWrite: false,
  }));
  star.add(facets);
  if (decemberRings) {
    star.material.emissive.setHex(0xcceaff);
    star.material.emissiveIntensity = 2.5;
    crownHalo.material.color.setHex(0x80caff);
  }
  crown.add(star);

  scene.add(new THREE.HemisphereLight(0xffead5, 0x20332b, .85));
  const key = new THREE.DirectionalLight(0xffdfbd, 2.1);
  key.position.set(-3, 5, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9ab9d9, .95);
  rim.position.set(3, 4, -4);
  scene.add(rim);
  for (const y of [1, 2.6, 4.1]) {
    const inner = new THREE.PointLight(warm, decemberRings ? 3.4 / (y + .35) : 7, 3, decemberRings ? 1 : 2);
    inner.position.set(0, y, 0);
    (decemberRings ? tree : scene).add(inner);
  }

  // Equatorial J2000 coordinates, in degrees, from d3-celestial.
  const sky = new THREE.Group();
  sky.position.y = 2.8;
  scene.add(sky);
  const skyRadius = 4.25;
  const projected = new THREE.Vector3();
  const figures = new Map();
  const onSphere = (point) => point.clone().multiplyScalar(skyRadius);
  function equatorialPoint(ra, dec) {
    const a = THREE.MathUtils.degToRad(ra);
    const d = THREE.MathUtils.degToRad(dec);
    return new THREE.Vector3(Math.cos(d) * Math.cos(a), Math.sin(d), -Math.cos(d) * Math.sin(a));
  }
  const stars = new Map();
  const farLineColor = new THREE.Color(0x88a6bf);
  const selectedLineColor = new THREE.Color(0xffdca6);
  let activeCode;
  const entries = constellations.map((entry, index) => {
    const [hours, minutes, declination] = entry.anchor;
    // Keep the supplied celestial direction exact, with staggered display radii.
    const center = equatorialPoint(15 * hours + minutes / 4, declination).multiplyScalar(2.85 + index % 4 * .25);
    const lines = [];
    for (const path of entry.lines) {
      const vertices = path.map(([ra, dec]) => {
        const key = ra + "," + dec;
        const vertex = equatorialPoint(ra, dec);
        stars.set(key, vertex);
        return vertex;
      });
      for (let i = 1; i < vertices.length; i++) lines.push(vertices[i - 1], vertices[i]);
    }
    const material = new THREE.LineBasicMaterial({
      color: farLineColor, transparent: true, opacity: .32, depthWrite: false,
    });
    const figure = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(lines.map(onSphere)), material);
    figures.set(entry.code, { material, center, amount: 0 });
    sky.add(figure);
    const button = orbit.querySelector('[data-constellation="' + entry.code + '"]');
    return { center, x: 0, y: 0, depth: 0, visible: false, button, thumbnail: button.querySelector("[data-plate-src]") };
  });
  sky.add(new THREE.Points(
    new THREE.BufferGeometry().setFromPoints(Array.from(stars.values(), onSphere)),
    new THREE.PointsMaterial({ color: 0xf9e7ba, map: glow, size: .105, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
  ));

  let layout;
  function placeCards() {
    if (!layout) return;
    const { width, height: viewHeight, left, top, intro } = layout;
    sky.updateMatrixWorld(true);
    const occupied = [];
    for (const entry of entries) {
      const point = projected.copy(entry.center).applyMatrix4(sky.matrixWorld);
      entry.depth = point.z;
      point.project(camera);
      entry.x = left + (point.x + 1) * width / 2;
      entry.y = top + (1 - point.y) * viewHeight / 2;
    }
    entries.sort((first, second) => second.depth - first.depth);
    const separation = width < 620 ? 74 : 94;
    for (const entry of entries) {
      const { button, depth, x, y } = entry;
      const nearTree = Math.abs(x - left - width / 2) < viewHeight * (depth < 0 ? .13 : .062) &&
        y > top + viewHeight * .18 && y < top + viewHeight * .85;
      const overlapsIntro = x > intro.left - 43 && x < intro.right + 43 &&
        y > intro.top - 53 && y < intro.bottom + 53;
      const overlapsSheets = decemberRings && Math.abs(x - left - width / 2) < viewHeight * .155 + 40 &&
        y > top + viewHeight * .23 && y < top + viewHeight * .83;
      const visible = !overlapsSheets && !nearTree && !overlapsIntro && x > left + 38 && x < left + width - 38 && y > top + 31 &&
        y < top + viewHeight - 18 && !occupied.some(([a, b]) => Math.hypot(a - x, b - y) < separation + (entry.visible ? -5 : 5));
      if (visible) {
        occupied.push([x, y]);
        if (entry.thumbnail && !entry.thumbnail.hasAttribute("src")) {
          entry.thumbnail.src = entry.thumbnail.dataset.plateSrc;
        }
      }
      const wasVisible = entry.visible;
      if (visible !== wasVisible) {
        entry.visible = visible;
        button.toggleAttribute("inert", !visible && button !== document.activeElement);
        button.dataset.visible = String(visible);
      }
      if (!visible && !wasVisible && button !== document.activeElement) continue;
      button.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${(1 + depth * .085).toFixed(3)})`;
      button.style.setProperty("--depth-opacity", String(depth < 0 ? .44 + (depth + 4) * .09 : 1));
      button.style.zIndex = String(5 + Math.round(depth));
    }
  }
  let frame = 0;
  let lastTime;
  let elapsed = 0;
  let rotation = 0;
  let inclination = 0;
  let targetRotation = 0;
  let targetInclination = 0;
  let signalStart = -Infinity;
  let paused = host.dataset.paused === "true" || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const december = decemberRings && attachDecemberRings(tree, decemberRings, { height, radius }, () => {
    if (paused && !lost) render(performance.now());
  });
  function render(time) {
    const delta = lastTime === undefined ? 0 : Math.min(time - lastTime, 50);
    if (!paused) elapsed += delta;
    const blend = paused ? 1 : 1 - Math.exp(-delta / 75);
    rotation = THREE.MathUtils.lerp(rotation, targetRotation, blend);
    inclination = THREE.MathUtils.lerp(inclination, targetInclination, blend);
    lastTime = time;
    sky.rotation.set(inclination, elapsed / 26000 + rotation, 0, "XYZ");
    placeCards();
    for (const [code, figure] of figures) {
      const { material, center } = figure;
      const depth = projected.copy(center).applyQuaternion(sky.quaternion).z;
      const backgroundOpacity = THREE.MathUtils.mapLinear(depth, -4, 4, .16, .38);
      figure.amount = THREE.MathUtils.lerp(figure.amount, Number(code === activeCode), blend);
      material.opacity = THREE.MathUtils.lerp(backgroundOpacity, .92, figure.amount);
      material.color.copy(farLineColor).lerp(selectedLineColor, figure.amount);
    }
    tree.position.y = .05 + Math.sin(elapsed / 2450) * .035;
    tree.rotation.y = .36 + elapsed / 11000 + rotation;
    december?.update(elapsed);
    embers.rotation.y = -elapsed / 17500;
    embers.position.y = Math.sin(elapsed / 2300) * .14;
    crown.position.y = tree.position.y + height + (decemberRings ? .445 : .46);
    star.rotation.y = .24 + Math.sin(elapsed / 3250) * .38;
    star.rotation.z = Math.sin(elapsed / 4200) * .045;
    const signalAge = elapsed - signalStart;
    const climb = THREE.MathUtils.clamp(signalAge / 820, 0, 1);
    pulse.position.y = .15 + climb * (height - .15);
    pulse.material.opacity = Math.sin(Math.PI * climb) * .95;
    const flare = Math.max(0, 1 - Math.abs(signalAge - 930) / 420);
    crownHalo.material.opacity = .34 + flare * .42;
    crownHalo.scale.setScalar(1.5 + flare * .65);
    renderer.render(scene, camera);
    if (!paused) frame = requestAnimationFrame(render);
  }
  function resize() {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height) return;
    const { left, top } = host.getBoundingClientRect();
    const frameBounds = orbit.getBoundingClientRect();
    const intro = orbit.parentElement.querySelector(".botanical-intro").getBoundingClientRect();
    layout = {
      width, height, left: left - frameBounds.left, top: top - frameBounds.top,
      intro: {
        left: intro.left - frameBounds.left, right: intro.right - frameBounds.left,
        top: intro.top - frameBounds.top, bottom: intro.bottom - frameBounds.top,
      },
    };
    camera.aspect = width / height;
    camera.position.z = Math.max(17, 13.6 / camera.aspect);
    camera.lookAt(0, 2.98, 0);
    camera.updateMatrixWorld();
    camera.updateProjectionMatrix();
    const compact = frameBounds.width <= 760;
    const pixelRatio = decemberRings
      ? Math.min(Math.max(devicePixelRatio, 1.5), compact ? 1.8 : 2)
      : Math.min(devicePixelRatio, compact ? 1.15 : 1.6);
    renderer.transmissionResolutionScale = compact ? .45 : .65;
    if (renderer.getPixelRatio() !== pixelRatio) renderer.setPixelRatio(pixelRatio);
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
    pickDecemberSheet(x, y) {
      if (!lost) return december?.pick(x, y, canvas, camera);
    },
    highlightDecemberRing(index) {
      if (!lost) december?.highlight(index);
    },
    setPaused(value) {
      if (!lost) setPaused(value);
    },
    turn(direction, pitch = 0) {
      if (lost) return;
      targetRotation += direction * Math.PI / 9;
      targetInclination = THREE.MathUtils.clamp(targetInclination + pitch * Math.PI / 12, -1.2, 1.2);
      if (paused) render(performance.now());
    },
    highlight(code) {
      if (lost) return;
      activeCode = code;
      if (paused) render(performance.now());
    },
    resetView() {
      if (lost) return;
      const phase = elapsed / 26000;
      targetRotation = Math.round((rotation + phase) / (2 * Math.PI)) * (2 * Math.PI) - phase;
      targetInclination = 0;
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
      const materials = new Set();
      scene.traverse((object) => {
        object.geometry?.dispose();
        for (const material of [object.material].flat()) if (material) materials.add(material);
      });
      for (const material of materials) material.dispose();
      december?.dispose();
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
