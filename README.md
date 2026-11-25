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

Cada tarjeta muestra una sola imagen de portada. Al pulsar la portada o «Ver detalles» se abre el proyecto con su carrusel, siempre desde la primera captura. Los controles semitransparentes, las miniaturas y las teclas izquierda/derecha, Inicio y Fin permiten recorrer las imágenes. En pantallas táctiles se puede deslizar horizontalmente. Cada imagen del carrusel enlaza a la captura completa. No hay reproducción automática.

Las 39 capturas de `images/projects/` se tomaron el 25 de noviembre de 2026 desde los nueve proyectos locales indicados por el propietario. `images/projects/captures.json` registra qué proyecto, ruta o vista y descripción corresponden a cada imagen:

- `recycling/`: inventario, ventas, cierre de caja y registro de ventas del ERP de Recicladora.
- `nutri-frontend/`: inicio, catálogo, receta y colecciones de Recepi/frontend.
- `nutri-backend/`: administración de recetas, categorías y editor de Recepi/backend. Este es el proyecto Nutri Time Backend, antes identificado como API de tareas.
- `lumo/`: inicio, bienvenida, plan y exploración de la versión actual de Daily_Planner, ahora Lumo.
- `time-tracker/`: monitoreo, historial de jornadas, empleados y exportación de nómina.
- `milo/`: estudio diario, vocabulario, gramática y juegos de Milo English Club (`English`), prototipo web y Android 0.6.
- `auditflow/`: ocho vistas del cliente PC de AuditFlow: inicio, editor de reportes, editor de bitácoras, directorio de reportes, búsqueda por fecha, detalle de bitácoras, visor de evidencias y administración. Se usó su fixture de apariencia con interfaces reales, datos ficticios y servicios simulados, sin conexión a la API.
- `abasto/`: resumen, inventario, pedidos y seguimiento de entregas de Abasto (`Inventory_Control`), con una base SQLite independiente creada desde su semilla de demostración.
- `isla/`: estudio, editor de escenas, terreno y colección original de ISLA (`Wallpaper`), aplicación nativa de Windows en versión preliminar 0.6.1.

La Recicladora y Time Tracker se ejecutaron en copias locales con bases SQLite de demostración; las aplicaciones originales y sus datos de producción se conservaron. Nutri Time usa su catálogo local de demostración. Para Lumo y Milo se crearon sesiones de demostración en orígenes independientes. Las capturas son pantallas reales, sin reconstruir interfaces ni inventar resultados de uso. Las fichas distinguen los prototipos y las vistas con servicios simulados. Solo se incluyen enlaces de código verificados: no se inventan repositorios para los proyectos sin una URL pública conocida.

## Verificación

Comprobar ambas páginas en escritorio y móvil, la navegación con Tab, la apertura con Enter/Espacio, el cierre con Escape, el retorno del foco y la descarga de cada CV. Revisar también con movimiento reducido activado.
