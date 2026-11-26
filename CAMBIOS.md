# Registro de cambios — Lúmina Estudio Fotográfico

## 01 · Identidad (`src/styles/global.css` y `src/scripts/animaciones.ts`)
- Se eliminó la importación externa de Google Fonts en `src/styles/global.css` y se mantuvieron las tipografías locales.
- Se configuraron los 7 colores del plan: `#f8f5f2`, `#3a0ca3`, `#fa85e5`, `#fdaef1`, `#ffffff`, `#ebe4df` y `#5c3d8c`.
- Se actualizaron las sombras sólidas a `4px 4px 0 0 #3a0ca3` y el estilo `.tarjeta-lumina` con borde de `2px` y esquinas de `12px`.
- Se ajustó el desplazamiento vertical de las animaciones a `16` px en `src/scripts/animaciones.ts`.

## 02 · Marco común (`Encabezado.astro`, `PiePagina.astro`, `Boton.astro`, `Seccion.astro`)
- `Boton.astro`: estilo píldora (`rounded-full`) con borde de `2px` en `#3a0ca3` y soporte para enlaces externos.
- `Encabezado.astro`: barra fija con degradado `#fdaef1` a `#fa85e5`, logo de Lúmina y menú responsive para 4 páginas.
- `PiePagina.astro`: datos reales de Lúmina en Quito, correo, teléfonos e Instagram.

## 03 · Recursos reales e Inicio (`index.astro`)
- Se integraron en `src/assets/` el logo (`logo-lumina.jpg`) y las fotografías reales (`foto-hero.jpeg`, `resultado-01.jpeg` a `resultado-06.jpeg`) con texto alternativo (`alt`).
- Se actualizó `Portada.astro` y se crearon `ResultadosDestacados.astro`, `ResumenServicios.astro` y `LlamadoAgendar.astro`.
- Se eliminaron `Comprobacion.astro` y `SobreMi.astro`.

## 04 · Páginas interiores (`resultados.astro`, `servicios.astro`, `contacto.astro`)
- Se crearon `resultados.astro` (`GaleriaResultados.astro`), `servicios.astro` (`ListaServicios.astro` y `PasosTrabajo.astro`) y `contacto.astro` (`InfoContacto.astro`).