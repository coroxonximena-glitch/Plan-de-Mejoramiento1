const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(express.static(path.join(__dirname)));

app.post('/api/login', (req, res) => {
  const { email = '', password = '' } = req.body || {};
  const e = (email || '').toString().trim();

  if (!e || !password) return res.status(400).json({ error: 'Correo y contraseña son requeridos' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return res.status(400).json({ error: 'Correo inválido' });
  const domain = '@liceotecpan.edu.gt';
  if (!e.endsWith(domain)) return res.status(401).json({ error: 'Usa tu correo institucional' });
  if (String(password).length < 6) return res.status(401).json({ error: 'Contraseña demasiado corta' });

  return res.json({ ok: true, redirect: '/dashboard' });
});

app.get('/dashboard', (req, res) => {
  res.send('<h1>Bienvenido — Dashboard (modo demo)</h1>');
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
