import * as THREE from "three";

export const decemberAssets = "/botanical-tree/december-2026";

export function attachDecemberRings(tree, rings, invalidate) {
  const ringMeshes = [];
  const sheets = [];
  const textures = new Set();
  // The top edge is the hinge. Bow the free end slightly away from the tree.
  const geometry = new THREE.PlaneGeometry(1, 1, 4, 8).translate(0, -.5, 0);
  const vertices = geometry.attributes.position;
  for (let i = 0; i < vertices.count; i++) {
    const drop = -vertices.getY(i);
    vertices.setZ(i, drop * drop * (.085 + .04 * vertices.getX(i)));
  }
  geometry.computeVertexNormals();

  const count = rings.reduce((total, ring) => total + ring.cards.length, 0);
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

  rings.forEach(({ cards }, index) => {
    const fraction = index / (rings.length - 1);
    const radius = .39 + fraction * 1.24;
    const y = 4.45 - fraction * 4.03;
    const maxWidth = 2 * radius * Math.sin(Math.PI / cards.length) * .86;
    const hoop = new THREE.Mesh(
      new THREE.TorusGeometry(radius, .012, 6, 72),
      new THREE.MeshBasicMaterial({ color: 0xa77d53 }),
    );
    hoop.rotation.x = Math.PI / 2;
    hoop.position.y = y;
    tree.add(hoop);
    ringMeshes.push(hoop);

    cards.forEach((card, slot) => {
      const angle = slot * 2 * Math.PI / cards.length + index * .64;
      const material = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, toneMapped: false });
      const sheet = new THREE.Mesh(geometry, material);
      const phase = angle * 2 + index * .83;
      const drop = .075 + .018 * Math.sin(phase);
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
      sheet.scale.set(.15, .22, .22);
      sheet.userData = { card, index, phase };
      sheets.push(sheet);
      tree.add(sheet);
      const texture = loader.load(decemberAssets + "/" + card.id + ".webp", (image) => {
        if (disposed) return;
        const ratio = image.image.width / image.image.height;
        const height = Math.min(.31, maxWidth / ratio);
        sheet.scale.set(height * ratio, height, height);
        material.map = image;
        material.needsUpdate = true;
        invalidate();
      });
      texture.colorSpace = THREE.SRGBColorSpace;
      textures.add(texture);
    });
  });

  return {
    update(elapsed) {
      const seconds = elapsed / 1000;
      for (const sheet of sheets) {
        const { phase } = sheet.userData;
        const breeze = Math.sin(seconds * 1.7 + phase) + .35 * Math.sin(seconds * 3.2 - phase);
        sheet.rotation.x = -.14 - .12 * breeze;
        sheet.rotation.z = .045 * Math.sin(seconds * 1.35 + phase);
      }
    },
    pick(clientX, clientY, canvas, camera) {
      const bounds = canvas.getBoundingClientRect();
      point.set(2 * (clientX - bounds.left) / bounds.width - 1, 1 - 2 * (clientY - bounds.top) / bounds.height);
      ray.setFromCamera(point, camera);
      return ray.intersectObjects(sheets, false)[0]?.object.userData;
    },
    highlight(index) {
      ringMeshes.forEach((hoop, slot) => hoop.material.color.setHex(slot === index ? 0xffdc99 : 0xa77d53));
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
