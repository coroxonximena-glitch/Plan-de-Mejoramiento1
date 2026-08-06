const express = require('express');
const path = require('path');
const app = express();

// Middleware para leer datos en formato JSON
app.use(express.json());

// Servir los archivos estáticos (HTML, CSS, JS) desde la misma carpeta
app.use(express.static(path.join(__dirname)));

// Ruta para manejar el login desde el frontend
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  // Validación básica del lado del servidor
  if (!email || !password) {
    return res.status(400).json({ error: 'Faltan datos requeridos.' });
  }

  if (!email.endsWith('@liceotecpan.edu.gt')) {
    return res.status(400).json({ error: 'Usa tu correo institucional del Liceo Tecpán.' });
  }

  if (password.length < 6) {
    return res.status(400).json({ error: 'La contraseña es muy corta.' });
  }

  // Si todo es correcto
  return res.status(200).json({ 
    ok: true, 
    message: 'Ingreso correcto',
    redirect: '/' 
  });
});

// Puerto para desarrollo local (en Vercel se maneja automáticamente)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});

module.exports = app;