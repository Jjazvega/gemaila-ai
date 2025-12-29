/* =============================
   CONFIG GLOBAL
============================= */
const API_URL = "http://localhost:3000/api";

/* =============================
   EVENTOS INICIALES
============================= */
document.addEventListener("DOMContentLoaded", () => {

  // Menú lateral
  document.querySelectorAll(".menu button").forEach(btn => {
    btn.addEventListener("click", () => loadModule(btn.dataset.module));
  });

  // Hamburger
  const hb = document.getElementById("hamburger");
  if (hb) hb.addEventListener("click", () => {
    const sb = document.getElementById("sidebar");
    if (sb) sb.classList.toggle("open");
  });

  // Tema
  const tt = document.getElementById("toggleTheme");
  if (tt) tt.addEventListener("click", () => {
    document.body.classList.toggle("light");
  });

  loadModule("dashboard");
});

/* =============================
   CONTROLADOR DE MÓDULOS
============================= */
function loadModule(name) {
  document.querySelectorAll(".menu button")
    .forEach(btn => btn.classList.remove("active"));

  const activeBtn = document.querySelector(`.menu button[data-module="${name}"]`);
  if (activeBtn) activeBtn.classList.add("active");

  const main = document.getElementById("main-content");

  const views = {
    dashboard: renderDashboard,
    finanzas: renderFinanzas,
    proyecciones: renderProyecciones,
    operacion: renderOperacion,
    configuracion: renderConfiguracion,
    chatbot: renderChatbot,
    auth: renderAuth
  };

  if (views[name]) views[name](main);
}

/* =============================
   RENDERIZADO DE MÓDULOS
============================= */

function renderDashboard(main) {
  main.innerHTML = `
    <h2>Dashboard</h2>
    <div class="card">
      <canvas id="chart" height="140"></canvas>
    </div>
  `;

  setTimeout(()=>{
    const ctx = document.getElementById("chart");
    if (!ctx) return;
    new Chart(ctx, {
      type: "line",
      data: {
        labels: ["Ene","Feb","Mar","Abr","May","Jun"],
        datasets: [{
          label: "Ingresos",
          data: [5000,7000,8000,6500,9000,11000],
          borderColor: "#D4AF37",
          backgroundColor: "rgba(212,175,55,0.25)"
        }]
      }
    });
  },100);
}

function renderFinanzas(main) {
  main.innerHTML = `
    <h2>Finanzas</h2>
    <div class="card">Módulo financiero</div>
  `;
}

function renderProyecciones(main) {
  main.innerHTML = `
    <h2>Proyecciones</h2>
    <div class="card">Proyecciones automáticas</div>
  `;
}

function renderOperacion(main) {
  main.innerHTML = `
    <h2>Operación</h2>
    <div class="card">KPIs operativos</div>
  `;
}

function renderConfiguracion(main) {
  main.innerHTML = `
    <h2>Configuración</h2>
    <div class="card">Preferencias del usuario</div>
  `;
}

/* =============================
   CHATBOT CON BACKEND
============================= */
function renderChatbot(main) {
  main.innerHTML = `
    <h2>Chatbot Empresarial</h2>
    <div class="card">
      <input id="chatInput" placeholder="Escribe tu pregunta..." />
      <button id="sendChat">Enviar</button>
      <div id="chatLog"></div>
    </div>
  `;

  document.getElementById("sendChat").onclick = async () => {
    const q = document.getElementById("chatInput").value;
    if (!q) return;

    const log = document.getElementById("chatLog");
    log.innerHTML += `<p><b>Tú:</b> ${q}</p>`;

    const token = localStorage.getItem("token");

    try {
      const res = await fetch(`${API_URL}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": token ? `Bearer ${token}` : ""
        },
        body: JSON.stringify({ prompt: q })
      });

      const data = await res.json();
      log.innerHTML += `<p><b>AI:</b> ${data.response}</p>`;
    } catch (err) {
      log.innerHTML += `<p style="color:crimson"><b>AI:</b> Error de conexión</p>`;
    }
  };
}

/* =============================
   LOGIN / REGISTRO
============================= */
function renderAuth(main) {
  main.innerHTML = `
    <h2>Mi Cuenta</h2>
    <div class="card">
      <input id="email" placeholder="Email">
      <input id="pass" placeholder="Contraseña" type="password">
      <button id="loginBtn">Iniciar Sesión</button>
    </div>
  `;

  document.getElementById("loginBtn").onclick = async () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("pass").value;

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (data.token) {
        localStorage.setItem("token", data.token);
        alert("Sesión iniciada");
      } else {
        alert("Error: " + (data.error || "credenciales incorrectas"));
      }
    } catch (err) {
      alert("Error de conexión");
    }
  };
}
