require('dotenv').config();
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Crear carpeta uploads si no existe
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

// Configuración de Multer para subir imágenes
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const base = path.basename(file.originalname, ext).replace(/\s+/g, '_');
    cb(null, `${Date.now()}_${base}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error('Formato de imagen no permitido'), false);
    }
    cb(null, true);
  }
});

// Middlewares básicos
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Frontend estático
app.use(express.static(path.join(__dirname, 'public')));

// Servir imágenes subidas
app.use('/uploads', express.static(uploadDir));

// "Base de datos" en memoria solo para demo
let posts = [];
let nextId = 1;

// Ruta principal: muestra la app (index.html)
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Obtener todos los posts
app.get('/api/posts', (req, res) => {
  res.json({ ok: true, data: posts });
});

// Crear un nuevo post (texto + imagen opcional)
app.post('/api/posts', upload.single('imagen'), (req, res) => {
  try {
    const { autor, texto } = req.body;

    if (!autor || !texto) {
      return res.status(400).json({
        ok: false,
        message: 'El autor y el texto son obligatorios'
      });
    }

    const nuevoPost = {
      id: nextId++,
      autor,
      texto,
      imagenUrl: req.file ? `/uploads/${req.file.filename}` : null,
      likes: 0,
      createdAt: new Date().toISOString()
    };

    posts.unshift(nuevoPost); // al inicio del array, como feed

    res.status(201).json({
      ok: true,
      data: nuevoPost
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ ok: false, message: 'Error al crear el post' });
  }
});

// Dar like a un post
app.post('/api/posts/:id/like', (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ ok: false, message: 'Post no encontrado' });
  }

  post.likes += 1;

  res.json({ ok: true, data: post });
});

// Health check (útil para Render)
app.get('/health', (req, res) => {
  res.json({ ok: true, app: 'mini-red-social', timestamp: Date.now() });
});

// 404 por defecto para rutas no manejadas
app.use((req, res) => {
  res.status(404).json({ ok: false, message: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
  console.log(`Mini red social escuchando en http://localhost:${PORT}`);
});
