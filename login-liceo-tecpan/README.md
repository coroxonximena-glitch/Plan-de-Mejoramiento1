# Login elegante — Liceo Tecpán

Archivos: `index.html`, `styles.css`, `script.js`.

Instrucciones rápidas:

- Abrir `index.html` en el navegador.
- O servir con un servidor local (recomendado):

 - Abrir `index.html` en el navegador.
 - O servir con un servidor local (recomendado):

```powershell
cd "login-liceo-tecpan"
python -m http.server 8000
# luego abrir http://localhost:8000
```

Servidor de demo (Node/Express)

Este repositorio incluye un servidor de demostración en `server.js` que sirve los archivos estáticos y expone `/api/login`.

Pasos rápidos (Windows / PowerShell):

```powershell
cd "login-liceo-tecpan"
npm install
npm start
# abrir http://localhost:5000
```

Credenciales de prueba:

- Correo: cualquier dirección que termine en `@liceotecpan.edu.gt`
- Contraseña: mínimo 6 caracteres

El servidor retornará JSON `{ "ok": true, "redirect": "/dashboard" }` en caso de éxito.

Integración con API

El formulario intentará hacer `POST /api/login` con JSON `{ "email": "...", "password": "..." }`.
Ejemplo (curl):

```bash
curl -X POST https://tu-dominio/api/login \
	-H "Content-Type: application/json" \
	-d '{"email":"usuario@liceotecpan.edu.gt","password":"secreto"}'
```

Respuesta recomendada del servidor (JSON):

```json
{ "ok": true, "redirect": "/app" }
```

En caso de error devolver `{ "error": "mensaje" }` con el estado HTTP apropiado (400/401/422).

Seguridad y buenas prácticas

- Usar HTTPS en producción. Nunca enviar credenciales por HTTP.
- Proteger contra CSRF (tokens, SameSite cookies) y usar cabeceras seguras.
- Nunca almacenar contraseñas en texto: usar hashing fuerte (bcrypt/argon2) en el servidor.
- Implementar rate limiting y bloqueo tras varios intentos fallidos.

Personalización y pasos siguientes

- Reemplace la simulación de `script.js` por la URL real del backend.
- Si quiere, puedo añadir un ejemplo de servidor (Node/Express o Flask) y una colección de pruebas.

