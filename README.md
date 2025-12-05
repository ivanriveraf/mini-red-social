# Mini red social con likes 📨❤️

Aplicación web donde los usuarios pueden publicar contenido, dar like e interactuar con imágenes y textos, simulando una red social básica.

Este proyecto forma parte de mi portafolio como desarrollador web y está enfocado en el manejo de formularios, subida de imágenes, rutas en Express y actualización dinámica del DOM con JavaScript.

---

## 🎯 Objetivo del proyecto

- Permitir a los usuarios:
  - Crear publicaciones con **nombre**, **texto** y una **imagen opcional**.
  - Ver un feed de publicaciones recientes.
  - Dar **like** a cada publicación y ver cómo aumenta el contador sin recargar la página.

- Practicar:
  - Manejo de archivos con **Multer**.
  - Rutas y controladores con **Express**.
  - Consumo de API desde el frontend usando **fetch**.
  - Actualización dinámica del DOM con **JavaScript**.

---

## 🛠 Tecnologías utilizadas

- **Backend:** Node.js, Express, Multer, dotenv  
- **Frontend:** HTML5, CSS3, JavaScript (DOM + fetch)

---

## 📂 Estructura del proyecto

mini-red-social/
├─ app.js                # Servidor Express + rutas API  
├─ package.json  
├─ uploads/              # Carpeta donde se guardan las imágenes subidas  
└─ public/  
   ├─ index.html         # Interfaz principal (formulario + feed)  
   ├─ css/  
   │  └─ styles.css      # Estilos de la mini red social  
   └─ js/  
      └─ app.js          # Lógica del frontend: fetch, render de posts, likes  

> 🔹 La carpeta `uploads/` se crea automáticamente si no existe.  
> 🔹 Los posts se guardan en memoria (array en `app.js`), ideal para demo.

---

## 🚀 Puesta en marcha (modo local)

### 1. Clonar el repositorio

git clone https://github.com/ivanriveraf/mini-red-social.git  
cd mini-red-social

### 2. Instalar dependencias

npm install

### 3. Ejecutar el servidor

Modo normal:

npm start

Modo desarrollo (si usas nodemon):

npm run dev

### 4. Abrir en el navegador

http://localhost:3000/

---

## 🌐 Demo en producción (Render)

El proyecto está preparado para Render.  
Una URL típica del deploy sería:

https://mini-red-social-ivan.onrender.com/

> Esta URL puede usarse en la sección “Ver demo” del portafolio.

---

## 🔗 Endpoints principales

### GET /
Devuelve la aplicación web.

### GET /api/posts
Devuelve todas las publicaciones.

### POST /api/posts
Crea una nueva publicación (texto + imagen opcional).

### POST /api/posts/:id/like
Incrementa el contador de likes.

---

## 🧠 Aprendizajes clave

- Manejo de imágenes con **Multer**.
- API con Express y frontend estático.
- Uso de **fetch** para interactuar con la API.
- Renderizado dinámico de posts y likes.
- Preparación para despliegue profesional.

---

## 📎 Relación con mi portafolio

Este proyecto es parte del portafolio como:

**Mini red social con likes**  
Aplicación donde los usuarios pueden publicar contenido, dar like e interactuar con imágenes y textos.

---

