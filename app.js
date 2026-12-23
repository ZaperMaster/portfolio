const USER = "ZaperMaster";
// Repos que no se muestran aunque sean públicos (esta misma web y el README de perfil)
const HIDDEN = ["portfolio", USER.toLowerCase(), `${USER.toLowerCase()}.github.io`];

// Información extra de cada proyecto; los repos públicos nuevos aparecen solos con lo que diga GitHub
const EXTRA = {
  "securechat": {
    download: true, type: "sec", title: "SecureChat",
    description: "Mensajería cifrada de extremo a extremo hecha desde cero: chats, grupos, llamadas y videollamadas, con el servidor sin poder leer nada. Protocolo tipo Signal (X3DH + Double Ratchet) con inicio poscuántico. Apps para Windows, Android, Mac, Linux y navegador.",
    features: ["X3DH, Double Ratchet y PQXDH poscuántico (ML-KEM-768)", "Remitente oculto: el servidor no sabe quién escribe", "Llamadas y videollamadas WebRTC, también de grupo", "Varios dispositivos, copia cifrada y código de recuperación", "Más de 170 pruebas automáticas y CodeQL en cada cambio"],
    languages: { JavaScript: 486276, Python: 324743, CSS: 93083, HTML: 21875, Java: 14792 }
  },
  "mini-siem": {
    download: true, type: "sec", title: "Mini-SIEM",
    description: "SIEM ligero para una red doméstica o una pyme: recoge los logs de Linux, Windows, nginx, firewalls y DNS, los normaliza y detecta ataques con reglas Sigma y correlaciones. Panel web instalable con incidentes, respuesta y cobertura MITRE ATT&CK. Python, con PyYAML como única dependencia.",
    features: ["Syslog UDP, TCP y TLS, y agente de Windows con Sysmon", "Reglas Sigma con tests, backtesting e importación de SigmaHQ", "Fuerza bruta, password spraying, viaje imposible y otras correlaciones", "Incidentes, bloqueo de IPs, GeoIP y listas de amenazas", "Cobertura MITRE ATT&CK y avisos por Telegram, Discord, ntfy o correo"],
    languages: { Python: 442040, HTML: 100824, PowerShell: 17348, JavaScript: 1146 }
  },
  "PhishLens": {
    type: "sec", title: "PhishLens",
    description: "Analizador de correos sospechosos que funciona 100 % en el navegador: arrastras un .eml y explica si es phishing con un veredicto razonado de 0 a 100. El correo nunca sale del equipo: sin servidor, CSP estricta y Trusted Types. TypeScript sin dependencias en tiempo de ejecución.",
    features: ["SPF, DKIM y DMARC, y si autentican de verdad al remitente", "Homógrafos, dominios parecidos a marcas y TLD inexistentes", "Asuntos ofuscados, falsa seguridad, urgencia y cebos de dinero", "Enlaces engañosos, ocultos o en alojamientos gratuitos, sin abrirlos", "Adjuntos con SHA-256, doble extensión y macros; exporta a JSON, HTML o PDF"],
    languages: { TypeScript: 164845, CSS: 14943, HTML: 4066 }
  },
  "limpiador-metadatos": {
    download: true, type: "sec", title: "Limpiador de metadatos",
    description: "Muestra y elimina los datos ocultos de fotos, PDF, Word y Excel antes de compartirlos. Funciona en tu equipo, sin enviar nada a internet. Aplicación en Python para Windows, con ventana y versión de terminal.",
    features: ["Ventana para arrastrar fotos y documentos", "Una carpeta a tu elección para todas las copias, con el peso de cada una", "Ubicación GPS, autor, empresa, fechas y modelo de cámara", "Imágenes sin recomprimir: los píxeles quedan idénticos", "Comentarios y control de cambios anónimos en Word y Excel", "PDF sin restos de versiones anteriores", "Verifica cada copia y nunca toca el original"],
    languages: { Python: 90251 }
  },
  "lumen-office": {
    download: true, type: "dev", title: "Lumen Office",
    description: "Suite ofimática de escritorio para Windows: documentos, hojas de cálculo y presentaciones compatibles con Word, Excel y PowerPoint, con notas y un asistente de IA que funciona sin conexión. Tauri, React y TypeScript.",
    features: ["Documentos con comentarios, control de cambios y corrector", "Hojas con fórmulas, gráficos y tablas dinámicas", "Presentaciones con animaciones y vista del moderador", "Exporta a PDF y vídeo; abre y guarda Office", "Actualizaciones firmadas, activación propia e idiomas"],
    languages: { TypeScript: 1138068, CSS: 30827, JavaScript: 28114, Rust: 4556, HTML: 361 }
  },
  "WebAudit-Sec": {
    download: true, type: "sec",
    description: "Auditor de seguridad web: analiza una página o un sitio entero y explica cada hallazgo con su recomendación y su referencia OWASP. Versión web (FastAPI) y app de escritorio para Windows.",
    features: ["Cabeceras: CSP, HSTS, CORS, Permissions-Policy…", "Cookies, TLS, certificados y revocación OCSP/CRL", "DNS y correo: SPF, DMARC, CAA", "Archivos expuestos (.git, .env, backups…)", "Informes en PDF, HTML, JSON o CSV"],
    languages: { Python: 154028, JavaScript: 75607, CSS: 14486, HTML: 7067, Batchfile: 1134 }
  },
  "ForensiX-Hash": {
    download: true, type: "sec", title: "ForensiX Hash",
    description: "Herramienta forense de código abierto: calcula y verifica los hashes de archivos, carpetas y discos completos y guarda un informe PDF firmado. Instalador para Windows, web local (FastAPI) y línea de comandos.",
    features: ["Discos sector a sector, imágenes .dd y lectura de E01", "MD5, SHA-1, SHA-256, SHA-512, SHA3 y BLAKE2 a la vez", "Verificación automática con una segunda lectura", "Informe PDF con firma Ed25519 y sello de tiempo RFC 3161", "Cadena de custodia y actualizaciones firmadas"],
    languages: {"Python": 170415, "JavaScript": 56044, "CSS": 24416, "HTML": 20398, "Inno Setup": 3459, "Batchfile": 2805}
  },
  "Hexagonia": {
    type: "dev",
    description: "Juego multijugador en 3D hecho en equipo con Unity y Photon PUN 2: carreras de obstáculos online en las que los jugadores compiten por llegar a la meta de cada nivel.",
    features: ["Multijugador online: salas automáticas de hasta 10 jugadores", "Niveles encadenados que se sincronizan para toda la sala", "Suelos que se rompen cada vez más rápido y lava", "Obstáculos y puertas giratorias", "Personajes animados con su nombre sobre la cabeza"],
    languages: { "C#": 227654, ShaderLab: 80492, HLSL: 13994 }
  },
  "GestionAulas": {
    download: true, type: "dev", language: "Java",
    description: "Aplicación web para gestionar los edificios, plantas y aulas de un centro educativo y reservarlas para impartir cursos. Spring Boot, Spring Security, Thymeleaf y MySQL.",
    features: ["Reserva guiada: edificio → planta → aula", "Panel de administración y validación de reservas", "Roles ADMIN/USER, BCrypt y protección CSRF", "Aulas con capacidad, tipo y equipamiento", "Modo claro/oscuro y diseño adaptado a móvil"],
    languages: { HTML: 94252, Java: 83968, CSS: 22610, JavaScript: 3090 }
  },
  "Libroman": {
    type: "dev",
    description: "Gestión de una pequeña biblioteca en Odoo 18: catálogo de libros y reservas, repartido en dos módulos con permisos por grupos.",
    features: ["Módulo libro: catálogo con título, autor, ISBN y género", "Módulo reserva: préstamos con duración calculada", "Validación de fechas y de reservas solapadas", "Grupos Usuario y Bibliotecario"],
    languages: { Python: 6330 }
  }
};
// Proyectos principales: siempre primero y en este orden
const ORDER = ["securechat", "lumen-office", "mini-siem", "phishlens", "webaudit-sec", "forensix-hash", "limpiador-metadatos"];
const FALLBACK = [
  { name: "securechat", html_url: `https://github.com/${USER}/securechat`, language: "JavaScript", stargazers_count: 0, pushed_at: "2026-12-02T09:39:26Z", homepage: "https://zapermaster.github.io/securechat/" },
  { name: "mini-siem", html_url: `https://github.com/${USER}/mini-siem`, language: "Python", stargazers_count: 0, pushed_at: "2026-12-09T08:29:09Z", homepage: "https://zapermaster.github.io/mini-siem/" },
  { name: "PhishLens", html_url: `https://github.com/${USER}/PhishLens`, language: "TypeScript", stargazers_count: 0, pushed_at: "2026-12-09T11:12:10Z", homepage: "https://zapermaster.github.io/PhishLens/" },
  { name: "limpiador-metadatos", html_url: `https://github.com/${USER}/limpiador-metadatos`, language: "Python", stargazers_count: 0, pushed_at: "2026-12-23T10:20:42Z", homepage: "" },
  { name: "lumen-office", html_url: `https://github.com/${USER}/lumen-office`, language: "TypeScript", stargazers_count: 0, pushed_at: "2026-12-01T09:11:21Z", homepage: "https://zapermaster.github.io/lumen-office/" },
  { name: "ForensiX-Hash", html_url: `https://github.com/${USER}/ForensiX-Hash`, language: "Python", stargazers_count: 0, pushed_at: "2026-11-04T10:15:57Z", homepage: "https://zapermaster.github.io/ForensiX-Hash/" },
  { name: "Hexagonia", html_url: `https://github.com/${USER}/Hexagonia`, language: "C#", stargazers_count: 0, pushed_at: "2026-10-26T13:20:47Z", homepage: "" },
  { name: "GestionAulas", html_url: `https://github.com/${USER}/GestionAulas`, language: "HTML", stargazers_count: 0, pushed_at: "2026-10-26T10:58:24Z", homepage: "" },
  { name: "WebAudit-Sec", html_url: `https://github.com/${USER}/WebAudit-Sec`, language: "Python", stargazers_count: 0, pushed_at: "2026-11-05T08:27:13Z", homepage: "" },
  { name: "Libroman", html_url: `https://github.com/${USER}/Libroman`, language: "Python", stargazers_count: 1, pushed_at: "2026-10-26T09:46:56Z", homepage: "" }
];

const KIND = { sec: "Seguridad", dev: "Desarrollo" };
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDate = s => new Date(s).toLocaleDateString("es-ES", { month: "long", year: "numeric" });
// El enlace a la web del proyecto no se muestra si apunta a este mismo portfolio
const isPortfolio = url => url.replace(/\/+$/, "").toLowerCase() === `https://${USER.toLowerCase()}.github.io/portfolio`;
const kindOf = (repo, x) => x.type || (/sec|audit|siem|hack|vuln|pentest|forens/i.test(repo.name) ? "sec" : "dev");
const topLangs = (repo, x, langs) => {
  const names = Object.entries(langs).sort((a, b) => b[1] - a[1]).map(([l]) => l).slice(0, 3);
  if (x.language) return [x.language, ...names.filter(n => n !== x.language)].slice(0, 3);
  return names;
};

function links(repo, x) {
  const out = [];
  if (repo.homepage && !isPortfolio(repo.homepage)) out.push(`<a class="text-link" href="${esc(repo.homepage)}" target="_blank" rel="noopener">Web del proyecto</a>`);
  if (x.download) out.push(`<a class="text-link" href="${esc(repo.html_url)}/releases/latest" target="_blank" rel="noopener">Descargar</a>`);
  out.push(`<a class="text-link" href="${esc(repo.html_url)}" target="_blank" rel="noopener">Código</a>`);
  return out.join("");
}

// Fecha del último commit propio en la rama principal: no cuentan los de Dependabot ni otros bots,
// ni los pushes a otras ramas. Se guarda 12 h en el navegador para no gastar el límite de la API.
const isBot = c => /\[bot\]$/i.test(c.author?.login || c.commit?.author?.name || "");
async function lastWork(repo) {
  const key = `fecha:${repo.name}`;
  try {
    const c = JSON.parse(localStorage.getItem(key));
    if (c && Date.now() - c.t < 12 * 3600e3) return c.d;
  } catch {}
  try {
    const res = await fetch(`https://api.github.com/repos/${USER}/${repo.name}/commits?per_page=30`);
    if (res.ok) {
      const own = (await res.json()).find(c => !isBot(c));
      if (own) {
        const d = own.commit.author.date;
        try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), d })); } catch {}
        return d;
      }
    }
  } catch {}
  return repo.pushed_at;
}

function featuredItem(repo, langs, date) {
  const x = EXTRA[repo.name] || {};
  const el = document.createElement("article");
  el.className = "project";
  el.innerHTML = `
    <div class="project-top">
      <span class="project-kind">${KIND[kindOf(repo, x)]}</span>
      <span title="Último cambio">${esc(fmtDate(date))}</span>
    </div>
    <div class="project-body">
      <div>
        <h3>${esc(x.title || repo.name)}</h3>
        <p>${esc(x.description || repo.description || "")}</p>
      </div>
      ${x.features ? `<ul class="highlights">${x.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
    </div>
    <div class="project-foot">
      <span class="tech">${esc(topLangs(repo, x, langs).join(" · "))}</span>
      ${links(repo, x)}
    </div>`;
  return el;
}

function otherItem(repo, langs) {
  const x = EXTRA[repo.name] || {};
  const el = document.createElement("article");
  el.className = "other";
  el.innerHTML = `
    <h4>${esc(x.title || repo.name)}</h4>
    <p>${esc(x.description || repo.description || "Proyecto sin descripción todavía.")}</p>
    <span class="tech">${esc(topLangs(repo, x, langs).join(" · "))}</span>
    <div class="project-foot">${links(repo, x)}</div>`;
  return el;
}

// Carga los repositorios públicos desde la API de GitHub
async function load() {
  let repos;
  try {
    const res = await fetch(`https://api.github.com/users/${USER}/repos?type=owner&sort=pushed&per_page=100`);
    if (!res.ok) throw 0;
    repos = (await res.json()).filter(r => !r.fork && !r.archived && !HIDDEN.includes(r.name.toLowerCase()));
  } catch { repos = FALLBACK; }
  if (!repos.length) repos = FALLBACK;

  const rank = r => { const i = ORDER.indexOf(r.name.toLowerCase()); return i < 0 ? ORDER.length : i; };
  repos.sort((a, b) => rank(a) - rank(b) || new Date(b.pushed_at) - new Date(a.pushed_at));

  const langSets = await Promise.all(repos.map(async r => {
    if (EXTRA[r.name]?.languages) return EXTRA[r.name].languages;
    try { const res = await fetch(r.languages_url); if (res.ok) return await res.json(); } catch {}
    return r.language ? { [r.language]: 1 } : {};
  }));

  const dates = await Promise.all(repos.map(r => rank(r) < ORDER.length ? lastWork(r) : r.pushed_at));

  const featured = document.getElementById("featured");
  const others = document.getElementById("others");
  featured.textContent = "";
  repos.forEach((r, i) => {
    const el = rank(r) < ORDER.length ? featuredItem(r, langSets[i], dates[i]) : otherItem(r, langSets[i]);
    el.style.animationDelay = `${i * 60}ms`;
    (rank(r) < ORDER.length ? featured : others).appendChild(el);
  });
  document.getElementById("othersBlock").hidden = !others.children.length;
}
load();

document.getElementById("year").textContent = new Date().getFullYear();

// Selector de modo claro/oscuro; la elección se recuerda en este navegador
const root = document.documentElement;
const themeColor = document.querySelector('meta[name="theme-color"]');
const currentTheme = () => root.dataset.theme || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
const paintBar = () => themeColor.content = getComputedStyle(root).getPropertyValue("--bg").trim();
paintBar();
document.getElementById("themeToggle").addEventListener("click", () => {
  const next = currentTheme() === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try { localStorage.setItem("tema", next); } catch {}
  paintBar();
});
