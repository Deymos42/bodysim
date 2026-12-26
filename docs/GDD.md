# GDD de bodysim

Versión 0.1, 2026-12-26. Juego para adultos, solo para PC de escritorio (Chrome con WebGPU).
Tocas a un personaje con el ratón y su cuerpo, su ropa y las cuerdas responden con física real.

- Contenido: `data/adult/hotspots.json` es la fuente de verdad (14 zonas, 32 reacciones). Este
  documento se adapta a él, nunca al revés.
- Referencia: Touch The Girl! Datos y fuentes en [research/TTG_NOTES.md](../research/TTG_NOTES.md).
- Lo marcado como **propuesta** es decisión mía y se puede cambiar.

## a) Qué copiamos y qué cambiamos

Se copian ideas de juego. No se copian personajes, dibujos, voces, textos ni nombre.

| Tema | Touch The Girl! | bodysim | |
|---|---|---|---|
| Zonas y gestos | Cada zona admite unos gestos | Igual, según `gestos` de cada zona | copia |
| Icono-guía | Al pasar el cursor, iconos de lo posible; lo imposible, translúcido | Igual. Si falta un requisito, dice cuál | copia y mejora |
| Modos de toque | Normal, mantener, automático (con velocidad y patrones) y doble (dos manos coordinadas) | Los cuatro. El patrón mueve una mano física, no una animación | copia y cambia |
| Estilo de mano | Mano, lengua y labios; dibujada o realista | Herramientas `mano`, `boca` y `objeto`; la mano choca y empuja | copia y cambia |
| Ropa por capas | Trajes con piezas que se quitan | Capas ordenadas; la tela se suelta, cae o se rompe por fuerza | cambia |
| Armario | Guarda lo quitado y permite volver a ponerlo | Igual | copia |
| Ajustes de aspecto | Pelo, cara, piel, cuerpo, colores | Datos en `girls/<id>.json`, siempre con aspecto adulto | copia y limita |
| Voz | Actriz, labios sincronizados, subtítulos | Primero subtítulos (`linea`); voz grabada después | copia por fases |
| Reacciones | Cambian según el ánimo | `cara` + `cuerpo` + `linea` + `marca`, y encima el movimiento físico | cambia |
| Ánimo "Reject" | Uno de sus tres ánimos | No se incluye: las reacciones escritas son de deseo o juego | fuera |

**Lo que el original no tiene**

| Novedad | Estado en el original |
|---|---|
| Multitáctil | No: el manual dice que no está soportado |
| Físicas reales | No las menciona; es una obra 2D en Flash |
| Modo ataduras | Solo decorativas, elegidas junto al fondo. Las nuestras sujetan, rozan y desbloquean zonas |
| Marcas | Solo una hinchazón ajustable por azotes. Las nuestras son `enrojecida`, `mano` y `dientes`, y se desvanecen |

**Multitáctil en PC.** Con pantalla táctil, cada dedo es un puntero. Con ratón hay uno solo, así que la
segunda mano sale de `mantener` (dejas una mano fija y sigues con la otra) o de `doble`. Máximo: 2 manos.

## b) Esquema JSON del director

El **director** es el módulo que lee los datos, decide qué se puede hacer y elige la reacción. No calcula física:
le pide fuerzas al solver y recibe de él contactos, tensiones y roturas.

```
data/adult/hotspots.json     zonas, gestos y reacciones (existe, no se toca)
data/adult/modes.json        modos de toque, banderas y medidores
data/adult/restraints.json   ataduras y accesorios
data/adult/girls/<id>.json   personaje: cuerpo, aspecto y posición de las zonas
data/adult/outfits/<id>.json conjunto de ropa por capas
```

Unidades SI: metros, segundos, newtons. Los identificadores de zona se usan tal cual, también con `ñ`
(`muñeca_der`), siempre en UTF-8.

### hotspots.json (esquema real)

| Campo | Tipo | Significado |
|---|---|---|
| `id`, `nombre` | texto | Identificador y nombre visible |
| `malla` | texto | Parte del cuerpo: `breast_R`, `breast_L`, `glute_R`, `glute_L`, `neck`, `torso`, `thigh_R`, `pelvis`, `hand_R`, `hand_L` |
| `gestos` | lista | Gestos permitidos |
| `requisitos` | lista | Banderas que deben cumplirse todas: `top_fuera`, `bragas_fuera`, `nudo_hecho`, `pinza_roja` |
| `cooldown` | segundos | Espera hasta la siguiente reacción de la zona |
| `reacciones[]` | lista | `gesto`, `linea`, `cara`, `cuerpo`, `vibracion` y, opcional, `marca` |

Reglas del director:

1. **Gesto permitido sin reacción escrita:** hay respuesta física y suma medidor, sin línea. Ocurre en 28 de las 60 parejas zona-gesto.
2. **Varias zonas en el mismo punto:** gana la que cumple más requisitos; si empatan, la de menor radio.
3. **`vibracion` va de 0 a 120 sin unidad.** Propuesta: intensidad, donde 100 es el máximo normal y 120 un golpe extra. En PC se traduce a sacudida de cámara, temblor del cuerpo y, si hay mando, vibración.
4. **`cuerpo` es una orden para la física**, no un vídeo: `onda` o `rebote` son impulsos; `arqueo` o `cadera`, cambios de pose objetivo.

### girls/&lt;id&gt;.json

```json
{
  "id": "ejemplo",
  "nombre": "Ejemplo",
  "edad": 28,
  "cuerpo": { "altura": 1.70, "modelo": "maniqui" },
  "aspecto": { "piel": "#c99a7c", "pelo": "#2b1d16", "ojos": "#4a6b4f" },
  "mallas": {
    "breast_R": { "tipo": "blando", "rigidez": 0.35, "amortiguacion": 0.2 },
    "neck": { "tipo": "rigido" }
  },
  "zonas": {
    "teta_der": { "centro": [0.0, 0.0, 0.0], "radio": 0.08 },
    "cuello": { "centro": [0.0, 0.0, 0.0], "radio": 0.05 }
  },
  "voz": { "paquete": null, "subtitulos": true },
  "conjunto": "calle"
}
```

- `edad` es obligatoria. **El cargador rechaza cualquier valor menor de 18 o ausente**, y el aspecto debe ser adulto.
- `zonas` da la posición de cada hotspot en coordenadas locales de su `malla`. Va aquí porque depende del cuerpo. Los ceros son de ejemplo.

### outfits/&lt;id&gt;.json

Cada capa sigue el orden **prenda → zona → condición para soltarse → animación de caída**. `orden` 1 es la más pegada a la piel.

```json
{
  "id": "calle",
  "nombre": "Conjunto de calle",
  "capas": [
    {
      "orden": 2,
      "prenda": "camiseta",
      "zona": { "cubre": ["breast_R", "breast_L", "torso"], "agarre": ["bajo", "hombro_R", "hombro_L"] },
      "soltar": {
        "gesto": "tirar",
        "direccion": [0, 1, 0],
        "fuerza": 15,
        "distancia": 0.30,
        "requiere_quitadas": []
      },
      "caida": { "modo": "fisica", "clip": null, "destino": "armario", "espera": 3 },
      "costuras": [{ "id": "lateral_R", "umbral": 60 }],
      "tejido": { "particulas": 1500, "densidad": 0.15, "friccion": 0.4 }
    }
  ]
}
```

- `soltar.fuerza` y `costuras[].umbral` están en newtons y los mide el solver. Romper una costura también suelta la prenda.
- `caida.modo`: `fisica` (cae sola) o `clip` (animación guiada). Propuesta: `fisica` siempre, y `clip` solo si una prenda se atasca.
- Tras `espera` segundos en el suelo, la prenda pasa al armario y libera sus partículas.

### modes.json

```json
{
  "modos": {
    "normal": { "manos": 1 },
    "mantener": { "manos": 1, "fija": true },
    "automatico": { "manos": 1, "patrones": ["rotar", "invertir", "vaiven", "arriba_abajo", "aleatorio"], "velocidad": [0.2, 3.0] },
    "doble": { "manos": 2, "patrones": ["espejo", "copia", "opuesto", "aleatorio"], "pares": [["teta_der", "teta_izq"], ["pezon_der", "pezon_izq"], ["nalga_der", "nalga_izq"], ["muñeca_der", "muñeca_izq"]] }
  },
  "banderas": {
    "top_fuera": { "sin_cubrir": ["breast_R", "breast_L"] },
    "bragas_fuera": { "sin_cubrir": ["pelvis"] },
    "nudo_hecho": { "atadura": "cuerda_munecas" },
    "pinza_roja": { "atadura": "pinza_roja" }
  },
  "medidores": {
    "por_defecto": { "ganancia": 0.08, "repetir": 0.5, "bajada": 0.02 },
    "zonas": {
      "cuello": {
        "umbrales": [
          { "valor": 0.5, "reaccion": { "zona": "cuello", "gesto": "morder" } },
          { "valor": 1.0, "desbloquea": { "atadura": "collar" } }
        ]
      }
    }
  }
}
```

- **Las banderas se calculan, no se guardan.** `top_fuera` es cierta cuando ninguna prenda puesta cubre el pecho. Así ropa y zonas no se contradicen.
- Los umbrales solo apuntan a reacciones que ya existen en `hotspots.json`. No añaden texto.

### restraints.json

```json
[
  {
    "id": "cuerda_munecas",
    "nombre": "Cuerda de muñecas",
    "tipo": "cuerda",
    "se_pone_con": [
      { "zona": "muñeca_der", "gesto": "atar" },
      { "zona": "muñeca_izq", "gesto": "atar" }
    ],
    "une": ["hand_R", "hand_L"],
    "fisica": { "largo": 1.5, "radio": 0.004, "particulas": 150, "friccion": 0.6 },
    "se_suelta_con": ["tirar_cabo", "soltar_todo"]
  },
  {
    "id": "pinza_roja",
    "nombre": "Pinza roja",
    "tipo": "accesorio",
    "se_pone_con": [{ "objeto": "pinza_roja" }],
    "une": ["pelvis"],
    "fisica": null,
    "se_suelta_con": ["quitar", "soltar_todo"]
  }
]
```

Propuesta: `soltar_todo` (tecla `Esc`) quita todas las ataduras al instante, desde cualquier estado.

## c) Máquina de estados

Hay una máquina por mano, así que dos manos pueden interactuar a la vez. El cooldown y el medidor son de la zona y los comparten ambas.

```mermaid
stateDiagram-v2
    [*] --> IDLE
    IDLE --> HOVER: la mano entra en una zona
    HOVER --> IDLE: sale de la zona
    HOVER --> INTERACTUANDO: gesto permitido y requisitos cumplidos
    INTERACTUANDO --> REACCION: gesto reconocido o umbral, sin cooldown
    INTERACTUANDO --> IDLE: suelta sin reacción
    REACCION --> INTERACTUANDO: la mano sigue tocando
    REACCION --> IDLE: termina y no hay contacto
```

| Estado | Qué ocurre | Qué ve el jugador |
|---|---|---|
| IDLE | El cuerpo respira y los medidores bajan poco a poco | Mano en reposo |
| HOVER | El director busca zona, requisitos y gestos | Icono del gesto válido; translúcido si no se puede, con el motivo |
| INTERACTUANDO | La mano aplica fuerza real; se reconoce el gesto y sube el medidor | Cuerpo y ropa responden al momento, haya o no reacción |
| REACCIÓN | Se aplican `cara`, `cuerpo`, `linea`, `vibracion` y `marca`; empieza el cooldown | Línea, gesto de la cara y marca |

Detalles:

- **La física nunca espera.** El cooldown solo frena líneas y caras, no el contacto.
- **Una sola línea a la vez.** Si llega otra reacción, se aplica todo menos la línea. Las de umbral sí interrumpen.
- **Modos.** `mantener` y `automatico` se quedan en INTERACTUANDO hasta el siguiente clic. `doble` mueve dos máquinas a la vez.

### Medidor por zona

Va de 0 a 1. Cada gesto reconocido suma `ganancia`. Repetir el mismo gesto suma la mitad (`repetir`), para premiar la
variedad. Sin contacto baja `bajada` por segundo. Cada umbral salta una vez y se rearma cuando el medidor baja 0,2 por debajo.
Un umbral puede lanzar una reacción existente o desbloquear una atadura, una prenda o un patrón. Lo desbloqueado se guarda.

### Gestos y entradas (propuesta)

La herramienta activa resuelve los casos en que dos gestos usan la misma entrada.

| Herramienta | Gestos | Entrada |
|---|---|---|
| Mano | `acariciar` / `frotar` | arrastrar despacio / en vaivén rápido |
| Mano | `agarrar`, `sujetar` / `apretar` | mantener / mantener y rueda |
| Mano | `masajear`, `circular` | arrastrar en círculos |
| Mano | `bofetada` | arrastrar rápido desde fuera |
| Mano | `pinzar` / `girar` | clic derecho / clic derecho y rueda |
| Mano | `tirar` | mantener y alejar |
| Mano | `meterse_dedo` | mantener y arrastrar hacia dentro |
| Boca | `besar` / `morder` / `chupar` | clic / doble clic / mantener |
| Boca | `lamer` / `soplar` | arrastrar / mantener sin contacto |
| Objeto | `atar`, `collar`, `vibrar` | arrastrar el objeto a la zona |

Si una zona admite dos gestos con la misma entrada, manda el primero de su lista `gestos`.

## d) Backlog

Física: **B** = tejido blando, **R** = cuerpo rígido, **C** = cuerda. "Escritas" son las reacciones que ya existen frente a los gestos permitidos.

### Las 14 zonas

| # | Zona | Malla | Física | Requisitos | Escritas | Depende de |
|---|---|---|---|---|---|---|
| 1 | `teta_der` | breast_R | B | – | 4 de 6 | tejido blando, marcas |
| 2 | `teta_izq` | breast_L | B | – | 3 de 6 | tejido blando, marcas |
| 3 | `pezon_der` | breast_R | B | `top_fuera` | 3 de 5 | zona 1, ropa |
| 4 | `pezon_izq` | breast_L | B | `top_fuera` | 2 de 5 | zona 2, ropa |
| 5 | `cuello` | neck | R | – | 3 de 4 | collar |
| 6 | `nalga_der` | glute_R | B | – | 2 de 4 | tejido blando, marcas |
| 7 | `nalga_izq` | glute_L | B | – | 2 de 4 | tejido blando, marcas |
| 8 | `estomago` | torso | B leve | – | 2 de 4 | tejido blando |
| 9 | `muslo_der` | thigh_R | B leve | – | 2 de 5 | tejido blando |
| 10 | `clitoris` | pelvis | R | `bragas_fuera` | 4 de 4 | ropa |
| 11 | `vulva` | pelvis | R | `bragas_fuera` | 1 de 4 | ropa |
| 12 | `muñeca_der` | hand_R | R + C | – | 1 de 3 | cuerdas |
| 13 | `muñeca_izq` | hand_L | R + C | – | 1 de 3 | cuerdas |
| 14 | `zona_clitoris_bdsm` | pelvis | R | `nudo_hecho`, `pinza_roja` | 2 de 3 | zonas 12 y 13, accesorios |

No hay zona para el muslo izquierdo. No se añade porque el fichero manda; si es un olvido, basta con crearla.

Orden propuesto: primero 5 y 8 (prueban el director sin tejido complejo), luego 1, 2, 6 y 7, después ropa y cuerdas.

### Las 5 prendas (propuesta, ver QUESTIONS.md, pregunta 5)

| # | Prenda | Orden | Cubre | Se suelta con | Partículas | Prueba técnica |
|---|---|---|---|---|---|---|
| 1 | Falda | 2 | pelvis, glute_R, glute_L | tirar hacia abajo | 1400 | caída libre y fricción en cadera |
| 2 | Camiseta | 2 | breast_R, breast_L, torso | tirar hacia arriba | 1500 | mangas, autocontacto, costuras |
| 3 | Sujetador | 1 | breast_R, breast_L | abrir el cierre | 450 | tela tensa sobre tejido blando |
| 4 | Bragas | 1 | pelvis | tirar hacia abajo, sin falda | 350 | elástico y roce |
| 5 | Medias | 1 | thigh_R | tirar o romper | 900 | rotura por umbral |

**Presupuesto de partículas:** 4600 de ropa + 1000 de tejido blando + 400 de cuerdas = 6000, justo el tope. Es un reparto
inicial sin medir. Se empieza por la falda, que es la tela más simple.

## Arte y reparto

- Hasta que haya modelo se usa el maniquí neutro de cápsulas.
- El código (solver, director, ropa, cuerdas, manos, interfaz) lo escribe Claude.
- **Claude no crea arte sexual explícito:** ni modelos o texturas de desnudo, ni animaciones o imágenes sexuales. Ese arte lo aporta el autor.
- Cualquier modelo aportado debe tener licencia que permita este uso y representar a una persona adulta que no sea real.

## Antes de publicar

- El repositorio y la web de GitHub Pages son públicos. La [política de GitHub](https://docs.github.com/en/site-policy/acceptable-use-policies/github-sexually-obscene-content)
  no permite contenido pornográfico e incluye el texto explícito. `data/adult/` ya está subido: conviene decidir pronto otro alojamiento.
- Hace falta una pantalla de confirmación de mayoría de edad antes de cargar `data/adult/`.
