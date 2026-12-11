# Iván Requena Puig · Portfolio

Portfolio personal de **Iván Requena Puig**, desarrollador Full Stack en Valencia. Una web de una sola página, hecha a mano con HTML, CSS y JavaScript, con animaciones al hacer scroll, físicas, modo claro/oscuro, terminal interactiva y traducción a 18 idiomas.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=black)

---

## ✨ Características

- **Diseño editorial** con tipografías Anton y Space Grotesk y un acento rojo en toda la web.
- **Modo claro y oscuro** con transición suave entre temas.
- **Bilingüe ES / EN escrito a mano**, más un selector con 16 idiomas extra traducidos automáticamente (incluido el valenciano, con su bandera).
- **Animaciones con GSAP y ScrollTrigger**: entrada del hero, secciones que aparecen al hacer scroll y un recorrido 3D por los proyectos.
- **Físicas con Matter.js**: piezas que caen y se pueden arrastrar.
- **Cursor personalizado con estela** dibujada en canvas.
- **Galería de proyectos** con filtros y un modal con imágenes, stack, demo, código y vídeo.
- **Terminal interactiva**: escribe `help` para ver los comandos (`about`, `projects`, `cv`, `theme`, `lang`, `go <sección>`…).
- **Formulario de contacto** con validación y enlaces directos a email, WhatsApp y LinkedIn.
- **CV descargable** en español e inglés.
- **Responsive**, pensado para móvil, tablet y escritorio.

## 🧭 Secciones

Inicio · Datos · Sobre mí · Stack · Servicios · Experiencia y formación · Proyectos · Clientes · Proceso de trabajo · Arcade · Idiomas · Certificaciones · Terminal · FAQ · Contacto

## 🛠️ Tecnologías

| Uso | Herramienta |
| --- | --- |
| Estructura y estilos | HTML5, CSS3 (variables CSS, `color-mix`, grid y flexbox) |
| Maquetación | Bootstrap 5.3 y Bootstrap Icons |
| Lógica | JavaScript (vanilla) |
| Animación | GSAP 3 + ScrollTrigger |
| Físicas | Matter.js |
| Traducción | Google Translate (idiomas automáticos) |
| Iconos de tecnologías | Devicon y Simple Icons |

Todas las librerías se cargan desde CDN, así que **no hace falta instalar nada**.

## 📁 Estructura

```
PortfolioIvanNuevo/
├── index.html            # Página principal
├── css/
│   └── style.css         # Estilos y temas claro/oscuro
├── js/
│   ├── main.js           # Animaciones, terminal, idiomas, formulario…
│   └── projects-data.js  # Datos de los proyectos
└── assets/
    ├── img/              # Fotos y bandera valenciana
    ├── projects/         # Capturas de los proyectos (.webp)
    ├── logos/            # Logos de clientes
    ├── certs/            # Certificados
    ├── video/            # Vídeos de proyectos
    └── cv-ivan-requena*.pdf
```

## 🚀 Ejecutar en local

1. Clona el repositorio:
   ```bash
   git clone https://github.com/IvanRequenaPuig/PortfolioIvanPrincipal.git
   cd PortfolioIvanPrincipal
   ```
2. Ábrelo con un servidor local, por ejemplo con la extensión **Live Server** de VS Code, o con:
   ```bash
   npx serve .
   ```
3. Entra en `http://localhost:3000` (o el puerto que te indique).

> Abrir el `index.html` directamente con doble clic también funciona, pero con un servidor local las descargas, los vídeos y la traducción van mejor.

## ➕ Añadir un proyecto

Los proyectos están en `js/projects-data.js`. Basta con añadir un objeto nuevo con su título, descripción en ES/EN, tecnologías, imágenes (en `assets/projects/`) y los enlaces a la demo y al código.

## 📬 Contacto

- **Email:** [ivanrequenapuig@gmail.com](mailto:ivanrequenapuig@gmail.com)
- **LinkedIn:** [Iván Requena Puig](https://www.linkedin.com/in/iván-requena-puig/)
- **GitHub:** [@IvanRequenaPuig](https://github.com/IvanRequenaPuig)
- **WhatsApp:** [+34 654 916 176](https://wa.me/34654916176)

---

© Iván Requena Puig. Diseñado y desarrollado por mí.
