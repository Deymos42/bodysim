import { CapsuleGeometry, Group, Mesh, MeshStandardMaterial, Vector3 } from 'three/webgpu';
import { CAPSULES } from './capsules.js';

const UP = new Vector3(0, 1, 0);

/** Construye el maniquí con una malla por cápsula. */
export function createMannequin() {
  const group = new Group();
  group.name = 'mannequin';
  // Material provisional: ver QUESTIONS.md, pregunta 2.
  const material = new MeshStandardMaterial({ color: 0xb4b8bd, roughness: 0.9 });

  for (const { name, a, b, radius } of CAPSULES) {
    const from = new Vector3(...a);
    const to = new Vector3(...b);
    const axis = to.clone().sub(from);
    const length = axis.length();

    const mesh = new Mesh(new CapsuleGeometry(radius, length, 8, 20), material);
    mesh.name = name;
    mesh.position.copy(from).add(to).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(UP, axis.divideScalar(length));
    group.add(mesh);
  }
  return group;
}
