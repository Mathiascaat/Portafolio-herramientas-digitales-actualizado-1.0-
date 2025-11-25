// 🌙 Modo oscuro (Versión con interruptor)
const themeSwitch = document.getElementById("theme-switch"); // Referenciamos el checkbox

// Aplicar el modo oscuro guardado al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    // La función aplicarModoOscuro() no estaba definida en tu script,
    // así que la comento para evitar errores.
    // aplicarModoOscuro();
});

// 🎯 Referencias de modales
const loginModal = document.getElementById("loginModal");
const registerModal = document.getElementById("registerModal");
const forgotModal = document.getElementById("forgotModal");
const welcomeModal = document.getElementById("welcomeModal");

// --- Apertura de Modales (Header) ---
const loginBtn = document.getElementById("login-btn"); // ID CORREGIDO
const registerBtn = document.getElementById("register-btn"); // ID CORREGIDO

if (loginBtn) {
    loginBtn.onclick = (e) => {
        e.preventDefault();
        loginModal.classList.remove("hidden");
    };
}
if (registerBtn) {
    registerBtn.onclick = (e) => {
        e.preventDefault();
        registerModal.classList.remove("hidden");
    };
}

// --- Cierre de Modales ---
function closeAllModals() {
    document.querySelectorAll(".modal-wrapper").forEach(m => m.classList.add("hidden"));
}

// Asignar evento a TODOS los botones de cerrar (con clase .close)
document.querySelectorAll(".close").forEach(btn =>
  btn.addEventListener("click", closeAllModals)
);

// Asignar evento para cerrar al hacer clic en el fondo (overlay)
document.querySelectorAll(".modal-wrapper").forEach(wrapper => {
    wrapper.addEventListener("click", (e) => {
        // Cierra solo si se hace clic en el fondo (wrapper) y no en su contenido
        if (e.target === wrapper) {
            closeAllModals();
        }
    });
});


// --- Navegación entre modales ---

// Link para mostrar Registro (desde Login)
const showRegisterLink = document.getElementById("show-register");
if (showRegisterLink) {
    showRegisterLink.onclick = (e) => {
      e.preventDefault();
      loginModal.classList.add("hidden");
      registerModal.classList.remove("hidden");
    };
}

// Link para mostrar Login (desde Registro)
const showLoginLink = document.getElementById("show-login");
if (showLoginLink) {
    showLoginLink.onclick = (e) => {
      e.preventDefault();
      registerModal.classList.add("hidden");
      loginModal.classList.remove("hidden");
    };
}

// Link para mostrar "Olvidé Contraseña" (desde Login)
const forgotLink = document.getElementById("forgot-pass-link");
if (forgotLink) {
    forgotLink.onclick = (e) => {
      e.preventDefault();
      loginModal.classList.add("hidden");
      forgotModal.classList.remove("hidden");
    };
}

// Link para mostrar Login (desde "Olvidé Contraseña")
const showLoginFromForgot = document.getElementById("show-login-from-forgot");
if (showLoginFromForgot) {
    showLoginFromForgot.onclick = (e) => {
        e.preventDefault();
        forgotModal.classList.add("hidden");
        loginModal.classList.remove("hidden");
    };
}


// 🧾 Registro
const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const u = document.getElementById("register-email").value; // ID CORREGIDO
      const p = document.getElementById("register-pass").value; // ID CORREGIDO
      localStorage.setItem(u, p);
      
      const registerMsgEl = document.getElementById("register-error"); // ID CORREGIDO
      if (registerMsgEl) {
          registerMsgEl.innerText = "✅ Usuario registrado con éxito";
          registerMsgEl.style.color = "green"; // Añadimos estilo de éxito
      }
      
      setTimeout(() => {
          if (registerMsgEl) registerMsgEl.innerText = ""; // Limpiar mensaje
          closeAllModals();
          loginModal.classList.remove("hidden"); // Mover a login
      }, 1500);
      
      e.target.reset(); 
    });
}

// 🔑 Login
const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const u = document.getElementById("login-email").value; // ID CORREGIDO
      const p = document.getElementById("login-pass").value; // ID CORREGIDO
      const saved = localStorage.getItem(u);
      
      const loginMsgEl = document.getElementById("login-error"); // ID CORREGIDO

      if (saved && saved === p) {
        loginModal.classList.add("hidden");
        welcomeModal.classList.remove("hidden");
        document.getElementById("welcomeUser").innerText = `Hola, ${u}`;
        e.target.reset();
        if (loginMsgEl) loginMsgEl.innerText = "";
      } else {
        if (loginMsgEl) loginMsgEl.innerText = "❌ Usuario o contraseña incorrectos";
      }
    });
}

// 🔄 Recuperar contraseña
const forgotForm = document.getElementById("forgotForm");
if (forgotForm) {
    forgotForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const u = document.getElementById("recover-email").value; // ID CORREGIDO
      const saved = localStorage.getItem(u);
      
      const forgotMsgEl = document.getElementById("forgot-error"); // ID CORREGIDO
      if (forgotMsgEl) {
          forgotMsgEl.innerText = saved
            ? `Tu contraseña es: ${saved}`
            : "❌ Usuario no encontrado";
      }
      e.target.reset();
    });
}

// 🚪 Cerrar sesión
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
    logoutBtn.onclick = () => {
      welcomeModal.classList.add("hidden");
    };
}

// 🎯 Observador de Secciones para el menú activo
const secciones = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");

if (secciones.length > 0 && navLinks.length > 0) {
    const observador = new IntersectionObserver((entradas) => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) { 
          navLinks.forEach(link => link.classList.remove("active"));
          
          const id = entrada.target.id;
          const linkActivo = document.querySelector(`nav a[href="#${id}"]`);
          if(linkActivo) {
            linkActivo.classList.add("active");
          }
        }
      });
    }, { threshold: 0.5 });

    secciones.forEach(seccion => observador.observe(seccion));
}

// 🕹️ Lógica del botón "Volver Arriba"
const scrollTopBtn = document.getElementById("scroll-top-btn");

if (scrollTopBtn) {
    window.onscroll = () => {
      if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
        scrollTopBtn.classList.remove("hidden");
      } else {
        scrollTopBtn.classList.add("hidden");
      }
    };
}

// 🌟 Observador de Animaciones al hacer Scroll
const elementosParaAnimar = document.querySelectorAll('.animate-on-scroll');

if (elementosParaAnimar.length > 0) {
    const observadorAnimacion = new IntersectionObserver((entradas) => {
        entradas.forEach(entrada => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('is-visible');
                // Opcional: deja de observar el elemento una vez animado
                observadorAnimacion.unobserve(entrada.target);
            }
            // Opcional: para que la animación se repita al salir y volver a entrar
             else {
                entrada.target.classList.remove('is-visible');
              }
        });
    }, {
        threshold: 0.1 // Se activa cuando el 10% del elemento es visible
    });

    elementosParaAnimar.forEach(elemento => {
        observadorAnimacion.observe(elemento);
    });
}

//--- Modal para el objetivo 1---//
var modal1 = document.getElementById("modal-objetivo1");
var btn1 = document.getElementById("btn-objetivo1");
var spanCerrar1 = modal1.querySelector(".close");

boton [+info],
btn1.onclick = function() {
  modal1.style.display = "block";
}

spanCerrar1.onclick = function() {
  modal1.style.display = "none";
}

window.onclick = function(event) {
  if (event.target == modal1) {
    modal1.style.display = "none";
  }
}

if (modal1 && btn1) {
    var spanCerrar1 = modal1.querySelector(".close");

    btn1.onclick = function() {
      modal1.style.display = "block";
    }
    
    if(spanCerrar1) {
        spanCerrar1.onclick = function() {
          modal1.style.display = "none";
        }
    }
    
    window.onclick = function(event) {
      if (event.target == modal1) {
        modal1.style.display = "none";
      }
    }
}

// ⬇️ --- NUEVO SCRIPT (Dribbble) --- ⬇️
(function(){
    // Interacción de Píldoras de Categoría
    const pills = document.querySelectorAll('.pill');
    if (pills.length > 0) {
        pills.forEach(p => p.addEventListener('click', () => {
          pills.forEach(x => x.classList.remove('active'));
          p.classList.add('active');
          console.log('Categoria:', p.dataset.category);
        }));
    }

    // Interacción de Trending Tags
    const tags = document.querySelectorAll('.trending .tag');
    const searchInput = document.getElementById('searchInput');
    const searchForm = document.getElementById('searchForm');

    if (tags.length > 0 && searchInput && searchForm) {
        tags.forEach(t => t.addEventListener('click', () => {
          searchInput.value = t.textContent.trim();
          searchInput.focus();
          setTimeout(()=> executeSearch(t.textContent.trim()), 300);
        }));

        searchForm.addEventListener('submit', function(e){
          e.preventDefault();
          const q = searchInput.value.trim();
          executeSearch(q);
        });
    }

    function executeSearch(query){
      if(!query) {
        searchInput.animate([ {transform:'translateX(0)'}, {transform:'translateX(-8px)'}, {transform:'translateX(8px)'}, {transform:'translateX(0)'} ], {duration:320});
        return;
      }
      console.log('Buscando:', query);
      const btn = searchForm.querySelector('button[type="submit"]');
      const prev = btn.textContent;
      btn.textContent = 'Searching...';
      btn.disabled = true;
      setTimeout(()=>{ btn.textContent = prev; btn.disabled = false; alert('Simulación de búsqueda: \"' + query + '\" (aquí integrarías la búsqueda real).'); }, 900);
    }

    document.addEventListener('keydown', (ev) => {
      if(ev.key === 'Escape' && searchInput) searchInput.value = '';
    });

    // Botón "Hire" (simulado)
    const hireBtn = document.getElementById('hireBtn');
    if (hireBtn) {
        hireBtn.addEventListener('click', ()=> alert('Hire Creatives (simulado)'));
    }
})();

// --- ✅ FUNCIÓN 1: MOSTRAR CONTRASEÑA (OJO) ---
// Busca TODOS los iconos de ojo en la página
const eyeIcons = document.querySelectorAll(".auth-eye-icon");

// Les aplica esta lógica a cada uno
eyeIcons.forEach(icon => {
    icon.addEventListener("click", () => {
        // Busca el <input> que está justo antes del icono
        const input = icon.previousElementSibling; 
        
        // Cambia el tipo de input (password <-> text)
        if (input.type === "password") {
            input.type = "text";
            icon.classList.remove("fa-eye");
            icon.classList.add("fa-eye-slash"); // Cambia el icono a "tachado"
        } else {
            input.type = "password";
            icon.classList.remove("fa-eye-slash");
            icon.classList.add("fa-eye"); // Cambia el icono a "visible"
        }
    });
});


