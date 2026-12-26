"""Genera contenedor.json, la configuración de GTM. Uso: python3 generar.py
Luego en GTM: Administrar > Importar contenedor > Sobrescribir, y publicar."""
import json
from pathlib import Path
GA4, META, POSTHOG = "G-8Q4X7W59Y3", "2704389559996458", "phc_rvPYU9WzaGsPVSTVwQMzdiV333BqZ2pwRGomM2tDfksM"
IDS = dict(accountId="6263026192", containerId="202908372")
INICIO = "2147479573"  # activador propio de GTM «Initialization - All Pages»
t = lambda k, v, tipo="TEMPLATE": dict(type=tipo, key=k, value=v)
def var(i, n): return dict(IDS, variableId=str(i), name=f"DLV - {n}", type="v", parameter=[t("dataLayerVersion", "2", "INTEGER"), t("setDefaultValue", "false", "BOOLEAN"), t("name", n)])
def cond(tipo, a, b, no=False): return dict(type=tipo, parameter=[t("arg0", a), t("arg1", b)] + ([t("negate", "true", "BOOLEAN")] if no else []))
def activador(i, n, ev, *f): return dict(IDS, triggerId=str(i), name=n, type="CUSTOM_EVENT", customEventFilter=[cond("MATCH_REGEX", "{{_event}}", ev)], **({"filter": list(f)} if f else {}))
def etiqueta(i, n, tipo, par, act, permiso=None, una="ONCE_PER_EVENT"):
    c = dict(consentStatus="NEEDED", consentType=dict(type="LIST", list=[dict(type="TEMPLATE", value=permiso)])) if permiso else dict(consentStatus="NOT_NEEDED")
    return dict(IDS, tagId=str(i), name=n, type=tipo, parameter=par, firingTriggerId=[str(act)], tagFiringOption=una, monitoringMetadata=dict(type="MAP"), consentSettings=c)
html = lambda js: [t("html", f"<script>\n{js}\n</script>"), t("supportDocumentWrite", "false", "BOOLEAN")]
def ga4(nombre, **p): return [t("sendEcommerceData", "false", "BOOLEAN"), t("eventName", nombre), t("measurementIdOverride", GA4), dict(type="LIST", key="eventSettingsTable", list=[dict(type="MAP", map=[t("parameter", k), t("parameterValue", v)]) for k, v in p.items()])]
# Los informes de clientes no salen hacia Google ni Meta: su dirección lleva el nombre del negocio
PUBLICA = cond("STARTS_WITH", "{{Page Path}}", "/informes/", no=True)
ANA, PUB = cond("EQUALS", "{{DLV - analitica}}", "true"), cond("EQUALS", "{{DLV - publicidad}}", "true")
LEAD = "^(formulario_enviado|peticion_web_peluqueria)$"
LOADER = Path(__file__).with_name("posthog-loader.js").read_text().strip()
PH = LOADER + f"""
posthog.init('{POSTHOG}', {{api_host: 'https://eu.i.posthog.com', ui_host: 'https://eu.posthog.com', defaults: '2026-08-30', cookieless_mode: 'on_reject', session_recording: {{maskAllInputs: true}}}});"""
FB = f"""!function(f,b,e,v,n,t,s){{if(f.fbq)return;n=f.fbq=function(){{n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)}};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('set', 'autoConfig', false, '{META}');
fbq('init', '{META}');
fbq('track', 'PageView');"""
v = dict(path="accounts/6263026192/containers/202908372/versions/0", **IDS, containerVersionId="0",
    container=dict(IDS, path="accounts/6263026192/containers/202908372", name="tunedgrowth.com", publicId="GTM-5MSRQ4T3", usageContext=["WEB"]),
    builtInVariable=[dict(IDS, type=a, name=b) for a, b in (("PAGE_URL", "Page URL"), ("PAGE_HOSTNAME", "Page Hostname"), ("PAGE_PATH", "Page Path"), ("REFERRER", "Referrer"), ("EVENT", "Event"))],
    variable=[var(1, "analitica"), var(2, "publicidad"), var(3, "paso")],
    trigger=[activador(11, "Consentimiento - cualquier cambio", "^consentimiento$"),
             activador(12, "Consentimiento - analítica aceptada", "^consentimiento$", ANA, PUBLICA),
             activador(13, "Consentimiento - publicidad aceptada", "^consentimiento$", PUB, PUBLICA),
             activador(14, "Contacto enviado - analítica", LEAD, ANA, PUBLICA),
             activador(15, "Contacto enviado - publicidad", LEAD, PUB, PUBLICA),
             activador(16, "Paso del formulario - analítica", "^peluqueria_paso$", ANA, PUBLICA),
             activador(17, "Eventos de formularios", "^(formulario_enviado|peticion_web_peluqueria|peluqueria_paso)$")],
    tag=[etiqueta(21, "PostHog - base", "html", html(PH), INICIO, una="ONCE_PER_LOAD"),
         etiqueta(22, "PostHog - consentimiento", "html", html("window.posthog && posthog[{{DLV - analitica}} ? 'opt_in_capturing' : 'opt_out_capturing']();"), 11),
         etiqueta(23, "PostHog - eventos", "html", html("window.posthog && posthog.capture({{Event}}, {{Event}} === 'peluqueria_paso' ? {paso: {{DLV - paso}}} : {pagina: {{Page Path}}});"), 17),
         etiqueta(24, "GA4 - base", "googtag", [t("tagId", GA4)], 12, "analytics_storage", "ONCE_PER_LOAD"),
         etiqueta(25, "GA4 - generate_lead", "gaawe", ga4("generate_lead", formulario="{{Event}}"), 14, "analytics_storage"),
         etiqueta(26, "GA4 - peluqueria_paso", "gaawe", ga4("peluqueria_paso", paso="{{DLV - paso}}"), 16, "analytics_storage"),
         etiqueta(27, "Meta - base", "html", html(FB), 13, "ad_storage", "ONCE_PER_LOAD"),
         etiqueta(28, "Meta - Lead", "html", html("window.fbq && fbq('track', 'Lead', {content_name: {{Event}}});"), 15, "ad_storage")])
Path(__file__).with_name("contenedor.json").write_text(json.dumps(dict(exportFormatVersion=2, exportTime="2026-12-23 10:00:00", containerVersion=v), ensure_ascii=False, indent=1))
