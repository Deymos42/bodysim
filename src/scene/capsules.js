/**
 * Cápsulas del maniquí: segmento de `a` a `b` (metros, Y arriba, pies en y = 0) y radio.
 * Son datos puros: el render las dibuja y la física las usará como colisionadores.
 * Proporciones provisionales: ver QUESTIONS.md, pregunta 1.
 */
const CENTER = [
  { name: 'head', a: [0, 1.6, 0], b: [0, 1.65, 0], radius: 0.1 },
  { name: 'neck', a: [0, 1.42, 0], b: [0, 1.52, 0], radius: 0.05 },
  { name: 'chest', a: [-0.08, 1.27, 0], b: [0.08, 1.27, 0], radius: 0.13 },
  { name: 'waist', a: [0, 1.05, 0], b: [0, 1.17, 0], radius: 0.12 },
  { name: 'pelvis', a: [-0.07, 0.95, 0], b: [0.07, 0.95, 0], radius: 0.12 },
];

const LEFT = [
  { name: 'upperArm', a: [0.21, 1.34, 0], b: [0.32, 1.08, 0], radius: 0.048 },
  { name: 'forearm', a: [0.32, 1.08, 0], b: [0.41, 0.85, 0.03], radius: 0.04 },
  { name: 'hand', a: [0.43, 0.8, 0.035], b: [0.455, 0.73, 0.04], radius: 0.035 },
  { name: 'thigh', a: [0.095, 0.9, 0], b: [0.11, 0.5, 0], radius: 0.075 },
  { name: 'shin', a: [0.11, 0.5, 0], b: [0.12, 0.1, -0.01], radius: 0.052 },
  { name: 'foot', a: [0.12, 0.04, -0.03], b: [0.135, 0.04, 0.13], radius: 0.04 },
];

const mirror = ([x, y, z]) => [-x, y, z];

export const CAPSULES = [
  ...CENTER,
  ...LEFT.flatMap(({ name, a, b, radius }) => [
    { name: `${name}L`, a, b, radius },
    { name: `${name}R`, a: mirror(a), b: mirror(b), radius },
  ]),
];
