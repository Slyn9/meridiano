# Tokens

Los tokens son variables CSS `--dn-*` definidas en `resources/css/tokens.css`: claro en `:root`, oscuro en `.dark` (la clase va en `<html>`). Las clases `.dn-theme-light` y `.dn-theme-dark` fuerzan un tema dentro de una zona, sin importar el de la página (por ejemplo, una vista previa). Una app nunca escribe un color, radio o medida literal: usa el token, directo o a través de un puente.

El prefijo es `dn-` (DN Systems) y no el nombre del sistema, para que un cambio de nombre no toque el código.

## Superficies

| Token | Uso |
| --- | --- |
| `--dn-canvas` | Fondo de la aplicación, detrás de todo |
| `--dn-surface` | Tarjetas, popovers, diálogos y menú lateral: un nivel encima del fondo |
| `--dn-surface-border` | Borde de una tarjeta: transparente en claro (la separa su sombra), visible en oscuro |
| `--dn-shell` | Barra superior de la aplicación |
| `--dn-neutral-subtle` | Relleno neutro: encabezado de tabla, botón secundario, chip |
| `--dn-divider` | Separadores y bordes decorativos (sin requisito de contraste) |
| `--dn-control-border` | Borde de un campo de formulario (≥ 3:1 contra la superficie) |

## Texto

| Token | Uso |
| --- | --- |
| `--dn-text` | Texto principal |
| `--dn-text-muted` | Texto secundario, ayudas, encabezados de tabla |

## Acento

El sistema tiene un solo acento. Se separa en dos usos porque un mismo azul no puede servir a la vez de texto sobre un fondo oscuro y de relleno con texto blanco:

| Token | Uso |
| --- | --- |
| `--dn-primary` | Azul **de texto**: enlaces, pestaña activa, ícono activo |
| `--dn-primary-fill` / `--dn-on-primary-fill` | Relleno del botón primario y su texto |
| `--dn-primary-fill-hover` | Relleno del botón primario en hover |
| `--dn-primary-subtle` | Fondo del ítem activo del menú, fila seleccionada, hover |
| `--dn-primary-strong` | Texto sobre `--dn-primary-subtle` |
| `--dn-focus` | Anillo de foco (≥ 3:1) |

## Estados

Cuatro familias (`success`, `warning`, `danger`, `info`), cada una con cuatro tokens:

| Token | Uso |
| --- | --- |
| `--dn-<estado>` | Relleno sólido (botón destructivo, insignia de estado final) |
| `--dn-on-<estado>` | Texto sobre el relleno sólido |
| `--dn-<estado>-subtle` | Fondo tenue (insignia, alerta) |
| `--dn-<estado>-text` | Texto de color sobre el fondo tenue o sobre la superficie |
| `--dn-<estado>-border` / `--dn-primary-border` | Borde tenue de un bloque de estado o de acento (alerta, aviso, ícono en cuadro, chip). Derivado del color; nunca para texto |

Un color de estado usado **como texto** siempre es su variante `-text`: el relleno de advertencia (`--dn-warning`, amarillo) no llega a 2:1 sobre blanco.

## Categoría adicional

| Token | Uso |
| --- | --- |
| `--dn-violet` / `--dn-violet-subtle` / `--dn-violet-text` | Solo para una etiqueta que el usuario elige (el color de una categoría de servicio en un calendario): punto, fondo tenue y texto. Nunca para un estado ni como segundo acento |

## Gráficos

`--dn-chart-1` a `--dn-chart-5`: paleta categórica, validada contra la superficie de cada tema.

## Forma, shell y tipografía

| Token | Uso |
| --- | --- |
| `--dn-radius-control` | Botones, campos, selects, popovers |
| `--dn-radius-card` | Tarjetas |
| `--dn-radius-dialog` | Diálogos y paneles laterales |
| `--dn-shadow-card` | Sombra de una tarjeta: mínima en claro, ninguna en oscuro |
| `--dn-shadow-popover` | Sombra de lo que flota sobre la página: menú desplegable, popover |
| `--dn-shadow-dialog` | Sombra de un diálogo o una hoja inferior |
| `--dn-overlay` | Fondo oscurecido detrás de un panel deslizable o un diálogo |
| `--dn-scrim` / `--dn-on-scrim` | Velo oscuro sobre una foto (pie de foto, botón sobre una miniatura) y su texto: oscuro en los dos temas, ≥ 4,5:1 aun sobre una foto blanca |
| `--dn-scrim-strong` | Fondo de un editor de imagen a pantalla completa (recorte), oscuro en los dos temas |
| `--dn-shell-height` | Alto de la barra superior |
| `--dn-sidebar-width` / `--dn-sidebar-width-icon` | Ancho del menú lateral, expandido y plegado a íconos |
| `--dn-tab-indicator` | Grosor de la barra bajo la pestaña activa |
| `--dn-font-sans` / `--dn-font-mono` | Familias tipográficas (cada app carga sus fuentes) |

## Densidad (0.8)

Medidas de los controles según el dispositivo. La compacta es la de siempre; una zona táctil o de cocina se marca con una clase en su contenedor (como `.dn-theme-dark`), y todo lo que lee estos tokens dentro de ella crece. La densidad va aparte de los temas, así que un `.dn-theme-*` dentro de una zona táctil no la reinicia.

| Token | Compacta (`:root`, `.dn-density-compact`) | Táctil (`.dn-density-touch`) | Cocina (`.dn-density-kds`) |
| --- | --- | --- | --- |
| `--dn-control-height-sm` | 32 px | 44 px | 48 px |
| `--dn-control-height-md` | 36 px | 48 px | 56 px |
| `--dn-control-height-lg` | 40 px | 56 px | 64 px |
| `--dn-control-font-size` | 14 px | 16 px | 18 px |
| `--dn-touch-gap` | 8 px | 8 px | 12 px |

Una app con un sistema de componentes propio (los botones de shadcn) usa los mismos tokens para sus alturas (`h-(--dn-control-height-md)`), y así también crecen dentro de la zona.

## Contraste

`tests/contrast.test.mjs` define cada par que se mide (texto sobre fondo, texto sobre tarjeta, texto del botón, texto de cada insignia, borde de campo, foco) y su mínimo: 4,5:1 para texto (WCAG 2.1, 1.4.3) y 3:1 para bordes de control y foco (1.4.11). Cambiar un valor implica correr `npm test`.
