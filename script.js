// Esperar a que exista el DOM
document.addEventListener('DOMContentLoaded', () => {

  // Normaliza entradas (quita espacios extra, acentos y pasa a minúsculas)
  function normalize(str){
    return String(str || '').trim().normalize('NFC').toLowerCase().replace(/\s+/g,' ');
  }

  // Elementos
  const loginSection = document.getElementById('login');
  const mainSection  = document.getElementById('main');
  const errorEl      = document.getElementById('error');
  const btnEntrar    = document.getElementById('btnEntrar');
  const music        = document.getElementById('bg-music');
  const togglePass   = document.getElementById('togglePass');

  // Usuarios / contraseñas válidas
  const validUsers = ['eres mia','eres mía'];
  const validPass  = ['te amo'];

  // Función de login (llamada por botón)
  window.entrar = function(){
    const rawUser = document.getElementById('usuario').value;
    const rawPass = document.getElementById('pass').value;

    const user = normalize(rawUser);
    const pass = normalize(rawPass);

    if(validUsers.includes(user) && validPass.includes(pass)){
      // mostrar main, ocultar login
      loginSection.classList.add('d-none');
      mainSection.classList.remove('hidden');

      // reproducir música (baja el volumen)
      try {
        music.volume = 0.35;
        const promise = music.play();
        if (promise !== undefined) {
          promise.catch(err => {
            // si el navegador bloquea, será silencioso hasta que el usuario interactúe otra vez
            console.warn('Autoplay bloqueado o error al reproducir:', err);
          });
        }
      } catch(e){
        console.warn('Error al intentar reproducir música:', e);
      }

      // Pequeña animación al aparecer
      mainSection.style.opacity = 0;
      setTimeout(()=> mainSection.style.transition = 'opacity 500ms ease', 10);
      setTimeout(()=> mainSection.style.opacity = 1, 20);

    } else {
      errorEl.innerText = 'Datos incorrectos, mi princesa 💗';
      console.warn('Login fallido ->', {rawUser, rawPass, user, pass});
    }
  };

  // Toggle mostrar/ocultar contraseña
  if(togglePass){
    togglePass.addEventListener('click', () => {
      const p = document.getElementById('pass');
      if(p) p.type = p.type === 'password' ? 'text' : 'password';
    });
  }

  // Carta desplegable
  const carta = document.getElementById('carta');
  if(carta){
    carta.addEventListener('click', () => carta.classList.toggle('abierta'));
  }

  // Botones aceptar / rechazar
  window.aceptar = function(){
    const msg = document.getElementById('msg');
    if(msg) msg.innerHTML = 'Sabía que sí, te amo demasiado ❤️';
  };
  window.rechazar = function(){
    const msg = document.getElementById('msg');
    if(msg) msg.innerHTML = 'ok, no me amas, igual este boton no sirve lero lero';
  };

  // Corazones flotantes periódicos
  setInterval(() => {
    const h = document.createElement('div');
    h.className = 'heart';
    h.innerText = '❤';
    h.style.left = (Math.random() * 90) + 'vw';
    h.style.animationDuration = (3 + Math.random() * 3) + 's';
    document.body.appendChild(h);
    setTimeout(()=> h.remove(), 4200);
  }, 700);


  document.addEventListener("click", function() {
    const audio = document.getElementById("bg-music");
    if (audio.paused) {
        audio.play();
    }
}, { once: true });

  // (Opcional) Si quieres que la música se active solo con un click extra en la página:
  // document.body.addEventListener('click', ()=> { music.play().catch(()=>{}); }, { once: true });

});
