# Walter Ramirez — Portfolio

Portafolio bilingüe (español e inglés) construido con HTML, CSS y JavaScript. Incluye proyectos, tecnologías, formación y descarga del CV.

## Vista local

El CSS generado está incluido en Git. No necesitas instalar dependencias para ver o publicar el sitio.

```sh
python -m http.server 8765 --bind 127.0.0.1
```

Abre [la versión en español](http://127.0.0.1:8765/index_es.html) o [la versión en inglés](http://127.0.0.1:8765/index.html).

## Editar estilos

Se conserva Tailwind 3 para mantener la compatibilidad con las clases del diseño original. El navegador carga `css/tailwind.css`, sin ejecutar el CDN de desarrollo.

```sh
npm ci
npm run build
```

Ejecuta `npm run build` después de cambiar clases en los HTML o en JavaScript y guarda también el CSS generado. Para regenerarlo mientras trabajas, usa `npm run dev:css`.

- `index.html` / `index_es.html`: contenido de cada idioma; actualizar ambos.
- `css/styles.css`: estilos propios y ajustes de accesibilidad.
- `css/input.css` / `tailwind.config.cjs`: entrada y configuración de Tailwind.
- `js/main.js`: diálogos nativos y animaciones que respetan movimiento reducido.
- `images/`: capturas reales y retrato.
- `cv/`: documentos; los botones públicos apuntan a los PDF `_EN` y `_ES`.

## Publicar

Publica `index.html`, `index_es.html`, `css/tailwind.css`, `css/styles.css`, `js/`, `images/` y los PDF públicos del CV en cualquier hosting estático. No se necesita un servidor Node ni subir `node_modules`. No publiques los documentos fuente de Word si solo quieres ofrecer los PDF.

Los iconos de Font Awesome y dos logotipos de tecnologías todavía se cargan desde proveedores externos. El contenido, las capturas y los estilos del sitio son locales.

## Capturas y enlaces

Se conservaron las capturas originales, con etiquetas que describen lo que muestran. La imagen del ERP corresponde a su acceso y la de LifeOS a su agenda. Para mostrar más funciones, sustituirlas por capturas reales con datos de demostración, sin información de clientes. El ERP mantiene su código privado; los otros proyectos enlazan a sus repositorios. No se han inventado demos ni métricas de resultados.

## Verificación

Comprobar ambas páginas en escritorio y móvil, la navegación con Tab, la apertura con Enter/Espacio, el cierre con Escape, el retorno del foco y la descarga de cada CV. Revisar también con movimiento reducido activado.
