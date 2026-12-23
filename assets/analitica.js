// Consentimiento de cookies y carga de Google Tag Manager.
// GA4, PostHog y el píxel de Meta se configuran en GTM (copia del contenedor: tools/gtm/contenedor.json).
// GTM recibe el evento "consentimiento" {analitica, publicidad} al cargar y en cada cambio:
// - PostHog mide siempre; sin permiso de analítica, sin cookies ni grabaciones.
// - GA4 solo se carga con permiso de analítica y Meta solo con permiso de publicidad.
const GTM = "GTM-5MSRQ4T3";
const CLAVE = "tg_cookies"; // "todo" | "analitica" | "publicidad" | "no"

window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }

const leer = () => {
  let v = null;
  try { v = localStorage.getItem(CLAVE); } catch { /* sin almacenamiento */ }
  // El "si" antiguo no incluía Google ni publicidad: se vuelve a preguntar
  const decidido = ["todo", "analitica", "publicidad", "no"].includes(v);
  return { decidido, analitica: v === "todo" || v === "analitica", publicidad: v === "todo" || v === "publicidad" };
};
const google = (c) => ({
  analytics_storage: c.analitica ? "granted" : "denied",
  ad_storage: c.publicidad ? "granted" : "denied",
  ad_user_data: c.publicidad ? "granted" : "denied",
  ad_personalization: c.publicidad ? "granted" : "denied",
});
const avisarGTM = ({ analitica, publicidad }) => dataLayer.push({ event: "consentimiento", analitica, publicidad });

function borrarCookies(patron) {
  document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => patron.test(n)).forEach((n) => {
    for (const d of ["", `;domain=${location.hostname}`, ";domain=.tunedgrowth.com"]) document.cookie = `${n}=;path=/;max-age=0${d}`;
  });
}

function decidir(analitica, publicidad) {
  const antes = leer();
  try { localStorage.setItem(CLAVE, analitica && publicidad ? "todo" : analitica ? "analitica" : publicidad ? "publicidad" : "no"); } catch { /* sin almacenamiento */ }
  const c = { analitica, publicidad };
  gtag("consent", "update", google(c));
  avisarGTM(c);
  // Al retirar un permiso se borran sus cookies y se recarga para descargar las etiquetas
  const quitaA = antes.analitica && !analitica, quitaP = antes.publicidad && !publicidad;
  if (quitaA) borrarCookies(/^_ga/);
  if (quitaP) borrarCookies(/^_fb[pc]$/);
  if (quitaA || quitaP) location.reload();
}

function aviso() {
  if (document.getElementById("tg-cookies")) return;
  const css = document.createElement("style");
  css.textContent = `
  #tg-cookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;
    background:#171310;color:#f3f0e9;border-radius:4px;padding:18px 20px;box-shadow:0 10px 30px rgba(0,0,0,.25);
    font:14px/1.5 Inter,-apple-system,"Segoe UI",sans-serif}
  #tg-cookies p{margin:0 0 12px;color:inherit;font-size:inherit}#tg-cookies a{color:#f3f0e9}
  #tg-cookies [hidden]{display:none!important}
  #tg-cookies .b{display:flex;gap:10px;flex-wrap:wrap}
  #tg-cookies label{display:flex;gap:10px;align-items:flex-start;margin:0 0 10px;color:inherit;font:inherit;letter-spacing:0;text-transform:none}
  #tg-cookies input{width:18px;height:18px;margin:2px 0 0;flex:none;accent-color:#e0420a}
  #tg-cookies button{font:500 12px/1 "Space Grotesk",Inter,sans-serif;letter-spacing:.12em;text-transform:uppercase;
    padding:12px 18px;border-radius:4px;cursor:pointer;border:1px solid #f3f0e9;background:#f3f0e9;color:#171310}
  #tg-cookies .conf{background:transparent;color:#f3f0e9}
  #tg-cookies :focus-visible{outline:2px solid #e0420a;outline-offset:2px}`;
  document.head.appendChild(css);
  const c = leer(), d = document.createElement("div");
  d.id = "tg-cookies";
  d.setAttribute("role", "dialog");
  d.setAttribute("aria-label", "Preferencias de cookies");
  d.innerHTML = `<p>Usamos cookies propias y de terceros (PostHog, Google y Meta) para entender cómo se usa la web, con grabación anónima de la navegación, y para medir nuestros anuncios. Sin tu permiso solo contamos visitas de forma anónima, sin cookies. <a href="/cookies.html">Más información</a></p>
    <div class="op" hidden><label><input type="checkbox" name="analitica"><span><b>Analítica</b>: PostHog y Google Analytics</span></label>
    <label><input type="checkbox" name="publicidad"><span><b>Publicidad</b>: medir y mostrar nuestros anuncios en Facebook e Instagram</span></label></div>
    <div class="b"><button class="si" type="button">Aceptar</button><button class="no" type="button">Rechazar</button><button class="conf" type="button" aria-expanded="false">Configurar</button></div>`;
  const q = (s) => d.querySelector(s), a = q("[name=analitica]"), p = q("[name=publicidad]"), conf = q(".conf");
  a.checked = c.analitica; p.checked = c.publicidad;
  const cerrar = (x, y) => { d.remove(); decidir(x, y); };
  q(".si").onclick = () => cerrar(true, true);
  q(".no").onclick = () => cerrar(false, false);
  conf.onclick = () => {
    if (!q(".op").hidden) return cerrar(a.checked, p.checked);
    q(".op").hidden = false; conf.textContent = "Guardar"; conf.setAttribute("aria-expanded", "true"); a.focus();
  };
  document.body.appendChild(d);
}

const actual = leer();
gtag("consent", "default", google(actual));
dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
const s = document.createElement("script");
s.async = true; s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM}`;
document.head.appendChild(s);
avisarGTM(actual);
if (!actual.decidido) aviso();

// Para reabrir el aviso desde un enlace: <a href="#" onclick="tgCookies();return false">
window.tgCookies = aviso;
