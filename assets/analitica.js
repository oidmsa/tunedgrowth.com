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
const avisarGTM = ({ analitica, publicidad }) => {
  dataLayer.push({ event: "consentimiento", analitica, publicidad });
  window.dispatchEvent(new CustomEvent("tg-consentimiento", { detail: { analitica, publicidad } }));
};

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
  #tg-cookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:460px;box-sizing:border-box;
    background:#171310;color:#f3f0e9;border-radius:4px;padding:18px 20px;box-shadow:0 10px 30px rgba(0,0,0,.25);
    font:14px/1.5 Inter,-apple-system,"Segoe UI",sans-serif}
  #tg-cookies p{margin:0 0 12px;color:inherit;font-size:inherit}#tg-cookies a{color:#f3f0e9}
  #tg-cookies .t{font-size:17px;font-weight:600;margin-bottom:4px}
  #tg-cookies [hidden]{display:none!important}
  #tg-cookies .b{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  #tg-cookies label{display:flex;gap:10px;align-items:flex-start;margin:0 0 10px;color:inherit;font:inherit;letter-spacing:0;text-transform:none}
  #tg-cookies input{width:18px;height:18px;margin:2px 0 0;flex:none;accent-color:#e0420a}
  #tg-cookies button{font:600 15px/1 Inter,-apple-system,"Segoe UI",sans-serif;min-height:46px;padding:0 14px;
    border-radius:4px;cursor:pointer;border:1px solid #f3f0e9;background:#f3f0e9;color:#171310}
  #tg-cookies .conf{grid-column:1/-1;min-height:32px;border:0;background:none;color:#f3f0e9;font-weight:400;font-size:14px;text-decoration:underline}
  #tg-cookies .conf[aria-expanded=true]{min-height:46px;border:1px solid #f3f0e9;font-weight:600;font-size:15px;text-decoration:none}
  #tg-cookies :focus-visible{outline:2px solid #e0420a;outline-offset:2px}
  @media(max-width:899px){
    #tg-cookies{transition:visibility 0s .5s;left:0;right:0;bottom:0;max-width:none;border-radius:12px 12px 0 0;padding:16px 16px calc(10px + env(safe-area-inset-bottom));font-size:13px;line-height:1.45}
    /* No tapa el formulario mientras se escribe; vuelve con retraso para no robar el toque en "Enviar" */
    body:has(form :is(textarea,input:not([type=radio],[type=checkbox])):focus) #tg-cookies{visibility:hidden;transition:none}
  }
  dialog#tg-cookies{inset:0;margin:auto;width:calc(100% - 32px);height:fit-content;max-height:calc(100dvh - 32px);overflow:auto;border:0;border-radius:14px;
    background:#f3f0e9;color:#171310;padding:22px 20px 16px;font-size:15px;visibility:visible!important}
  dialog#tg-cookies:focus{outline:0}
  dialog#tg-cookies::backdrop{background:rgba(20,13,10,.72)}
  dialog#tg-cookies .t{font-size:21px;line-height:1.2;margin-bottom:10px}
  dialog#tg-cookies a,dialog#tg-cookies .conf{color:#171310}
  dialog#tg-cookies .b{grid-template-columns:1fr}
  dialog#tg-cookies .si,dialog#tg-cookies .no{min-height:52px;font-size:16px;border-color:#171310}
  dialog#tg-cookies .si{background:#c8452b;color:#fff;border-color:#c8452b}
  dialog#tg-cookies .no{background:#fff;color:#171310}
  dialog#tg-cookies .conf[aria-expanded=true]{border-color:#171310}`;
  document.head.appendChild(css);
  // <html data-cookies="centrado">: ventana que pide elegir antes de seguir
  const centrado = document.documentElement.dataset.cookies === "centrado";
  const c = leer(), d = document.createElement(centrado ? "dialog" : "div");
  d.id = "tg-cookies";
  if (!centrado) d.setAttribute("role", "dialog");
  d.setAttribute("aria-label", "Preferencias de cookies");
  d.innerHTML = `<p class="t">¿${centrado ? "Podemos" : "Nos dejas"} usar cookies?</p>
    <p>${centrado ? `Nos ayudan a saber qué anuncios funcionan y a mejorar esta página. Son nuestras y de PostHog, Google y Meta, que mide y muestra nuestros anuncios. Incluyen una grabación anónima de la navegación.</p><p>Tú decides, y puedes cambiarlo cuando quieras. <a href="/cookies.html">Política de cookies</a>` : `Con las nuestras y las de PostHog, Google y Meta vemos cómo se usa la web, con grabación anónima de la navegación, y medimos y mostramos nuestros anuncios. Si rechazas, solo contamos visitas de forma anónima. <a href="/cookies.html">Más información</a>`}</p>
    <div class="tipos" hidden><label><input type="checkbox" name="analitica"><span><b>Analítica</b>: PostHog y Google Analytics</span></label>
    <label><input type="checkbox" name="publicidad"><span><b>Publicidad</b>: medir y mostrar nuestros anuncios en Facebook e Instagram</span></label></div>
    <div class="b"><button class="si" type="button">Aceptar</button><button class="no" type="button">Rechazar</button><button class="conf" type="button" aria-expanded="false">Configurar</button></div>`;
  const q = (s) => d.querySelector(s), a = q("[name=analitica]"), p = q("[name=publicidad]"), conf = q(".conf");
  a.checked = c.analitica; p.checked = c.publicidad;
  const cerrar = (x, y) => { d.remove(); decidir(x, y); };
  q(".si").onclick = () => cerrar(true, true);
  q(".no").onclick = () => cerrar(false, false);
  conf.onclick = () => {
    if (!q(".tipos").hidden) return cerrar(a.checked, p.checked);
    q(".tipos").hidden = false; conf.textContent = "Guardar"; conf.setAttribute("aria-expanded", "true"); a.focus();
  };
  document.body.appendChild(d);
  if (centrado) {
    // Escape mantiene lo que hubiera; si aún no ha elegido, equivale a rechazar
    d.addEventListener("cancel", (ev) => { ev.preventDefault(); cerrar(c.analitica, c.publicidad); });
    d.tabIndex = -1;
    d.showModal();
    d.focus(); // a la ventana, no al primer enlace
  }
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
window.tgAceptarPublicidad = () => decidir(leer().analitica, true);
