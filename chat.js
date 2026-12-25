// Botón y ventana de chat de tunedgrowth.com. Se carga con una etiqueta script, src="/chat.js" y defer.
(() => {
  if (document.getElementById("tg-chat")) return;
  const IDEAS = ["¿Cuánto cuesta una web?", "¿Qué hace el agente de IA?", "Quiero ver un diseño para mi negocio"];
  const FLECHA = "M4 12h15M13 6l6 6-6 6", movil = matchMedia("(max-width:520px)"), quieto = matchMedia("(prefers-reduced-motion:reduce)");
  const CSS = `
:host{all:initial;color-scheme:light;--tinta:#171310;--crema:#f0eee8;--naranja:#e0420a;--linea:#d9d3c6;--gris:#6f665c;--sale:cubic-bezier(.16,1,.3,1);--texto:Inter,-apple-system,"Segoe UI",sans-serif;--titulo:"Space Grotesk",Inter,sans-serif}
*{box-sizing:border-box;min-width:0;margin:0}
[hidden]{display:none!important}
button,input{font:inherit;color:inherit}
button{padding:0;cursor:pointer;border:0;background:none}
svg{width:20px;height:20px;flex:none}
:focus-visible{outline:2px solid var(--naranja);outline-offset:3px}input:focus-visible{outline:0}
.barras{display:inline-flex;align-items:center;gap:3px;height:18px;flex:none}
.barras i{width:3px;height:100%;background:currentColor;transform:scaleY(.35)}
.barras i:nth-child(2){transform:scaleY(1)}.barras i:nth-child(3){transform:scaleY(.6)}.barras i:nth-child(4){transform:scaleY(.25)}
.suena i{animation:onda .55s ease-in-out infinite alternate}
.suena i:nth-child(2){animation-duration:.42s;animation-delay:-.2s}.suena i:nth-child(3){animation-duration:.66s;animation-delay:-.35s}.suena i:nth-child(4){animation-duration:.48s;animation-delay:-.1s}
@keyframes onda{from{transform:scaleY(.18)}to{transform:scaleY(1)}}
#abrir{position:fixed;right:24px;bottom:calc(24px + env(safe-area-inset-bottom));z-index:55;display:flex;align-items:center;gap:12px;height:56px;padding:0 22px 0 20px;overflow:hidden;background:var(--tinta);color:var(--crema);border-radius:4px;font:600 15px/1 var(--titulo);box-shadow:0 10px 30px rgba(23,19,16,.25);animation:llega .8s .5s var(--sale) backwards;transition:transform .35s var(--sale),box-shadow .35s var(--sale)}
#abrir::before{content:"";position:absolute;inset:0;background:#c93a08;transform:translateY(101%);transition:transform .45s var(--sale)}
#abrir>*{position:relative}
#abrir .barras{color:#ff6a33;transition:color .3s}
#abrir .barras i{animation:onda .5s ease-in-out .9s 6 alternate}
#abrir .barras i:nth-child(2){animation-duration:.4s}#abrir .barras i:nth-child(3){animation-duration:.6s}
@keyframes llega{from{opacity:0;transform:translateY(90px)}}
@media(hover:hover){#abrir:hover{transform:translateY(-3px);box-shadow:0 16px 36px rgba(23,19,16,.32)}#abrir:hover::before{transform:none}#abrir:hover .barras{color:#fff}#abrir:hover .barras i{animation-iteration-count:infinite;animation-delay:0s}}
#abrir:active{transform:scale(.97)}
#panel{position:fixed;right:24px;bottom:calc(24px + env(safe-area-inset-bottom));z-index:61;width:400px;height:min(660px,calc(100dvh - 48px));display:flex;flex-direction:column;overflow:hidden;background:var(--crema);color:var(--tinta);border-radius:4px;font:15px/1.5 var(--texto);box-shadow:0 0 0 1px rgba(23,19,16,.1),0 30px 80px rgba(23,19,16,.35)}
header{flex:none;background:var(--tinta);color:var(--crema)}
.fila{display:flex;align-items:center;gap:12px;height:60px;padding:0 8px 0 20px}
.fila .barras{color:#ff6a33}
.fila b{font:600 15px/1 var(--titulo)}
.fila small{padding:4px 6px;border:1px solid #5b534b;border-radius:2px;font:500 12px/1 var(--texto);color:#cfc7bb}
#cerrar{margin-left:auto;width:44px;height:44px;display:grid;place-items:center;transition:transform .4s var(--sale)}
@media(hover:hover){#cerrar:hover{transform:rotate(90deg)}}
.hero{display:grid;grid-template-rows:0fr;opacity:0;transition:grid-template-rows .6s var(--sale),opacity .25s}
.hero>div{overflow:hidden}
.inicio .hero{grid-template-rows:1fr;opacity:1}
h2{padding:14px 20px 0;font:500 34px/1.08 var(--titulo);letter-spacing:-.03em;text-wrap:balance}
h2 em{font:italic 400 40px/1 "Instrument Serif",Georgia,serif;letter-spacing:-.01em;color:#ff6a33}
.hero p{padding:12px 44px 26px 20px;color:#cfc7bb}
h2 span{display:inline-block}
.entra h2 span{animation:sube .7s calc(.16s + var(--n)*.06s) var(--sale) backwards}
.entra .hero p{animation:sube .7s .42s var(--sale) backwards}
@keyframes sube{from{opacity:0;transform:translateY(22px)}}
#hilo{flex:1;overflow-y:auto;overscroll-behavior:contain;padding:20px;display:flex;flex-direction:column;gap:18px;scrollbar-width:thin;scrollbar-color:#c4bcae transparent}
#ideas{display:flex;flex-direction:column;margin:-12px 0 0}
#ideas button{position:relative;display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:58px;text-align:left;font-weight:500;border-bottom:1px solid var(--linea);transition:padding .35s var(--sale),color .2s}
#ideas button::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:var(--naranja);transform:scaleX(0);transform-origin:left;transition:transform .45s var(--sale)}
#ideas svg{color:var(--naranja);transition:transform .35s var(--sale)}
@media(hover:hover){#ideas button:hover{padding-left:8px}#ideas button:hover::after{transform:none}#ideas button:hover svg{transform:translateX(-4px)}}
.entra #ideas button{animation:sube .6s calc(.45s + var(--n)*.07s) var(--sale) backwards}
.m{white-space:pre-wrap;overflow-wrap:anywhere}
.yo{align-self:flex-end;max-width:82%;padding:11px 15px;background:var(--tinta);color:var(--crema);border-radius:4px;transform-origin:100% 100%;animation:manda .45s var(--sale)}
@keyframes manda{from{opacity:0;transform:translateY(26px) scale(.94)}}
.ia{max-width:92%;padding-left:16px;border-left:2px solid var(--naranja);animation:sube .4s var(--sale)}
.ia .barras{display:flex;color:var(--naranja)}
.ia span.p{animation:palabra .45s calc(var(--n)*.028s) ease-out backwards}
@keyframes palabra{from{opacity:0;filter:blur(4px)}}
.nota{padding:14px 16px;background:#fff;border:1px solid var(--linea);border-radius:4px;animation:sube .5s var(--sale)}
.nota a{color:#b93506;font-weight:600}
.hecho{border-color:var(--tinta);box-shadow:4px 4px 0 var(--tinta);animation:sube .7s .5s var(--sale) backwards}
.hecho header{display:flex;align-items:center;gap:12px;background:none;color:inherit;font:600 16px/1.25 var(--titulo)}
.hecho header svg{width:32px;height:32px;padding:7px;background:var(--naranja);color:#fff;border-radius:4px}
.hecho path{stroke-dasharray:30;animation:traza .5s 1s ease-out backwards}
@keyframes traza{from{stroke-dashoffset:30}}
.hecho p{margin-top:12px;color:var(--gris);font-size:14px}
dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin-top:10px;font-size:14px}
dt{color:var(--gris)}dd{font-weight:500;overflow-wrap:anywhere}
form{flex:none;display:flex;align-items:center;gap:8px;margin:0 14px;padding:5px 5px 5px 0;background:#fff;border:1px solid #8a8176;border-radius:4px;transition:border-color .2s,box-shadow .3s var(--sale)}
form:focus-within{border-color:var(--tinta);box-shadow:3px 3px 0 var(--tinta)}
input{flex:1;height:46px;padding:0 0 0 15px;font-size:16px;background:none;border:0;outline:0}
input::placeholder{color:#756c61}
form button{width:46px;height:46px;display:grid;place-items:center;border-radius:3px;background:#e4dfd4;color:#6f665c;transition:background .25s,color .25s,transform .35s var(--sale)}
form.listo button{background:#c93a08;color:#fff}
form button svg{transition:transform .35s var(--sale)}
form.listo button svg{transform:rotate(-90deg)}
form button:active{transform:scale(.92)}
#legal{flex:none;padding:10px 16px calc(12px + env(safe-area-inset-bottom));font-size:13px;line-height:1.4;color:var(--gris)}
#legal a{color:inherit}
@media(max-width:520px){#abrir{right:16px;bottom:calc(16px + env(safe-area-inset-bottom));height:52px;padding:0 17px;gap:0;background:#c93a08}#abrir .barras{color:#fff}#abrir span:last-child{max-width:110px;padding-left:11px;overflow:hidden;white-space:nowrap;line-height:1.3;transition:max-width .5s var(--sale),padding .5s var(--sale),opacity .3s}#abrir.corto span:last-child{max-width:0;padding-left:0;opacity:0}#panel{left:0;right:0;top:var(--arriba,0);bottom:auto;width:auto;height:var(--alto,100dvh);border-radius:0}}
@media(max-height:560px){h2{font-size:26px;padding-top:4px}h2 em{font-size:30px}.hero p{padding-bottom:16px}}
@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
`;
  // Crea un elemento: h("button", { id: "x" }, "texto", otroElemento)
  function h(etiqueta, atributos = {}, ...hijos) {
    const e = document.createElement(etiqueta);
    for (const [k, v] of Object.entries(atributos)) e.setAttribute(k, v);
    e.append(...hijos);
    return e;
  }
  function icono(trazo) {
    const NS = "http://www.w3.org/2000/svg", svg = document.createElementNS(NS, "svg"), p = document.createElementNS(NS, "path");
    for (const [k, v] of Object.entries({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "aria-hidden": "true" })) svg.setAttribute(k, v);
    p.setAttribute("d", trazo); svg.append(p);
    return svg;
  }
  // La marca del asistente: cuatro barras que se afinan. Se mueven mientras piensa.
  const barras = (clase = "") => h("span", { class: "barras " + clase, "aria-hidden": "true" }, h("i"), h("i"), h("i"), h("i"));
  const conOrden = (e, n) => { e.style.setProperty("--n", n); return e; };

  const caja = h("div", { id: "tg-chat" }), raiz = caja.attachShadow({ mode: "open" });
  const titulo = ["¿Qué", "necesita", "tu"].flatMap((t, n) => [conOrden(h("span", {}, t), n), " "]);
  raiz.append(
    h("style", {}, CSS),
    h("button", { id: "abrir", type: "button", "aria-haspopup": "dialog", "aria-label": "Pregúntanos" }, barras(), h("span", {}, "Pregúntanos")),
    h("section", { id: "panel", class: "inicio", role: "dialog", "aria-label": "Chat con el asistente", hidden: "" },
      h("header", {},
        h("div", { class: "fila" }, barras(), h("b", {}, "Tuned Growth"), h("small", {}, "Asistente de IA"),
          h("button", { id: "cerrar", type: "button", "aria-label": "Cerrar el chat" }, icono("M5 5l14 14M19 5L5 19"))),
        h("div", { class: "hero" }, h("div", {},
          h("h2", {}, ...titulo, conOrden(h("span", {}, h("em", {}, "negocio"), "?"), 3)),
          h("p", {}, "Pregunta por precios y servicios, o pide ver un diseño gratis.")))),
      h("div", { id: "hilo", role: "log" },
        h("div", { id: "ideas" }, ...IDEAS.map((t, n) => conOrden(h("button", { type: "button" }, t, icono(FLECHA)), n)))),
      h("form", {},
        h("input", { "aria-label": "Tu mensaje", placeholder: "Escribe tu pregunta", autocomplete: "off", maxlength: "600", enterkeyhint: "send" }),
        h("button", { "aria-label": "Enviar" }, icono(FLECHA))),
      h("p", { id: "legal" }, "Responde una IA y puede equivocarse. Guardamos el chat para mejorarlo, quitando nombres y teléfonos. No escribas datos de salud ni otros datos delicados. Si dejas tu teléfono, te contactamos. ",
        h("a", { href: "/privacidad.html", target: "_blank" }, "Privacidad"))));
  const $ = (s) => raiz.querySelector(s), panel = $("#panel"), hilo = $("#hilo"), entrada = $("input"), formulario = $("form");
  const mensajes = [];
  // Une las preguntas de una misma charla. Solo vive en esta página: no se guarda nada en el navegador.
  const conversacion = crypto.randomUUID();
  let avisado = false, ocupado = false;

  const bajar = () => hilo.scrollTo({ top: hilo.scrollHeight, behavior: quieto.matches ? "auto" : "smooth" });
  const revisar = () => formulario.classList.toggle("listo", !ocupado && !!entrada.value.trim());
  function poner(e) { hilo.append(e); bajar(); return e; }
  const nota = (...hijos) => poner(h("div", { class: "m nota" }, ...hijos));
  // El texto entra palabra a palabra, pero está completo desde el principio para los lectores de pantalla
  function escribir(burbuja, texto) {
    burbuja.replaceChildren(...texto.split(/(\s+)/).map((t, n) => t.trim() ? conOrden(h("span", { class: "p" }, t), n / 2) : t));
  }
  function sinRespuesta(texto) {
    const a = h("a", { href: document.getElementById("contacto") ? "#contacto" : "/#contacto" }, "formulario de contacto");
    a.addEventListener("click", cerrar);
    nota(texto + " Puedes dejarnos tus datos en el ", a, ".");
  }
  // aviso: solo llega en la vista previa, para enseñar lo que se mandaría por WhatsApp
  function confirmar(aviso) {
    const e = h("div", { class: "nota hecho" }, h("header", {}, icono("M4 12l6 6L20 6"), aviso ? "Así te llegaría a WhatsApp" : "Tus datos ya están con el equipo"));
    if (aviso) {
      const filas = { Nombre: aviso.nombre, Negocio: aviso.negocio, Interés: aviso.interes, Teléfono: aviso.telefono, Resumen: aviso.resumen };
      e.append(h("dl", {}, ...Object.entries(filas).flatMap(([k, v]) => [h("dt", {}, k), h("dd", {}, v)])), h("p", {}, "Vista previa: no se ha enviado nada."));
    } else e.append(h("p", {}, "Te escribimos en menos de un día laborable."));
    poner(e);
  }
  async function enviar(texto) {
    texto = texto.trim();
    if (!texto || ocupado) return;
    ocupado = true; entrada.value = ""; revisar();
    panel.classList.remove("inicio", "entra"); $("#ideas")?.remove();
    $(".fila .barras").classList.add("suena");
    const mio = poner(h("div", { class: "m yo" }, texto));
    const b = poner(h("div", { class: "m ia" }, barras("suena"), h("span", { style: "position:absolute;opacity:0" }, "Escribiendo")));
    mensajes.push({ role: "user", content: texto });
    try {
      const res = await fetch("/api/asistente", { method: "POST", headers: { "content-type": "application/json" }, signal: AbortSignal.timeout(40000), body: JSON.stringify({ mensajes: mensajes.slice(-29), avisado, conversacion }) });
      const r = await res.json();
      if (!res.ok) throw r.error;
      escribir(b, r.texto); mensajes.push({ role: "assistant", content: r.texto });
      if (r.avisado) { avisado = true; confirmar(r.aviso); }
    } catch (e) {
      b.remove(); mio.remove(); mensajes.pop(); entrada.value = texto;
      if (e === "limite") nota("Vas muy rápido. Espera un minuto y vuelve a enviarlo.");
      else sinRespuesta(e === "agotado" ? "Hoy ya no puedo contestar más preguntas." : "Ahora mismo no puedo contestar.");
    } finally {
      ocupado = false; revisar(); bajar();
      $(".fila .barras").classList.remove("suena");
    }
  }
  // La ventana crece desde el botón; en el móvil sube desde abajo
  function mover(alReves) {
    const cerrada = movil.matches ? { transform: "translateY(100%)" } : { clipPath: "inset(calc(100% - 56px) 0 0 calc(100% - 170px) round 4px)", transform: "translateY(0)" };
    const abierta = movil.matches ? { transform: "none" } : { clipPath: "inset(-90px round 4px)", transform: "translateY(0)" };
    return panel.animate(alReves ? [abierta, cerrada] : [cerrada, abierta],
      { duration: quieto.matches ? 0 : alReves ? 260 : 620, easing: alReves ? "cubic-bezier(.5,0,.75,0)" : "cubic-bezier(.16,1,.3,1)" });
  }
  // En el móvil, el teclado tapa la parte de abajo: la ventana se ajusta a lo que queda a la vista
  function ajustar() {
    const v = window.visualViewport;
    if (!v) return;
    panel.style.setProperty("--alto", v.height + "px"); panel.style.setProperty("--arriba", v.offsetTop + "px");
  }
  window.visualViewport?.addEventListener("resize", ajustar);
  window.visualViewport?.addEventListener("scroll", ajustar);
  function abrir() {
    ajustar(); panel.hidden = false; $("#abrir").hidden = true;
    panel.classList.toggle("entra", panel.classList.contains("inicio"));
    mover(false);
    // En el móvil no se abre el teclado de golpe, para que se vean las preguntas
    (movil.matches ? $("#cerrar") : entrada).focus({ preventScroll: true });
  }
  async function cerrar() {
    if (panel.hidden) return;
    await mover(true).finished.catch(() => {});
    panel.hidden = true; $("#abrir").hidden = false;
    $("#abrir").focus({ preventScroll: true });
  }
  $("#ideas").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) enviar(b.textContent); });
  formulario.addEventListener("submit", (e) => { e.preventDefault(); enviar(entrada.value); });
  entrada.addEventListener("input", revisar);
  $("#abrir").addEventListener("click", abrir);
  // En el móvil, al principio de la página el botón es solo el icono, para no tapar la animación
  const encoger = () => $("#abrir").classList.toggle("corto", scrollY < 300);
  addEventListener("scroll", encoger, { passive: true });
  encoger();
  $("#cerrar").addEventListener("click", cerrar);
  raiz.addEventListener("keydown", (e) => { if (e.key === "Escape") cerrar(); });
  document.body.append(caja);
})();
