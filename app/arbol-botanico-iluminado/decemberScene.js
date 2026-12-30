import * as THREE from "three";

export const decemberAssets = "/botanical-tree/december-2026";

export function attachDecemberRings(tree, rings, { height, radius: baseRadius }, invalidate) {
  const ringMeshes = [];
  const sheets = [];
  const textures = new Set();
  // Keep the placement index for the age picker. Physical rows grow with the cone.
  const cardsByAge = rings.flatMap(({ cards }, index) => cards.map(card => ({ card, index })));
  const count = cardsByAge.length;
  const rows = 11;
  const pitch = height / (rows + .72);
  const slope = baseRadius / height;
  let cursor = 0;
  const cords = new THREE.InstancedMesh(
    new THREE.CylinderGeometry(.006, .006, 1, 5),
    new THREE.MeshBasicMaterial({ color: 0xf5d69d }), count,
  );
  const pegs = new THREE.InstancedMesh(
    new THREE.BoxGeometry(.032, .067, .036),
    new THREE.MeshStandardMaterial({ color: 0xcf9253, roughness: .72 }), count,
  );
  const anchor = new THREE.Object3D();
  tree.add(cords, pegs);
  const loader = new THREE.TextureLoader();
  const point = new THREE.Vector2();
  const ray = new THREE.Raycaster();
  let disposed = false;

  for (let row = 0; row < rows; row++) {
    const y = (rows - row) * pitch;
    const radius = baseRadius * (1 - y / height) + .028;
    // Integrate the linearly increasing circumference to allocate every sheet.
    const end = Math.round(count * (row + 1) * (row + 3) / (rows * (rows + 2)));
    const cards = cardsByAge.slice(cursor, end);
    cursor = end;
    const arc = 2 * Math.PI / cards.length;
    const geometry = new THREE.PlaneGeometry(1, 1, 10, 6);
    const vertices = geometry.attributes.position;
    const colors = [];
    for (let i = 0; i < vertices.count; i++) {
      const u = vertices.getX(i);
      const v = .5 - vertices.getY(i);
      const drop = v * pitch * .91;
      const r = radius + .018 + drop * slope + .012 * v * v;
      const theta = u * arc * (.978 - .085 * v);
      vertices.setXYZ(i, r * Math.sin(theta), -drop, r * Math.cos(theta) - radius);
      // Warm transmitted light falls off towards the edges of the paper.
      const glow = (1 - 4 * u * u) * Math.sin(Math.PI * v);
      colors.push(.83 + .35 * glow, .71 + .31 * glow, .53 + .28 * glow);
    }
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    geometry.computeVertexNormals();
    // The printed face transmits light incident on the inside of the cone.
    // Keep outward winding and UVs for picking and reading the drawings.
    const normals = geometry.attributes.normal;
    for (let i = 0; i < normals.count; i++) {
      normals.setXYZ(i, -normals.getX(i), -normals.getY(i), -normals.getZ(i));
    }
    const hoop = new THREE.Mesh(
      new THREE.TorusGeometry(radius, .012, 6, 72),
      new THREE.MeshBasicMaterial({ color: 0xa77d53 }),
    );
    hoop.rotation.x = Math.PI / 2;
    hoop.position.y = y;
    tree.add(hoop);
    ringMeshes.push({ hoop, groups: new Set(cards.map(item => item.index)) });

    cards.forEach(({ card, index }, slot) => {
      const angle = slot * arc + row * .64;
      const material = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
      const sheet = new THREE.Mesh(geometry, material);
      const phase = angle * 2 + index * .83;
      const drop = .022;
      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius;
      anchor.position.set(x, y - drop / 2, z);
      anchor.rotation.y = angle;
      anchor.scale.set(1, drop, 1);
      anchor.updateMatrix();
      cords.setMatrixAt(sheets.length, anchor.matrix);
      anchor.position.y = y - drop;
      anchor.scale.setScalar(1);
      anchor.updateMatrix();
      pegs.setMatrixAt(sheets.length, anchor.matrix);

      sheet.position.copy(anchor.position);
      sheet.rotation.order = "YXZ";
      sheet.rotation.y = angle;

      sheet.userData = { card, index, phase };
      sheets.push(sheet);
      tree.add(sheet);
      const texture = loader.load(decemberAssets + "/" + card.id + ".webp", (image) => {
        if (disposed) return;
        material.map = image;
        material.needsUpdate = true;
        invalidate();
      });
      texture.anisotropy = 4;
      texture.colorSpace = THREE.SRGBColorSpace;
      textures.add(texture);
    });
  }

  return {
    update(elapsed) {
      const seconds = elapsed / 1000;
      for (const sheet of sheets) {
        const { phase } = sheet.userData;
        const breeze = Math.sin(seconds * 1.7 + phase) + .35 * Math.sin(seconds * 3.2 - phase);
        sheet.rotation.x = -.012 - .008 * breeze;
        sheet.rotation.z = .006 * Math.sin(seconds * 1.35 + phase);
      }
    },
    pick(clientX, clientY, canvas, camera) {
      const bounds = canvas.getBoundingClientRect();
      point.set(2 * (clientX - bounds.left) / bounds.width - 1, 1 - 2 * (clientY - bounds.top) / bounds.height);
      ray.setFromCamera(point, camera);
      return ray.intersectObjects(sheets, false)[0]?.object.userData;
    },
    highlight(index) {
      ringMeshes.forEach(({ hoop, groups }) => hoop.material.color.setHex(groups.has(index) ? 0xffdc99 : 0xa77d53));
      invalidate();
    },
    dispose() {
      disposed = true;
      cords.dispose();
      pegs.dispose();
      for (const texture of textures) texture.dispose();
    },
  };
}
