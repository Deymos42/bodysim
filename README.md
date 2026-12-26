# bodysim

Simulador de física en tiempo real (tela, carne y cuerdas) en el navegador, con
three.js, XPBD propio y WebGPU. Solo para PC de escritorio (Chrome con WebGPU).

- Demo: https://deymos42.github.io/bodysim/
- Repo: https://github.com/Deymos42/bodysim

## Uso

Requiere Node 22.12 o superior.

```sh
npm install
npm run dev      # servidor de desarrollo
npm run build    # genera dist/
npm run preview  # sirve dist/ en local
```

Arrastra para orbitar y usa la rueda para acercar.

## Estado

M0: escena, cámara, maniquí de cápsulas y HUD. Todavía no hay física.
Diseño en [docs/GDD.md](docs/GDD.md). Ver [TASKS.md](TASKS.md), [DECISIONS.md](DECISIONS.md) y [QUESTIONS.md](QUESTIONS.md).
