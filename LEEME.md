# Estudio MII

Web de estudio del Máster en Ingeniería Industrial, con todas las asignaturas en el mismo sitio. Material de apoyo personal, no oficial.

**Abrirla:** doble clic en `index.html`. Funciona sin instalar nada. Sin conexión también, salvo las fórmulas, que necesitan internet.

**Progreso:** se guarda en el navegador. En Progreso se puede descargar una copia y cargarla en otro dispositivo.

| Carpeta | Qué hay |
|---|---|
| `datos/asignaturas.js` | Lista de asignaturas, con su color y el formato de su simulacro |
| `datos/<asignatura>/` | Un archivo por tema (lecciones, preguntas, problemas y tarjetas) y, si los hay, noticias y guía rápida |
| `datos/<asignatura>/privado/` | Preguntas que no se pueden publicar. Git no las sube y la web funciona igual sin ellas |
| `js/`, `css/` | El motor de la web, común a todas |
| `img/` | Logo, dibujo de la cúpula y figuras |
| `herramientas/` | Comprobador, servidor local y prueba del motor |

**Ver la versión pública en el ordenador:** añade `?publica` a la dirección, detrás de `index.html`.

**Comprobar el contenido** (necesita Node): `node herramientas/comprobar.mjs`. Con `--publico` revisa solo lo que se sube.
