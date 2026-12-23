# Sistema de diseño · danaidysilva.com

Web bilingüe (ES/EN) de Danaidy Silva, agente de seguros en Miami. El tono es cercano, sereno y profesional: editorial, no corporativo. Todo vive en `src/styles/global.css` (tokens y piezas comunes) y en el `<style>` de cada componente.

**Regla:** en los componentes no se escriben colores, tamaños de letra, espacios, esquinas ni sombras sueltos; se usa un token. Si hace falta uno nuevo, se agrega a `:root` con un comentario de para qué sirve.

## Color

| Token | Uso |
|---|---|
| `--bg` | Fondo general (lila muy claro) |
| `--surface`, `--white` | Tarjetas, campos, texto sobre morado |
| `--tint`, `--tint-2`, `--tint-col`, `--tint-hover`, `--tint-select` | Fondos suaves, columnas de Coberturas, selección de texto |
| `--line`, `--line-strong` | Bordes y divisores |
| `--ink`, `--ink-2`, `--ink-3` | Texto: principal, secundario, terciario |
| `--plum`, `--plum-light` | Color de marca: botones, enlaces, acentos |
| `--on-dark`, `--on-dark-2`, `--on-dark-3` | Texto sobre la sección oscura (citas, columna abierta) |
| `--line-on-dark*`, `--fill-on-dark*`, `--underline*` | Líneas, rellenos y subrayados translúcidos |
| `--cream` | Sello "Hablamos tu idioma" y estrellas |
| `--danger`, `--danger-bg`, `--danger-ink` | Errores |
| `--success-*`, `--warn-*`, `--neutral-*` | Etiquetas de estado del panel /admin |

Contraste mínimo AA (4.5:1 en texto normal). El texto secundario sobre oscuro usa `--on-dark-2`, nunca más tenue.

## Tipografía

- **Newsreader** (serif, `--serif`) para títulos, citas y números grandes. Fijada a opsz 48; la cursiva a opsz 20.
- **Instrument Sans** (`--sans`) para todo lo demás.

| Token | Tamaño | Uso |
|---|---|---|
| `--text-h1` | 40 → 76 px | Título de portada y de servicio |
| `--text-h1-sm` | 40 → 64 px | Título de páginas sencillas (gracias, 404) |
| `--text-h2` | 36 → 58 px | Título de sección |
| `--text-h3` | 24 → 33 px | Subtítulos |
| `--text-h4` | 21 → 26 px | Títulos de tarjeta |
| `--text-lead` | 17 → 20 px | Entradilla bajo un título |
| `--text-4xl` … `--text-2xs` | 40, 26, 24, 21, 18, 17, 15, 14, 13, 12 px | Texto de interfaz |
| `--text-input` | 16 px | Campos de formulario (menos hace que el iPhone haga zoom) |

## Espacio

Pasos de 4 px. El nombre es el múltiplo de 4: `--space-4` = 16 px, `--space-6` = 24 px, `--space-12` = 48 px. Medios pasos para ajustes finos: `--space-0-5` (2), `--space-1-5` (6), `--space-2-5` (10), `--space-3-5` (14). Los márgenes laterales de página usan `--gutter` y el ancho máximo `--max`.

## Esquinas y sombras

- Esquinas: `--radius-xs` 8 · `sm` 12 · `md` 16 · `lg` 20 · `xl` 24 · `2xl` 28 · `pill` (botones y etiquetas). Los círculos usan `50%`.
- Sombras: `--shadow-ring` (foco de campos), `--shadow-lift` (botón al pasar el ratón), `--shadow-lift-neutral`, `--shadow-md` (tarjetas), `--shadow-lg` (foto y bloques grandes), `--shadow-dark` (sobre fondo oscuro).

## Componentes comunes

- **Botón** `.btn` (morado), `.btn--light` (sobre oscuro), `.btn--sm` (menú). Mínimo 44 px de alto.
- **Íconos**: componente `Icon.astro`.
- **Plantilla**: `layouts/Base.astro` (menú, cintillo de promoción, pie, datos estructurados).
- **Un solo botón principal a la vista**: el "Agenda tu cita" del menú se oculta mientras se ve otro botón marcado con `data-hero-cta` o la sección `#agenda`.

## Estados

| Estado | Cómo se ve |
|---|---|
| Pasar el ratón | Botón sube 2 px con sombra; enlaces oscurecen el subrayado |
| Foco con teclado | Contorno de 2 px `--plum` (claro `--on-dark` sobre fondos oscuros) |
| Al presionar | Botón se encoge a 98 %; enlaces y demás bajan a 70 % de opacidad |
| Desactivado / enviando | 60 % de opacidad, cursor de espera y texto que dice qué pasa ("Enviando…", "Guardando…") |
| Error de campo | Borde `--danger`, mensaje unido al campo con `aria-describedby`, `aria-invalid` |
| Mensajes | Éxito con `role="status"`; error con `role="alert"` |
| Cargando imagen (admin) | "Preparando la imagen…", `aria-busy` y "Guardar" bloqueado |
| Sin contenido | Sin promoción no se muestra el cintillo; con menos de 3 reseñas quedan fijas |
| No encontrado | `/404` en el idioma de la dirección, con salida a agendar, inicio y servicios |

## Movimiento

Curva `--ease`. Entradas al hacer scroll (`.reveal`) y animaciones del hero empiezan visibles al 15–20 %, nunca en 0, para no retrasar el LCP. Con "reducir movimiento" todo pasa a fundidos cortos y las reseñas quedan quietas. Lo que se mueve solo más de 5 segundos (reseñas) tiene botón de pausa.

## Accesibilidad

Enlace para saltar al contenido, regiones (`header`, `main`, `nav`, `footer`), `lang` en citas en otro idioma, objetivos táctiles de 44 px, formularios con etiquetas visibles. Revisar con axe antes de publicar cambios grandes (0 errores).
