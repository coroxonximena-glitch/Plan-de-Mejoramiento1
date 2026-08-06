document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('loginForm');
  const msg = document.getElementById('msg');
  const pwd = document.getElementById('password');
  const toggle = document.getElementById('togglePwd');
  const emailInput = document.getElementById('email');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');

  function clearErrors(){
    emailError.textContent = '';
    passwordError.textContent = '';
    msg.textContent = '';
  }

  toggle.addEventListener('click', () => {
    const t = pwd.type === 'password' ? 'text' : 'password';
    pwd.type = t;
    toggle.textContent = t === 'password' ? '👁️' : '🙈';
    toggle.setAttribute('aria-pressed', t !== 'password');
  });

  function validate(){
    clearErrors();
    let ok = true;
    const email = emailInput.value.trim();
    const password = pwd.value || '';

    if(!email){
      emailError.textContent = 'El correo es requerido.'; ok = false;
    } else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
      emailError.textContent = 'Correo no tiene formato válido.'; ok = false;
    } else if(!email.endsWith('@liceotecpan.edu.gt')){
      emailError.textContent = 'Usa tu correo institucional.'; ok = false;
    }

    if(password.length < 6){
      passwordError.textContent = 'La contraseña debe tener al menos 6 caracteres.'; ok = false;
    }
    return ok;
  }

  async function submitForm(ev){
    ev.preventDefault();
    clearErrors();
    if(!validate()) return;

    const payload = { email: emailInput.value.trim(), password: pwd.value };
    msg.style.color = '';
    msg.textContent = 'Verificando...';

    // Intentar envío real; si falla, usar simulación local
    try{
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      });

      if(!res.ok){
        if (res.status === 404) {
          // Si no hay backend en el servidor local, usar el modo demo.
          const email = payload.email; const password = payload.password;
          if(email.endsWith('@liceotecpan.edu.gt') && password.length >= 6){
            msg.style.color = '#86efac';
            msg.textContent = 'Ingreso correcto (modo demo). Redirigiendo...';
            setTimeout(()=>{ alert('Bienvenido al Liceo Tecpán — demo'); msg.textContent = ''; },800);
            return;
          }
        }

        const data = await res.json().catch(()=>({error: 'Error del servidor'}));
        msg.style.color = '#fecaca';
        msg.textContent = data.error || 'Credenciales inválidas.';
        return;
      }

      const data = await res.json().catch(()=>({ok:true}));
      msg.style.color = '#86efac';
      msg.textContent = 'Ingreso correcto. Redirigiendo...';
      setTimeout(()=>{ window.location.href = data.redirect || '/'; },700);

    }catch(err){
      // fallback: simulación local (sin exponer seguridad)
      const email = payload.email; const password = payload.password;
      if(email.endsWith('@liceotecpan.edu.gt') && password.length>=6){
        msg.style.color = '#86efac';
        msg.textContent = 'Ingreso correcto (modo demo). Redirigiendo...';
        setTimeout(()=>{ alert('Bienvenido al Liceo Tecpán — demo'); msg.textContent = ''; },800);
      } else {
        msg.style.color = '#fecaca';
        msg.textContent = 'Credenciales inválidas.';
      }
    }
  }

  form.addEventListener('submit', submitForm);

  // pequeñas mejoras de accesibilidad: mostrar mensaje al presionar Enter en toggle
  toggle.addEventListener('keydown', (e)=>{ if(e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle.click(); } });
});
