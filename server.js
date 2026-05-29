// PASO 1: SE IMPORTA Y DEFINIMOS EL PUERTO
const express = require('express');
const cookieParser = require('cookie-parser');
const app = express();
const PORT = 3000;

// PASO 2: Middlewares esenciales
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// PASO 3: RUTA - Registro de Ideas / Consejos
app.post('/registrar-idea', (req, res) => {
  const { nombre, departamento, idea } = req.body;

  // Regla: Si el depto es "Informática", la idea debe tener más de 20 caracteres.
  if (departamento === 'Informática' && idea.length < 20) {
    return res.status(400).send("<h1>Error</h1><p>Las propuestas técnicas requieren más detalle.</p><a href='/'>Volver</a>");
  }

  // Cookie de seguimiento
  res.cookie('tokenSesion', 'ST-777', { maxAge: 600000, httpOnly: true });

  res.send(`<h1>¡Excelente, ${nombre}!</h1><p>Tu idea para ${departamento} ha sido registrada. 🐱</p><a href='/'>Volver</a>`);
});

// PASO 4: RUTA - Login
app.post('/login', (req, res) => {
  const { usuario, clave } = req.body;

  if (usuario === 'admin' && clave === '1234') {
    res.cookie('sesionActiva', 'true', { maxAge: 600000, httpOnly: true });
    res.send(`<h1>¡Bienvenido, ${usuario}!</h1><p>Has iniciado sesión correctamente. 🐾</p><a href='/'>Volver</a>`);
  } else {
    res.status(401).send("<h1>Error</h1><p>Usuario o clave incorrectos.</p><a href='/'>Volver</a>");
  }
});

// PASO 5: Mensaje de servidor corriendo
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
