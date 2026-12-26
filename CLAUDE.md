# bodysim

Simulador de física en tiempo real (tela, carne y cuerdas) en el navegador.

**Alcance: solo PC de escritorio (Chrome con WebGPU).** Móvil y fallback CPU quedan fuera
salvo que el usuario lo pida. El diseño del juego está en `docs/GDD.md`.

## Stack (fijado)

- vite + three, con versiones exactas en `package.json`. JavaScript con módulos ES.
- Solver XPBD propio. Nada de motores de física externos.
- Cómputo en WebGPU, que es un requisito: si no lo hay, la app avisa y no arranca.
- Render con `WebGPURenderer` de `three/webgpu`.

## Arquitectura de carpetas

```
index.html             canvas a pantalla completa y HUD
src/main.js            arranque y bucle; solo une módulos, sin lógica propia
src/scene/             escena, cámara, luces, maniquí (todo lo que usa three)
src/physics/           simulación; no importa nada de src/scene ni de src/ui
src/physics/webgpu/    solver XPBD en WGSL (futuro)
src/ui/                HUD y controles
.github/workflows/     despliegue a GitHub Pages
```

`src/scene/capsules.js` contiene las cápsulas del maniquí como datos puros: el render
las dibuja y la física las usará como colisionadores.

## Comandos

- `npm run dev`: desarrollo
- `npm run build`: genera `dist/`; debe pasar antes de cada push
- `npm run preview`: sirve `dist/`

Un push a `main` despliega en https://deymos42.github.io/bodysim/

## Presupuesto de rendimiento

- Objetivo: 60 fps estables en Ryzen 7 5800X3D con GPU dedicada, ventana 1440p.
- Tope: 6000 partículas con 8 subpasos; si no hay WebGPU, la app avisa y no arranca.
- El HUD muestra backend, partículas, subpasos y ms/frame. Sin eso no se acepta una
  tarea de física.
- Menos de 8 ms de CPU por frame.

Si un cambio rompe el presupuesto, no se da por terminado.

## Convenciones

- Unidades SI: metros, kilogramos, segundos. Eje Y hacia arriba, suelo en y = 0.
- Código e identificadores en inglés; documentos, comentarios y textos de la interfaz
  en español.
- Sin reservas de memoria dentro del bucle por frame: reutiliza vectores y buffers.
- Datos de simulación en `Float32Array` / `Uint32Array`, no en arrays de objetos.
- Commits pequeños, con mensaje en imperativo.
- Las tareas se siguen en `TASKS.md`. Una tarea pasa a DONE solo si se ha medido su
  criterio de aceptación; si no se puede medir, BLOCKED con el motivo en la nota.
- Las ambigüedades técnicas se resuelven con lo más simple y se anotan en `DECISIONS.md`.

## Prohibiciones

- Sin dependencias nuevas sin pedirlo antes.
- Ningún secreto commiteado. Los secretos van en `.env`; `.env.example` solo lleva nombres.
- Ningún fichero de 2000 líneas. Divide mucho antes de llegar.

## Licencias

- Los repos sin fichero LICENSE no se copian, ni enteros ni por trozos.
- Las tres piezas a injertar son `constraints.ts` de jspdown/cloth (MIT),
  `ClothBuilder.ts` de webcloth2 (MIT) y `cut.ts` de three-drape (Apache-2.0).
- Su aviso está en `refs/COPYING.md`, el único fichero de `refs/` que se sube. Cada pieza
  injertada lleva además una cabecera con origen, licencia y cambios hechos.

## Relevo

Ante cualquier duda de aspecto visual (proporciones, material, ropa, iluminación),
**NO improvises**:

1. Escribe la pregunta numerada en `QUESTIONS.md` con la etiqueta `PENDIENTE`.
2. Sigue con otra cosa.
3. El usuario pegará la respuesta como `ANSWER:` bajo la pregunta.
4. Impleméntala y cambia la etiqueta a `RESUELTA`.

Nunca borres el historial de `QUESTIONS.md`: las preguntas y respuestas anteriores se
conservan siempre.
