import {
  BoxGeometry,
  Color,
  DirectionalLight,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  WebGPURenderer,
} from 'three/webgpu';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { createMannequin } from './mannequin.js';

const CUBE_SIZE = 0.5;
const MAX_PIXEL_RATIO = 2;

/**
 * Crea renderer, escena y cámara en órbita sobre el canvas dado.
 * @param {HTMLCanvasElement} canvas
 * @param {'webgpu' | 'cpu'} backend
 */
export async function createView(canvas, backend) {
  const renderer = new WebGPURenderer({
    canvas,
    antialias: true,
    forceWebGL: backend === 'cpu',
  });
  await renderer.init();

  const scene = createScene();
  const camera = new PerspectiveCamera(40, 1, 0.05, 50);
  camera.position.set(1.6, 1.5, 3.4);

  const controls = new OrbitControls(camera, canvas);
  controls.target.set(0, 0.9, 0);
  controls.enableDamping = true;
  controls.minDistance = 0.6;
  controls.maxDistance = 10;
  controls.autoRotate = true;
  controls.addEventListener('start', () => (controls.autoRotate = false), { once: true });

  function resize() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, MAX_PIXEL_RATIO));
    renderer.setSize(innerWidth, innerHeight, false);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  }
  addEventListener('resize', resize);
  resize();

  return {
    renderer,
    usesWebGPU: renderer.backend.isWebGPUBackend === true,
    render(dt) {
      controls.update(dt);
      renderer.render(scene, camera);
    },
  };
}

function createScene() {
  const scene = new Scene();
  // Fondo y luces provisionales: ver QUESTIONS.md, pregunta 3.
  scene.background = new Color(0x1b1d20);
  scene.add(new HemisphereLight(0xffffff, 0x50545a, 1.5));
  const sun = new DirectionalLight(0xffffff, 2);
  sun.position.set(2, 4, 3);
  scene.add(sun);

  const cube = new Mesh(
    new BoxGeometry(CUBE_SIZE, CUBE_SIZE, CUBE_SIZE),
    new MeshStandardMaterial({ color: 0x6d7f94, roughness: 0.9 }),
  );
  cube.name = 'referenceCube';
  cube.position.set(0.95, CUBE_SIZE / 2, 0);
  scene.add(cube, createMannequin());
  return scene;
}
