# Prompts de construcción — Lúmina

Ejecuta **un prompt a la vez** en orden. Al terminar cada uno, verifica que compile y registra la tarea en `CAMBIOS.md`.

---

## Prompt 01 — Identidad (`global.css` y fuentes)
Lee `pack/brief.md` y configura la identidad visual de **Lúmina** en `src/styles/global.css`.
- Define los tokens de color exactos: fondo `#f8f5f2`, texto y bordes `#3a0ca3`, acento `#fa85e5`, acento suave `#fdaef1`, superficie `#ffffff`, borde suave `#ebe4df` y texto secundario `#5c3d8c`.
- Configura las tipografías locales desde `pack/fuentes/` (`BBH Bogle Estática` para títulos/botones e `Inter` para cuerpo).
- Crea las clases utilitarias para los **botones tipo píldora** (`rounded-full`, borde `2px solid #3a0ca3`, sombra `4px 4px 0 #3a0ca3`), las tarjetas con sombra sólida y el resaltado rosa `#fa85e5` en palabras clave de `h1`.
- Registra el cambio en `CAMBIOS.md`.

## Prompt 02 — Marco (Layout, menú y pie de página)
Lee `pack/brief.md` y construye el marco común del sitio (`src/layouts/BaseLayout.astro`, `src/components/Navbar.astro` y `src/components/Footer.astro`).
- **Navbar:** Barra superior en `#fdaef1` con borde inferior `2px solid #3a0ca3`, marca `LÚMINA` (con `pack/logos/logo-lumina.png` si existe) a la izquierda y enlaces a `Inicio` (`/`), `Resultados` (`/resultados`), `Servicios` (`/servicios`) y `Contacto` (`/contacto`) a la derecha. En celular (360 px) usa menú desplegable accesible.
- **Footer:** Ciudad (Quito, Ecuador), correo `bmtorresc2004@gmail.com`, teléfonos `0995278520` / `099 416 9399` y enlaces a los Instagram de Bianca Torres y Martina Borja.
- Registra el cambio en `CAMBIOS.md`.

## Prompt 03 — Página de Inicio (`index.astro`)
Lee `pack/brief.md` y construye las secciones de `src/pages/index.astro` usando componentes en `src/components/` y animaciones suaves con Motion:
1. `Hero.astro`: `h1` con "Fotografía con identidad en Quito" (resaltando "identidad" con fondo `#fa85e5`), subtítulo de Bianca Torres y Martina Borja, dos botones píldora ("Ver resultados" y "Nuestros servicios") y la imagen `pack/imagenes/foto-hero.jpg` con `alt` descriptivo.
2. `ResultadosDestacados.astro`: Cuadrícula de 3 tarjetas con `resultado-01.jpg`, `resultado-02.jpg` y `resultado-03.jpg`.
3. `ResumenServicios.astro`: 3 tarjetas resumidas de sesiones fotográficas de alta calidad y botón píldora hacia `/servicios`.
- Registra el cambio en `CAMBIOS.md`.

## Prompt 04 — Página de Resultados (`resultados.astro`)
Lee `pack/brief.md` y crea `src/pages/resultados.astro` con un componente `GaleriaResultados.astro`.
- Incluye un único `h1`: "Nuestros resultados".
- Muestra una cuadrícula responsive (1 columna en 360 px, 2 en 768 px, 3 en 1280 px) con las fotografías de `pack/imagenes/` (`resultado-01.jpg` a `resultado-06.jpg`), cada una con borde `#3a0ca3`, descripción corta y atributo `alt`.
- Añade al final un botón píldora hacia `/contacto` para agendar sesión.
- Registra el cambio en `CAMBIOS.md`.

## Prompt 05 — Página de Servicios (`servicios.astro`)
Lee `pack/brief.md` y crea `src/pages/servicios.astro` con el componente `ListaServicios.astro`.
- Incluye un único `h1`: "Servicios fotográficos".
- Muestra 3 tarjetas con sombra sólida `#3a0ca3`: Retratos personales y parejas, Cobertura de eventos y celebraciones, y Fotografía para marcas y producto.
- Cada tarjeta incluye descripción clara y botón píldora "Cotizar sesión" enlazado a `/contacto`.
- Registra el cambio en `CAMBIOS.md`.

## Prompt 06 — Página de Contacto (`contacto.astro`)
Lee `pack/brief.md` y crea `src/pages/contacto.astro` con el componente `InfoContacto.astro`.
- Incluye un único `h1`: "Hablemos de tu sesión".
- Presenta a Bianca Torres y Martina Borja como fotógrafas en Quito, Ecuador.
- Muestra en tarjetas limpias: correo (`bmtorresc2004@gmail.com`), teléfonos (`0995278520` y `099 416 9399`) y botones píldora hacia los perfiles de Instagram de ambas.
- Registra el cambio en `CAMBIOS.md`.

## Prompt 07 — Revisión final y verificación
Revisa todo el sitio contra `pack/brief.md`:
- Verifica que todas las páginas estén enlazadas en el menú y tengan un solo `h1`, foco visible y `alt` en todas las imágenes.
- Verifica el diseño responsive en 360 px, 768 px y 1280 px y que todos los botones sean píldora (`rounded-full`).
- Ejecuta `npm run verificar` y corrige cualquier error hasta que pase limpio.
- Registra la revisión final en `CAMBIOS.md`.
