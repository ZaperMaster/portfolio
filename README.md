# Alejandro Zapata · Portfolio

[![Web](https://img.shields.io/badge/web-zapermaster.github.io%2Fportfolio-121315?style=flat-square&logo=githubpages&logoColor=white)](https://zapermaster.github.io/portfolio/)
![HTML](https://img.shields.io/badge/HTML-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=flat-square&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

Mi portfolio personal. Muestra mis proyectos públicos de GitHub **en directo**: si publico un
repositorio nuevo, aparece solo en la web.

👉 **https://zapermaster.github.io/portfolio/**

<p align="center">
  <img src="docs/portada.png" alt="Portada del portfolio" width="900">
</p>

| Modo oscuro | Móvil |
|---|---|
| ![Proyectos principales](docs/proyectos.png) | <img src="docs/movil.png" alt="Portfolio en el móvil" width="220"> |

## Cómo funciona

- Al cargar la página, consulta la **API pública de GitHub** y muestra cada repositorio público con
  sus lenguajes, la fecha de su último cambio y sus enlaces.
- La fecha es la de mi último commit en la rama principal: no cuentan las actualizaciones automáticas
  de Dependabot. Se guarda 12 horas en el navegador para no gastar el límite de la API.
- Los proyectos de `ORDER` aparecen primero, en grande. El resto va a "Otros proyectos".
- Los proyectos destacados tienen una ficha propia (descripción, funcionalidades y tipo Seguridad o
  Desarrollo) definida en el objeto `EXTRA` de `app.js`. Los demás usan la descripción que tengan
  en GitHub.
- Si la API no responde (por ejemplo, por el límite de peticiones), se muestran los datos guardados
  en `FALLBACK`, así que la web nunca se queda vacía.
- Se ocultan los repositorios que no son proyectos: esta web y el del README de perfil.

## Detalles

- **Sin frameworks ni dependencias**: HTML, CSS y JavaScript (`index.html`, `estilos.css`, `app.js` y
  `tema.js`).
- **Content-Security-Policy estricta**: sin código en línea; solo se permiten los archivos propios, la
  API de GitHub y Google Fonts.
- **Vista previa** al compartir el enlace (Open Graph).
- **Modo claro y oscuro**: sigue la configuración del sistema y se puede cambiar con el botón de la
  barra superior, que recuerda la elección.
- **Diseño minimalista**, con un único color de acento y animaciones discretas.
- **Adaptada al móvil** y respetuosa con `prefers-reduced-motion`.
- Publicada con **GitHub Pages** desde la rama `main`.

## Añadir o cambiar un proyecto

1. Haz público el repositorio en GitHub: aparecerá automáticamente.
2. Para darle una ficha propia, añádelo a `EXTRA` en `app.js`:

   ```js
   "MiProyecto": {
     type: "sec",                 // "sec" (Seguridad) o "dev" (Desarrollo)
     title: "Mi Proyecto",        // Opcional: nombre para mostrar
     download: true,              // Opcional: enlace a la última release
     description: "Qué hace el proyecto.",
     features: ["Funcionalidad 1", "Funcionalidad 2"]
   }
   ```

## Probarla en local

```bash
python -m http.server 8000
```

Y abre <http://localhost:8000>.

## Licencia

[MIT](LICENSE).

## Autor

Hecho por [Alejandro Zapata](https://github.com/ZaperMaster).
