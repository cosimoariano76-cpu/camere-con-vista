// Camere con vista – la community di App Utili PRO Gratis
// © 2026 Cosimo Ariano. Tutti i diritti riservati.
// Cloudflare Worker + database D1 (binding "DB") + segreto ADMIN_KEY.

const FRONT = (
  "<!DOCTYPE html>\n<html lang=\"it\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width" +
  "=device-width, initial-scale=1.0, viewport-fit=cover\">\n<title>Camere con vista</title>\n<meta name=\"descrip" +
  "tion\" content=\"Camere con vista: la community di App Utili PRO Gratis. Senza algoritmi, senza pubblicità, se" +
  "nza registrazione.\">\n<meta name=\"theme-color\" content=\"#4A6B5D\">\n<meta name=\"apple-mobile-web-app-capa" +
  "ble\" content=\"yes\">\n<meta name=\"mobile-web-app-capable\" content=\"yes\">\n<meta name=\"apple-mobile-web-" +
  "app-title\" content=\"Camere\">\n<meta name=\"apple-mobile-web-app-status-bar-style\" content=\"default\">\n<l" +
  "ink rel=\"manifest\" href=\"/manifest.json\">\n<link rel=\"icon\" type=\"image/png\" sizes=\"64x64\" href=\"/f" +
  "avicon.png\">\n<link rel=\"apple-touch-icon\" sizes=\"180x180\" href=\"/apple-touch-icon.png\">\n<style>\n:roo" +
  "t {\n  --bg: #F7F4EF;\n  --surface: #FFFFFF;\n  --surface-soft: #EFECE6;\n  --primary: #4A6B5D;\n  --primary-d" +
  "ark: #34524a;\n  --primary-light: #E3EBE7;\n  --accent: #C86D51;\n  --accent-hover: #B35B40;\n  --text: #2C2A2" +
  "9;\n  --muted: #6E6A66;\n  --border: #E2DDD5;\n  --danger: #C94A4A;\n  --radius: 16px;\n}\n* { box-sizing: bor" +
  "der-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }\nhtml { scroll-behavior: smooth; }" +
  "\nbody {\n  font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif" +
  ";\n  background: var(--bg);\n  color: var(--text);\n  line-height: 1.5;\n  min-height: 100vh;\n  display: flex" +
  ";\n  flex-direction: column;\n}\n.app-container {\n  max-width: 720px;\n  width: 100%;\n  margin: 0 auto;\n  p" +
  "adding: 14px 16px 40px;\n  flex: 1;\n}\n\n/* TESTATA: condividi a sinistra, logo al centro, info a destra */\n" +
  "header { text-align: center; padding-bottom: 12px; border-bottom: 1px solid var(--border); margin-bottom: 14px" +
  "; }\n.head-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }\n.a" +
  "pp-logo { width: 58px; height: 58px; border-radius: 14px; box-shadow: 0 3px 10px rgba(28, 43, 34, 0.22); displ" +
  "ay: block; }\n.btn-head {\n  width: 38px; height: 38px; border-radius: 50%;\n  background: #fff; color: var(--" +
  "primary);\n  border: 1.5px solid var(--border);\n  cursor: pointer; display: flex; align-items: center; justif" +
  "y-content: center;\n  box-shadow: 0 2px 6px rgba(28, 43, 34, 0.12); padding: 0;\n}\n.btn-head:hover { backgrou" +
  "nd: var(--primary-light); }\n.btn-info-head { font-family: Georgia, serif; font-style: italic; font-weight: 80" +
  "0; font-size: 1.25rem; }\nheader h1 { font-size: 1.55rem; font-weight: 800; color: var(--primary); letter-spac" +
  "ing: -0.4px; }\n.sub { font-size: 0.88rem; color: var(--muted); margin-top: 2px; }\n.head-actions { display: f" +
  "lex; justify-content: center; gap: 8px; margin-top: 12px; flex-wrap: wrap; }\n.hub-btn {\n  background: var(--" +
  "surface); border: 1px solid var(--border); color: var(--text);\n  padding: 7px 12px; border-radius: 20px; font" +
  "-size: 0.8rem; font-weight: 600;\n  text-decoration: none; display: inline-flex; align-items: center; gap: 4px" +
  "; white-space: nowrap;\n}\n.hub-btn:hover { background: var(--surface-soft); }\n.user-btn {\n  background: var" +
  "(--primary-light); color: var(--primary); border: none;\n  padding: 7px 14px; border-radius: 20px; font-size: " +
  "0.82rem; font-weight: 700; cursor: pointer; white-space: nowrap;\n}\n.user-btn.admin-active { background: #FDE" +
  "CEC; color: var(--danger); border: 1px solid #F5C2C2; }\n.install-btn {\n  background: var(--accent); color: #" +
  "fff; border: none; padding: 7px 14px; border-radius: 20px;\n  font-size: 0.8rem; font-weight: 700; cursor: poi" +
  "nter; white-space: nowrap; display: none;\n}\n\n/* BARRA ADMIN */\n.admin-bar {\n  display: none; background: " +
  "#FFF5F5; border: 1px solid #F5C2C2; border-radius: 12px;\n  padding: 10px 12px; margin-bottom: 14px; align-ite" +
  "ms: center; justify-content: space-between;\n  gap: 8px; font-size: 0.84rem; color: var(--danger); flex-wrap: " +
  "wrap;\n}\n.admin-bar.visible { display: flex; }\n.admin-btns { display: flex; gap: 6px; flex-wrap: wrap; }\n.s" +
  "mall-btn {\n  background: var(--danger); color: #fff; border: none; padding: 6px 10px; border-radius: 8px;\n  " +
  "font-size: 0.78rem; font-weight: 700; cursor: pointer;\n}\n\n/* CAMERE */\n.section-label {\n  font-size: 0.74" +
  "rem; text-transform: uppercase; letter-spacing: 0.6px; color: var(--muted);\n  font-weight: 700; margin-bottom" +
  ": 8px; display: flex; justify-content: space-between; align-items: center;\n}\n.camere-wrapper { position: rel" +
  "ative; margin-bottom: 12px; }\n.camere-scroll {\n  display: flex; gap: 8px; overflow-x: auto; padding: 2px 40p" +
  "x 6px 2px;\n  scrollbar-width: none; scroll-behavior: smooth;\n}\n.camere-scroll::-webkit-scrollbar { display:" +
  " none; }\n.scroll-hint {\n  position: absolute; right: 0; top: 0; bottom: 6px; width: 50px;\n  background: lin" +
  "ear-gradient(to right, rgba(247,244,239,0), var(--bg) 70%);\n  display: flex; align-items: center; justify-con" +
  "tent: flex-end; padding-right: 2px;\n  cursor: pointer; transition: opacity 0.25s;\n}\n.scroll-hint.hidden { o" +
  "pacity: 0; pointer-events: none; }\n.scroll-hint span {\n  width: 28px; height: 28px; border-radius: 50%; back" +
  "ground: var(--surface); border: 1px solid var(--border);\n  color: var(--primary); font-weight: 800; font-size" +
  ": 1.1rem; display: flex; align-items: center; justify-content: center;\n  box-shadow: 0 2px 6px rgba(0,0,0,0.1" +
  ");\n}\n.camera-pill {\n  background: var(--surface); border: 1.5px solid var(--border); border-radius: 14px;\n" +
  "  padding: 10px 14px; font-size: 0.9rem; font-weight: 600; color: var(--text); cursor: pointer;\n  white-space" +
  ": nowrap; display: inline-flex; align-items: center; gap: 6px; flex-shrink: 0; transition: all 0.15s;\n}\n.cam" +
  "era-pill.active { background: var(--primary); color: #fff; border-color: var(--primary); box-shadow: 0 3px 10p" +
  "x rgba(74,107,93,0.25); }\n\n/* VISTE */\n.viste-panel { background: var(--surface); border: 1px solid var(--b" +
  "order); border-radius: var(--radius); padding: 12px; margin-bottom: 14px; }\n.viste-grid { display: flex; flex" +
  "-wrap: wrap; gap: 8px; }\n.vista-btn {\n  background: var(--surface-soft); border: 1.5px solid transparent; bo" +
  "rder-radius: 12px; padding: 9px 13px;\n  font-size: 0.86rem; font-weight: 600; color: var(--text); cursor: poi" +
  "nter; display: inline-flex; align-items: center; gap: 6px;\n}\n.vista-btn.active { background: var(--primary-l" +
  "ight); color: var(--primary); border-color: var(--primary); }\n.vista-count { background: rgba(0,0,0,0.07); pa" +
  "dding: 1px 7px; border-radius: 10px; font-size: 0.74rem; }\n.back-row { margin: 10px 0 0; }\n.btn-back {\n  ba" +
  "ckground: transparent; border: none; color: var(--primary); font-weight: 700; font-size: 0.88rem;\n  cursor: p" +
  "ointer; padding: 4px 0;\n}\n.nota-camera {\n  background: #FFF8EC; border: 1px solid #F1DDB4; color: #6b5420; " +
  "border-radius: 12px;\n  padding: 10px 12px; font-size: 0.84rem; margin-bottom: 14px;\n}\n.nota-camera ol { pad" +
  "ding-left: 18px; margin-top: 4px; }\n\n/* BARRA RICERCA */\n.toolbar { display: flex; gap: 8px; margin-bottom:" +
  " 14px; }\n.search-input {\n  flex: 1; min-width: 0; background: var(--surface); border: 1px solid var(--border" +
  "); border-radius: 12px;\n  padding: 10px 14px; font-size: 0.9rem; color: var(--text); outline: none;\n}\n.sear" +
  "ch-input:focus { border-color: var(--primary); }\n.new-btn {\n  background: var(--accent); color: #fff; border" +
  ": none; border-radius: 12px; padding: 10px 14px;\n  font-size: 0.88rem; font-weight: 700; cursor: pointer; whi" +
  "te-space: nowrap;\n}\n.new-btn:hover { background: var(--accent-hover); }\n\n/* LISTA SCORCI */\n.scorci-list " +
  "{ display: flex; flex-direction: column; gap: 10px; }\n.scorcio-card {\n  background: var(--surface); border: " +
  "1px solid var(--border); border-radius: var(--radius);\n  padding: 14px 16px; cursor: pointer; transition: bor" +
  "der-color 0.15s;\n}\n.scorcio-card:hover { border-color: var(--primary); }\n.scorcio-meta { display: flex; ali" +
  "gn-items: center; justify-content: space-between; gap: 8px; font-size: 0.75rem; color: var(--muted); margin-bo" +
  "ttom: 6px; }\n.badge-loc { background: var(--surface-soft); padding: 2px 8px; border-radius: 8px; font-weight:" +
  " 600; color: var(--primary); }\n.scorcio-title { font-size: 1rem; font-weight: 700; margin-bottom: 6px; word-w" +
  "rap: break-word; }\n.scorcio-preview {\n  font-size: 0.85rem; color: var(--muted); display: -webkit-box; -webk" +
  "it-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;\n}\n.scorcio-footer { margin-top: 10px; padd" +
  "ing-top: 8px; border-top: 1px solid var(--surface-soft); font-size: 0.78rem; color: var(--muted); display: fle" +
  "x; justify-content: space-between; gap: 8px; }\n.empty-state {\n  text-align: center; padding: 30px 16px; colo" +
  "r: var(--muted); background: var(--surface);\n  border-radius: var(--radius); border: 1px dashed var(--border)" +
  ";\n}\n.loading { text-align: center; color: var(--muted); padding: 24px 0; font-size: 0.9rem; }\n\n/* SCORCIO " +
  "*/\n.thread-header { background: var(--surface); border: 1px solid var(--border); border-radius: var(--radius)" +
  "; padding: 14px 16px; margin-bottom: 14px; }\n.thread-title { font-size: 1.1rem; font-weight: 700; margin-top:" +
  " 6px; word-wrap: break-word; }\n.messages-list { display: flex; flex-direction: column; gap: 10px; margin-bott" +
  "om: 16px; }\n.msg-card { background: var(--surface); border: 1px solid var(--border); border-radius: 14px; pad" +
  "ding: 12px 14px; }\n.msg-top { display: flex; justify-content: space-between; align-items: center; margin-bott" +
  "om: 6px; font-size: 0.8rem; gap: 8px; }\n.msg-author { font-weight: 700; color: var(--primary); word-break: br" +
  "eak-word; }\n.owner-badge { color: var(--accent); font-weight: 800; }\n.msg-time { color: var(--muted); white-" +
  "space: nowrap; }\n.msg-body { font-size: 0.93rem; white-space: pre-wrap; word-wrap: break-word; margin-bottom:" +
  " 8px; }\n.msg-actions { display: flex; justify-content: flex-end; gap: 8px; flex-wrap: wrap; }\n.act-btn { bac" +
  "kground: var(--surface-soft); border: none; border-radius: 10px; padding: 5px 10px; font-size: 0.78rem; font-w" +
  "eight: 600; color: var(--text); cursor: pointer; }\n.act-btn.voted { background: var(--primary-light); color: " +
  "var(--primary); }\n.act-btn.report { color: var(--muted); }\n.del-btn { background: #FDECEC; color: var(--dang" +
  "er); border: 1px solid #F5C2C2; border-radius: 8px; padding: 4px 8px; font-size: 0.75rem; font-weight: 700; cu" +
  "rsor: pointer; }\n.reply-box { background: var(--surface); border: 1px solid var(--border); border-radius: var" +
  "(--radius); padding: 12px; display: flex; flex-direction: column; gap: 8px; }\n.reply-box textarea { width: 10" +
  "0%; border: 1px solid var(--border); border-radius: 10px; padding: 10px; font-family: inherit; font-size: 0.92" +
  "rem; resize: vertical; min-height: 80px; outline: none; }\n.reply-box textarea:focus { border-color: var(--pri" +
  "mary); }\n.send-btn { align-self: flex-end; background: var(--primary); color: #fff; border: none; border-radi" +
  "us: 10px; padding: 9px 18px; font-size: 0.9rem; font-weight: 700; cursor: pointer; }\n.send-btn:disabled { opa" +
  "city: 0.6; }\n.back-bottom-wrap { margin: 16px 0 6px; }\n.back-camere-big {\n  width: 100%; background: var(--" +
  "surface-soft); border: 1.5px solid var(--border); border-radius: 14px;\n  padding: 13px 18px; font-size: 0.96r" +
  "em; font-weight: 700; color: var(--primary); cursor: pointer;\n  display: flex; align-items: center; justify-c" +
  "ontent: center; gap: 8px; transition: all 0.15s;\n}\n.back-camere-big:hover { background: var(--primary-light)" +
  "; border-color: var(--primary); }\n\n/* FINESTRE */\n.modal-overlay {\n  display: none; position: fixed; inset" +
  ": 0; background: rgba(0,0,0,0.5); z-index: 9999; padding: 15px;\n  overflow-y: auto; align-items: flex-start; " +
  "justify-content: center;\n}\n.modal-overlay.aperto { display: flex; }\n.modal-box {\n  position: relative; bac" +
  "kground: #fff; max-width: 520px; width: 100%; border-radius: 16px;\n  padding: 22px 20px 20px; margin: 16px au" +
  "to; box-shadow: 0 12px 30px rgba(0,0,0,0.25);\n  border-top: 5px solid var(--primary); line-height: 1.55; font" +
  "-size: 0.94rem;\n}\n.btn-close-modal {\n  position: sticky; top: 0; float: right; width: 36px; height: 36px; b" +
  "order-radius: 50%;\n  background: var(--primary); color: #fff; border: 2px solid #fff; font-size: 1.2rem; font" +
  "-weight: 800;\n  cursor: pointer; display: flex; align-items: center; justify-content: center; margin: 0 0 6px" +
  " 10px; padding: 0;\n  box-shadow: 0 2px 6px rgba(0,0,0,0.25);\n}\n.modal-box h2 { font-size: 1.2rem; color: va" +
  "r(--primary); margin-bottom: 10px; }\n.modal-box h3 { font-size: 1.02rem; color: var(--text); margin: 16px 0 6" +
  "px; }\n.modal-box p { color: #3f3c3a; margin-bottom: 8px; }\n.modal-box ol { padding-left: 20px; color: #3f3c3" +
  "a; }\n.modal-box li { margin-bottom: 3px; }\n.field {\n  width: 100%; border: 1px solid var(--border); border-" +
  "radius: 10px; padding: 10px 12px;\n  font-size: 0.95rem; margin-bottom: 10px; font-family: inherit; background" +
  ": #fff;\n}\n.field:focus { outline: none; border-color: var(--primary); }\n.field-label { display: block; font" +
  "-size: 0.8rem; font-weight: 700; color: var(--muted); margin: 4px 0 4px; }\n.modal-actions { display: flex; ju" +
  "stify-content: flex-end; gap: 8px; margin-top: 8px; flex-wrap: wrap; }\n.btn-ghost { background: var(--surface" +
  "-soft); border: none; padding: 10px 14px; border-radius: 10px; font-weight: 700; cursor: pointer; color: var(-" +
  "-text); }\n.btn-primary { background: var(--primary); color: #fff; border: none; padding: 10px 18px; border-ra" +
  "dius: 10px; font-weight: 700; cursor: pointer; }\n.btn-primary:disabled { opacity: 0.6; }\n.btn-share-action {" +
  "\n  display: flex; align-items: center; justify-content: center; gap: 8px; width: 100%; padding: 13px 16px;\n " +
  " border-radius: 10px; font-weight: 700; font-size: 0.96rem; text-decoration: none; border: none; cursor: point" +
  "er; color: #fff; margin-bottom: 10px;\n}\n.share-native { background: var(--primary); }\n.share-wa { backgroun" +
  "d: #25D366; }\n.share-copy { background: var(--accent); }\n.copy-feedback { display: none; margin-top: 4px; pa" +
  "dding: 10px; background: var(--primary-light); color: var(--primary-dark); border-radius: 8px; font-weight: 70" +
  "0; text-align: center; font-size: 0.9rem; }\n.hint { font-size: 0.8rem; color: var(--muted); margin-bottom: 10" +
  "px; }\n.report-item { border: 1px solid var(--border); border-radius: 12px; padding: 10px 12px; margin-bottom:" +
  " 10px; }\n.report-item .rt { font-size: 0.78rem; color: var(--muted); margin-bottom: 4px; }\n.report-item .rb " +
  "{ font-size: 0.9rem; white-space: pre-wrap; word-wrap: break-word; margin-bottom: 8px; }\n.report-actions { di" +
  "splay: flex; gap: 6px; flex-wrap: wrap; }\n.toast {\n  position: fixed; left: 50%; bottom: 24px; transform: tr" +
  "anslateX(-50%); background: #2C2A29; color: #fff;\n  padding: 11px 16px; border-radius: 12px; font-size: 0.88r" +
  "em; z-index: 10000; max-width: 90%; text-align: center;\n  opacity: 0; pointer-events: none; transition: opaci" +
  "ty 0.25s;\n}\n.toast.show { opacity: 1; }\n\nfooter { text-align: center; padding: 18px 16px 28px; color: var(" +
  "--muted); font-size: 0.76rem; line-height: 1.55; }\nfooter a { color: var(--primary); text-decoration: none; f" +
  "ont-weight: 700; }\n</style>\n</head>\n<body>\n<div class=\"app-container\">\n  <header>\n    <div class=\"hea" +
  "d-top\">\n      <button type=\"button\" class=\"btn-head\" aria-label=\"Condividi\" title=\"Condividi\" onclic" +
  "k=\"apriCondivisione()\">\n        <svg width=\"19\" height=\"19\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=" +
  "\"currentColor\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\">" +
  "\n          <circle cx=\"18\" cy=\"5\" r=\"3\"></circle><circle cx=\"6\" cy=\"12\" r=\"3\"></circle><circle cx" +
  "=\"18\" cy=\"19\" r=\"3\"></circle>\n          <line x1=\"8.59\" y1=\"13.51\" x2=\"15.42\" y2=\"17.49\"></line" +
  "><line x1=\"15.41\" y1=\"6.51\" x2=\"8.59\" y2=\"10.49\"></line>\n        </svg>\n      </button>\n      <img " +
  "class=\"app-logo\" src=\"/logo.png\" alt=\"Logo Camere con vista\" width=\"58\" height=\"58\">\n      <button " +
  "type=\"button\" class=\"btn-head btn-info-head\" aria-label=\"Informazioni\" title=\"Informazioni\" onclick=\"" +
  "apriModal('infoModal')\">i</button>\n    </div>\n    <h1>Camere con vista</h1>\n    <p class=\"sub\">La commun" +
  "ity di App Utili PRO Gratis</p>\n    <div class=\"head-actions\">\n      <a class=\"hub-btn\" href=\"https://a" +
  "pputiliprogratis.pages.dev/\" target=\"_blank\" rel=\"noopener\">🚀 App Utili PRO Gratis</a>\n      <button id=" +
  "\"userBtn\" class=\"user-btn\" type=\"button\" onclick=\"apriModalUtente()\">👤 Entra</button>\n      <button i" +
  "d=\"installBtn\" class=\"install-btn\" type=\"button\" onclick=\"installaApp()\">📲 Installa l'app</button>\n  " +
  "  </div>\n  </header>\n\n  <div id=\"adminBar\" class=\"admin-bar\">\n    <span>🛡️ <strong>Modalità amministra" +
  "tore</strong></span>\n    <div class=\"admin-btns\">\n      <button class=\"small-btn\" type=\"button\" onclic" +
  "k=\"apriNuovaStanza()\">➕ Nuova stanza</button>\n      <button class=\"small-btn\" type=\"button\" onclick=\"a" +
  "priSegnalati()\">🚩 Segnalati <span id=\"nSegnalati\"></span></button>\n      <button class=\"small-btn\" type=" +
  "\"button\" onclick=\"scaricaBackup()\">📥 Backup</button>\n    </div>\n  </div>\n\n  <!-- ELENCO -->\n  <div id" +
  "=\"homeView\">\n    <div class=\"section-label\">\n      <span>Scegli una Camera</span>\n      <span id=\"scro" +
  "llTip\" style=\"font-weight:500; text-transform:none;\">Scorri a destra →</span>\n    </div>\n    <div class=\"" +
  "camere-wrapper\">\n      <div id=\"camereScroll\" class=\"camere-scroll\" onscroll=\"aggiornaIndicatoreScroll(" +
  ")\"></div>\n      <div id=\"scrollHint\" class=\"scroll-hint\" onclick=\"scorriCamereDestra()\" title=\"Altre " +
  "camere a destra\"><span>›</span></div>\n    </div>\n\n    <div id=\"vistePanel\" class=\"viste-panel\" style=\"" +
  "display:none;\">\n      <div class=\"section-label\" style=\"margin-bottom:8px;\"><span id=\"visteTitle\">Affa" +
  "cciati su una Vista</span></div>\n      <div id=\"visteGrid\" class=\"viste-grid\"></div>\n      <div class=\"" +
  "back-row\"><button type=\"button\" class=\"btn-back\" onclick=\"vaiHome()\">← Torna alle camere</button></div>" +
  "\n    </div>\n\n    <div id=\"notaCamera\"></div>\n\n    <div class=\"toolbar\">\n      <input id=\"searchInpu" +
  "t\" class=\"search-input\" type=\"search\" placeholder=\"Cerca negli scorci...\" oninput=\"ricercaDifferita()\"" +
  " autocomplete=\"off\">\n      <button class=\"new-btn\" type=\"button\" onclick=\"apriModalNuovoScorcio()\">+ " +
  "Apri scorcio</button>\n    </div>\n    <div id=\"listaTitolo\" class=\"section-label\" style=\"margin-bottom:8" +
  "px;\"></div>\n    <div id=\"scorciList\" class=\"scorci-list\"></div>\n  </div>\n\n  <!-- SCORCIO -->\n  <div " +
  "id=\"threadView\" style=\"display:none;\">\n    <div class=\"back-row\" style=\"margin:0 0 10px;\"><button typ" +
  "e=\"button\" class=\"btn-back\" onclick=\"indietro()\">← Indietro</button></div>\n    <div id=\"threadHeader\"" +
  " class=\"thread-header\"></div>\n    <div id=\"messagesList\" class=\"messages-list\"></div>\n    <div class=\"" +
  "reply-box\">\n      <textarea id=\"replyInput\" maxlength=\"1500\" placeholder=\"Scrivi il tuo pensiero in que" +
  "sto scorcio...\"></textarea>\n      <button id=\"sendBtn\" class=\"send-btn\" type=\"button\" onclick=\"inviaM" +
  "essaggio()\">Invia messaggio</button>\n    </div>\n    <div class=\"back-bottom-wrap\">\n      <button class=\"" +
  "back-camere-big\" type=\"button\" onclick=\"vaiHome()\"><span>←</span><span>Torna alle camere</span></button>\n" +
  "    </div>\n  </div>\n</div>\n\n<div style=\"text-align:center;margin:18px 0 6px\"><button class=\"btn-ghost\"" +
  " type=\"button\" onclick=\"apriScrivimi()\">✉️ Scrivimi</button></div>\n<footer>\n  © 2026 Cosimo Ariano – Cam" +
  "ere con vista, la community di App Utili PRO Gratis. Tutti i diritti riservati.<br>\n  <a href=\"https://apput" +
  "iliprogratis.pages.dev/\" target=\"_blank\" rel=\"noopener\">← Torna alle App Utili PRO Gratis</a>\n</footer>\n" +
  "\n<!-- INFO -->\n<div id=\"infoModal\" class=\"modal-overlay\" onclick=\"if(event.target===this)chiudiModal('i" +
  "nfoModal')\">\n  <div class=\"modal-box\">\n    <button type=\"button\" class=\"btn-close-modal\" aria-label=\"" +
  "Chiudi\" onclick=\"chiudiModal('infoModal')\">✕</button>\n    <h2>ℹ️ Camere con vista</h2>\n    <p>È la commun" +
  "ity di App Utili PRO Gratis. Si entra in una Camera, ci si affaccia su una Vista e si apre uno Scorcio, cioè u" +
  "na discussione.</p>\n\n    <h3>🚫 Senza algoritmi</h3>\n    <p>Gli scorci sono in ordine di ultimo messaggio. N" +
  "iente pubblicità, niente registrazione.</p>\n\n    <h3>💬 Domande, dubbi e idee</h3>\n    <p>Per qualsiasi doma" +
  "nda, dubbio o idea sulle app, scrivi nella Camera dell'app interessata: la risposta resta visibile a tutti e a" +
  "iuta anche chi ha lo stesso dubbio, senza dover ripetere le stesse spiegazioni.</p>\n\n    <h3>📜 Regole</h3>\n" +
  "    <ol>\n      <li>Rispetto: niente insulti o attacchi alle persone.</li>\n      <li>Niente razzismo né incit" +
  "amento all'odio.</li>\n      <li>Niente pornografia.</li>\n      <li>Niente dati personali di privati: telefon" +
  "o, indirizzo di casa, dati di altre persone.</li>\n      <li>I messaggi non adatti vengono cancellati.</li>\n " +
  "   </ol>\n\n    <h3>🔒 Privacy</h3>\n    <p>Non ti chiediamo email né dati personali: scegli solo un nickname. " +
  "I messaggi sono pubblici e li vedono tutti, quindi non scrivere dati personali. Se vuoi che un tuo messaggio s" +
  "ia cancellato, tocca «Segnala» sul messaggio oppure scrivimi con il tasto qui sotto.</p>\n    <div class=\"mod" +
  "al-actions\" style=\"justify-content:flex-start\"><button class=\"btn-ghost\" type=\"button\" onclick=\"chiudi" +
  "Modal('infoModal');apriScrivimi()\">✉️ Scrivimi</button></div>\n\n    <h3>✍️ I tuoi messaggi</h3>\n    <p>Scri" +
  "vendo accetti che siano visibili nella community. Restano tuoi.</p>\n\n    <h3>📲 Sul telefono, come un'app</h3" +
  ">\n    <p>Su Android tocca \"Installa l'app\" in alto, se compare. Su iPhone tocca il tasto Condividi del brow" +
  "ser e scegli \"Aggiungi alla schermata Home\".</p>\n\n    <p style=\"margin-top:14px; font-size:0.8rem; text-a" +
  "lign:center; color:var(--muted);\">© 2026 Cosimo Ariano</p>\n  </div>\n</div>\n\n<!-- CONDIVIDI -->\n<div id=\"" +
  "condividiModal\" class=\"modal-overlay\" onclick=\"if(event.target===this)chiudiModal('condividiModal')\">\n  " +
  "<div class=\"modal-box\">\n    <button type=\"button\" class=\"btn-close-modal\" aria-label=\"Chiudi\" onclick" +
  "=\"chiudiModal('condividiModal')\">✕</button>\n    <h2>📤 Condividi Camere con vista</h2>\n    <p>Fai conoscere" +
  " questa community a un amico: è gratuita per tutti.</p>\n    <button type=\"button\" class=\"btn-share-action " +
  "share-native\" onclick=\"condividiNativo()\">📱 Condividi su Social / App del telefono</button>\n    <a id=\"bt" +
  "nWhatsApp\" href=\"#\" target=\"_blank\" rel=\"noopener\" class=\"btn-share-action share-wa\">💬 Condividi su W" +
  "hatsApp</a>\n    <button type=\"button\" class=\"btn-share-action share-copy\" onclick=\"copiaLink()\">📋 Copia" +
  " il link per incollarlo ovunque</button>\n    <div id=\"copyFeedback\" class=\"copy-feedback\">✅ Link copiato!" +
  " Ora puoi incollarlo dove vuoi.</div>\n  </div>\n</div>\n\n<!-- UTENTE -->\n<div id=\"userModal\" class=\"moda" +
  "l-overlay\" onclick=\"if(event.target===this)chiudiModal('userModal')\">\n  <div class=\"modal-box\">\n    <bu" +
  "tton type=\"button\" class=\"btn-close-modal\" aria-label=\"Chiudi\" onclick=\"chiudiModal('userModal')\">✕</b" +
  "utton>\n    <h2 id=\"userTitle\">👤 Il tuo nome nella stanza</h2>\n    <div id=\"userFormWrap\">\n      <p clas" +
  "s=\"hint\">Nessuna email. Scegli un nickname e un PIN di 4-12 caratteri: il PIN protegge il tuo nickname, così" +
  " nessuno può scrivere al posto tuo. Se lo dimentichi dovrai scegliere un altro nickname.</p>\n      <label cla" +
  "ss=\"field-label\" for=\"nickInput\">Nickname</label>\n      <input id=\"nickInput\" class=\"field\" type=\"te" +
  "xt\" maxlength=\"20\" placeholder=\"Es. Marco_84\" autocomplete=\"off\" oninput=\"aggiornaCampoAdmin()\">\n   " +
  "   <div id=\"pinWrap\">\n        <label class=\"field-label\" for=\"pinInput\">PIN</label>\n        <input id=" +
  "\"pinInput\" class=\"field\" type=\"password\" maxlength=\"12\" placeholder=\"4-12 caratteri\" autocomplete=\"" +
  "off\">\n      </div>\n      <div id=\"adminWrap\" style=\"display:none;\">\n        <label class=\"field-label" +
  "\" for=\"adminInput\">Password amministratore</label>\n        <input id=\"adminInput\" class=\"field\" type=\"" +
  "password\" placeholder=\"Password\" autocomplete=\"off\">\n      </div>\n      <div class=\"modal-actions\">\n" +
  "        <button class=\"btn-ghost\" type=\"button\" onclick=\"chiudiModal('userModal')\">Annulla</button>\n   " +
  "     <button id=\"enterBtn\" class=\"btn-primary\" type=\"button\" onclick=\"entra()\">Entra</button>\n      <" +
  "/div>\n    </div>\n    <div id=\"userLoggedWrap\" style=\"display:none;\">\n      <p id=\"userLoggedText\"></p" +
  ">\n      <div class=\"modal-actions\">\n        <button class=\"btn-ghost\" type=\"button\" onclick=\"chiudiMo" +
  "dal('userModal')\">Chiudi</button>\n        <button class=\"btn-primary\" type=\"button\" onclick=\"esci()\">E" +
  "sci</button>\n      </div>\n    </div>\n  </div>\n</div>\n\n<!-- NUOVO SCORCIO -->\n<div id=\"scorcioModal\" c" +
  "lass=\"modal-overlay\" onclick=\"if(event.target===this)chiudiModal('scorcioModal')\">\n  <div class=\"modal-b" +
  "ox\">\n    <button type=\"button\" class=\"btn-close-modal\" aria-label=\"Chiudi\" onclick=\"chiudiModal('scor" +
  "cioModal')\">✕</button>\n    <h2>✏️ Apri un nuovo Scorcio</h2>\n    <label class=\"field-label\" for=\"selCame" +
  "ra\">Camera</label>\n    <select id=\"selCamera\" class=\"field\" onchange=\"aggiornaSelVista()\"></select>\n " +
  "   <label class=\"field-label\" for=\"selVista\">Vista</label>\n    <select id=\"selVista\" class=\"field\"></" +
  "select>\n    <label class=\"field-label\" for=\"titoloInput\">Titolo o domanda</label>\n    <input id=\"titolo" +
  "Input\" class=\"field\" type=\"text\" maxlength=\"110\" placeholder=\"Titolo o domanda dello scorcio...\">\n  " +
  "  <label class=\"field-label\" for=\"primoInput\">Primo messaggio</label>\n    <textarea id=\"primoInput\" cla" +
  "ss=\"field\" maxlength=\"1500\" style=\"min-height:90px;\" placeholder=\"Scrivi il primo messaggio per avviare" +
  " la conversazione...\"></textarea>\n    <div class=\"modal-actions\">\n      <button class=\"btn-ghost\" type=" +
  "\"button\" onclick=\"chiudiModal('scorcioModal')\">Annulla</button>\n      <button id=\"pubBtn\" class=\"btn-p" +
  "rimary\" type=\"button\" onclick=\"creaScorcio()\">Pubblica Scorcio</button>\n    </div>\n  </div>\n</div>\n\n" +
  "<!-- SCRIVIMI -->\n<div id=\"scrivimiModal\" class=\"modal-overlay\" onclick=\"if(event.target===this)chiudiMo" +
  "dal('scrivimiModal')\">\n  <div class=\"modal-box\">\n    <button type=\"button\" class=\"btn-close-modal\" ar" +
  "ia-label=\"Chiudi\" onclick=\"chiudiModal('scrivimiModal')\">✕</button>\n    <h2>✉️ Scrivimi</h2>\n    <form i" +
  "d=\"frmScrivimi\" onsubmit=\"return inviaScrivimi(event)\">\n      <label class=\"field-label\" for=\"smMsg\">" +
  "Il tuo messaggio</label>\n      <textarea id=\"smMsg\" class=\"field\" rows=\"5\" maxlength=\"2000\" required>" +
  "</textarea>\n      <label class=\"field-label\" for=\"smContact\">Come ti rispondo? (facoltativo: email o altr" +
  "o contatto)</label>\n      <input id=\"smContact\" class=\"field\" type=\"text\" maxlength=\"200\" autocomplet" +
  "e=\"off\">\n      <input type=\"text\" id=\"smBot\" tabindex=\"-1\" autocomplete=\"off\" aria-hidden=\"true\" " +
  "style=\"position:absolute;left:-9999px;opacity:0;height:0;width:0\">\n      <p class=\"hint\">Il tuo contatto " +
  "serve solo per risponderti e non viene pubblicato. Se non lo lasci, non potrò risponderti.</p>\n      <div cla" +
  "ss=\"modal-actions\">\n        <button class=\"btn-ghost\" type=\"button\" onclick=\"chiudiModal('scrivimiModa" +
  "l')\">Annulla</button>\n        <button id=\"smBtn\" class=\"btn-primary\" type=\"submit\">Invia</button>\n   " +
  "   </div>\n    </form>\n    <div id=\"smOk\" style=\"display:none;font-weight:700;margin-top:10px\">✅ Grazie! " +
  "Ho ricevuto il tuo messaggio.</div>\n    <div id=\"smErr\" style=\"display:none;color:var(--danger);font-weigh" +
  "t:700;margin-top:10px\">Non sono riuscito a inviare. Riprova tra poco.</div>\n  </div>\n</div>\n\n<!-- NUOVA S" +
  "TANZA (admin) -->\n<div id=\"stanzaModal\" class=\"modal-overlay\" onclick=\"if(event.target===this)chiudiModa" +
  "l('stanzaModal')\">\n  <div class=\"modal-box\">\n    <button type=\"button\" class=\"btn-close-modal\" aria-l" +
  "abel=\"Chiudi\" onclick=\"chiudiModal('stanzaModal')\">✕</button>\n    <h2>➕ Nuova stanza</h2>\n    <p class=\"" +
  "hint\">Scrivi il nome dell'app: la stanza nasce subito con le sue tre viste (Spiega, Migliora, Suggerimenti).<" +
  "/p>\n    <label class=\"field-label\" for=\"stanzaNome\">Nome della stanza</label>\n    <input id=\"stanzaNome" +
  "\" class=\"field\" type=\"text\" maxlength=\"30\" placeholder=\"Es. Preventivo PRO\" autocomplete=\"off\">\n  " +
  "  <label class=\"field-label\" for=\"stanzaIcona\">Emoji (facoltativa)</label>\n    <input id=\"stanzaIcona\" " +
  "class=\"field\" type=\"text\" maxlength=\"6\" placeholder=\"Es. 🧾\" autocomplete=\"off\">\n    <div class=\"mo" +
  "dal-actions\">\n      <button class=\"btn-ghost\" type=\"button\" onclick=\"chiudiModal('stanzaModal')\">Annul" +
  "la</button>\n      <button id=\"stanzaBtn\" class=\"btn-primary\" type=\"button\" onclick=\"creaStanza()\">Cre" +
  "a stanza</button>\n    </div>\n  </div>\n</div>\n\n<!-- SEGNALATI (admin) -->\n<div id=\"segnalatiModal\" clas" +
  "s=\"modal-overlay\" onclick=\"if(event.target===this)chiudiModal('segnalatiModal')\">\n  <div class=\"modal-bo" +
  "x\">\n    <button type=\"button\" class=\"btn-close-modal\" aria-label=\"Chiudi\" onclick=\"chiudiModal('segna" +
  "latiModal')\">✕</button>\n    <h2>🚩 Messaggi segnalati</h2>\n    <div id=\"segnalatiList\"></div>\n  </div>\n<" +
  "/div>\n\n<div id=\"toast\" class=\"toast\"></div>\n\n<script>\nvar struttura = [];\nvar conteggi = {};\nvar us" +
  "er = null;\nvar selCamera = null, selVista = null, currentScorcioId = null;\nvar navCount = 0;\nvar deferredPr" +
  "ompt = null;\nvar timerRicerca = null;\nvar pendingAfterLogin = null;\nvar HUB = 'https://apputiliprogratis.pa" +
  "ges.dev/';\n\nfunction $(id) { return document.getElementById(id); }\nfunction esc(s) {\n  return String(s == " +
  "null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\"/g, '&quot;').rep" +
  "lace(/'/g, '&#39;');\n}\nfunction toast(msg) {\n  var t = $('toast'); t.textContent = msg; t.classList.add('sh" +
  "ow');\n  clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('show'); }, 3200);\n}\n" +
  "function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }\nfunction lsSet(k, v)" +
  " { try { localStorage.setItem(k, v); } catch (e) {} }\nfunction lsDel(k) { try { localStorage.removeItem(k); }" +
  " catch (e) {} }\n\nfunction fmt(ms) {\n  var d = new Date(ms), now = new Date();\n  var hh = ('0' + d.getHours" +
  "()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2);\n  var start = new Date(now.getFullYear(), now.getMont" +
  "h(), now.getDate()).getTime();\n  if (ms >= start) return 'Oggi, ' + hh;\n  if (ms >= start - 86400000) return" +
  " 'Ieri, ' + hh;\n  return ('0' + d.getDate()).slice(-2) + '/' + ('0' + (d.getMonth() + 1)).slice(-2) + '/' + S" +
  "tring(d.getFullYear()).slice(-2);\n}\n\n/* ---------- API ---------- */\nasync function api(path, body) {\n  v" +
  "ar headers = { 'Content-Type': 'application/json' };\n  if (user && user.admin && user.key) headers['X-Admin-K" +
  "ey'] = user.key;\n  var opts = { method: body ? 'POST' : 'GET', headers: headers };\n  if (body) opts.body = J" +
  "SON.stringify(body);\n  var r;\n  try { r = await fetch(path, opts); } catch (e) { throw new Error('Non riesco" +
  " a collegarmi. Riprova tra poco.'); }\n  var d = null;\n  try { d = await r.json(); } catch (e) {}\n  if (!r.o" +
  "k) throw new Error((d && d.error) || 'Qualcosa non ha funzionato. Riprova.');\n  return d;\n}\nfunction creden" +
  "ziali() {\n  if (!user) return {};\n  if (user.admin) return { nick: 'Cosimo' };\n  return { nick: user.nick, " +
  "pin: user.pin };\n}\n\n/* ---------- UTENTE ---------- */\nfunction caricaUtente() {\n  try { user = JSON.pars" +
  "e(lsGet('ccv_user') || 'null'); } catch (e) { user = null; }\n  aggiornaUIUtente();\n}\nfunction aggiornaUIUte" +
  "nte() {\n  var b = $('userBtn'), bar = $('adminBar');\n  if (user && user.admin) {\n    b.textContent = '🛡️ Co" +
  "simo'; b.classList.add('admin-active'); bar.classList.add('visible'); aggiornaSegnalati();\n    if (struttura." +
  "length) renderCamere();\n  } else if (user) {\n    b.textContent = '👤 ' + user.nick; b.classList.remove('admin" +
  "-active'); bar.classList.remove('visible');\n    if (struttura.length) renderCamere();\n  } else {\n    b.text" +
  "Content = '👤 Entra'; b.classList.remove('admin-active'); bar.classList.remove('visible');\n    if (struttura.l" +
  "ength) renderCamere();\n  }\n}\nfunction apriModalUtente() {\n  if (user) {\n    $('userFormWrap').style.displ" +
  "ay = 'none'; $('userLoggedWrap').style.display = 'block';\n    $('userTitle').textContent = user.admin ? '🛡️ A" +
  "mministratore' : '👤 Sei dentro';\n    $('userLoggedText').textContent = user.admin ? 'Sei collegato come Cosim" +
  "o (amministratore).' : 'Stai scrivendo come ' + user.nick + '.';\n  } else {\n    $('userFormWrap').style.disp" +
  "lay = 'block'; $('userLoggedWrap').style.display = 'none';\n    $('userTitle').textContent = '👤 Il tuo nome ne" +
  "lla stanza';\n    $('nickInput').value = ''; $('pinInput').value = ''; $('adminInput').value = '';\n    aggior" +
  "naCampoAdmin();\n  }\n  apriModal('userModal');\n}\nfunction aggiornaCampoAdmin() {\n  var isAdm = $('nickInpu" +
  "t').value.trim().toLowerCase() === 'cosimo';\n  $('adminWrap').style.display = isAdm ? 'block' : 'none';\n  $(" +
  "'pinWrap').style.display = isAdm ? 'none' : 'block';\n}\nasync function entra() {\n  var nick = $('nickInput')" +
  ".value.trim();\n  if (!nick) { toast('Scrivi un nickname per continuare.'); return; }\n  var isAdm = nick.toLo" +
  "werCase() === 'cosimo';\n  var btn = $('enterBtn'); btn.disabled = true;\n  try {\n    if (isAdm) {\n      var" +
  " key = $('adminInput').value;\n      if (!key) { toast('Scrivi la password amministratore.'); btn.disabled = f" +
  "alse; return; }\n      var prev = user; user = { admin: true, nick: 'Cosimo', key: key };\n      try { await a" +
  "pi('/api/admin/verifica'); } catch (e) { user = prev; throw e; }\n      lsSet('ccv_user', JSON.stringify(user)" +
  ");\n    } else {\n      var pin = $('pinInput').value;\n      var res = await api('/api/entra', { nick: nick, " +
  "pin: pin });\n      user = { nick: res.nick, pin: pin };\n      lsSet('ccv_user', JSON.stringify(user));\n    " +
  "}\n    aggiornaUIUtente();\n    chiudiModal('userModal');\n    toast('Benvenuto, ' + user.nick + '!');\n    if" +
  " (currentScorcioId) apriScorcioDati(currentScorcioId);\n    else caricaLista();\n    if (pendingAfterLogin) { " +
  "var fn = pendingAfterLogin; pendingAfterLogin = null; fn(); }\n  } catch (e) { toast(e.message); }\n  btn.disa" +
  "bled = false;\n}\nfunction esci() {\n  user = null; lsDel('ccv_user'); aggiornaUIUtente(); chiudiModal('userMo" +
  "dal');\n  if (currentScorcioId) apriScorcioDati(currentScorcioId); else caricaLista();\n}\n\n/* ---------- FIN" +
  "ESTRE ---------- */\nfunction apriModal(id) { $(id).classList.add('aperto'); }\nfunction chiudiModal(id) { $(i" +
  "d).classList.remove('aperto'); }\ndocument.addEventListener('keydown', function (e) {\n  if (e.key === 'Escape" +
  "') ['infoModal', 'condividiModal', 'userModal', 'scorcioModal', 'segnalatiModal', 'stanzaModal', 'scrivimiModa" +
  "l'].forEach(chiudiModal);\n});\n\n/* ---------- CONDIVISIONE ---------- */\nfunction linkApp() { return locati" +
  "on.origin + '/'; }\nvar TESTO_SHARE = '💬 Entra in Camere con vista, la community di App Utili PRO Gratis: senz" +
  "a algoritmi, senza pubblicità, senza registrazione!';\nfunction apriCondivisione() {\n  $('btnWhatsApp').href " +
  "= 'https://api.whatsapp.com/send?text=' + encodeURIComponent(TESTO_SHARE + ' ' + linkApp());\n  $('copyFeedbac" +
  "k').style.display = 'none';\n  apriModal('condividiModal');\n}\nasync function condividiNativo() {\n  var d = " +
  "{ title: 'Camere con vista', text: TESTO_SHARE, url: linkApp() };\n  if (navigator.share) { try { await naviga" +
  "tor.share(d); } catch (e) {} } else copiaLink();\n}\nfunction copiaLink() {\n  var fb = $('copyFeedback');\n  " +
  "function fallback() {\n    var t = document.createElement('textarea'); t.value = linkApp(); t.style.position =" +
  " 'fixed'; t.style.opacity = '0';\n    document.body.appendChild(t); t.focus(); t.select();\n    try { document" +
  ".execCommand('copy'); fb.style.display = 'block'; } catch (e) { alert('Copia questo link: ' + linkApp()); }\n " +
  "   document.body.removeChild(t);\n  }\n  if (navigator.clipboard && navigator.clipboard.writeText) {\n    navi" +
  "gator.clipboard.writeText(linkApp()).then(function () { fb.style.display = 'block'; }).catch(fallback);\n  } e" +
  "lse fallback();\n}\n\n/* ---------- INSTALLAZIONE ---------- */\nwindow.addEventListener('beforeinstallprompt'" +
  ", function (e) {\n  e.preventDefault(); deferredPrompt = e; $('installBtn').style.display = 'inline-block';\n}" +
  ");\nwindow.addEventListener('appinstalled', function () { $('installBtn').style.display = 'none'; deferredProm" +
  "pt = null; });\nasync function installaApp() {\n  if (!deferredPrompt) return;\n  deferredPrompt.prompt();\n  " +
  "try { await deferredPrompt.userChoice; } catch (e) {}\n  deferredPrompt = null; $('installBtn').style.display " +
  "= 'none';\n}\nif ('serviceWorker' in navigator) { window.addEventListener('load', function () { navigator.serv" +
  "iceWorker.register('/sw.js').catch(function () {}); }); }\n\n/* ---------- STRUTTURA E CAMERE ---------- */\nf" +
  "unction trovaCamera(id) { for (var i = 0; i < struttura.length; i++) if (struttura[i].id === id) return strutt" +
  "ura[i]; return null; }\nfunction trovaVista(cam, vid) { if (!cam) return null; for (var i = 0; i < cam.viste.l" +
  "ength; i++) if (cam.viste[i].id === vid) return cam.viste[i]; return null; }\nfunction nomeLuogo(camId, vId) {" +
  "\n  var c = trovaCamera(camId); if (!c) return '';\n  var v = trovaVista(c, vId);\n  return c.icona + ' ' + c." +
  "nome + (v ? ' › ' + v.nome : '');\n}\nasync function caricaStruttura() {\n  try {\n    var d = await api('/api" +
  "/struttura');\n    struttura = d.camere; conteggi = d.conteggi || {};\n  } catch (e) { toast(e.message); }\n}\n" +
  "function conta(camId, vId) {\n  var tot = 0;\n  for (var k in conteggi) {\n    var p = k.split('|');\n    if (" +
  "p[0] === camId && (!vId || p[1] === vId)) tot += conteggi[k];\n  }\n  return tot;\n}\nfunction renderCamere() " +
  "{\n  var c = $('camereScroll'); c.innerHTML = '';\n  struttura.forEach(function (cam) {\n    var b = document." +
  "createElement('button');\n    b.type = 'button';\n    b.className = 'camera-pill' + (selCamera === cam.id ? ' " +
  "active' : '');\n    b.innerHTML = '<span>' + esc(cam.icona) + '</span><span>' + esc(cam.nome) + '</span>';\n  " +
  "  b.onclick = function () { location.hash = (selCamera === cam.id) ? '#/' : '#/c/' + cam.id; };\n    c.appendC" +
  "hild(b);\n  });\n  if (user && user.admin) {\n    var plus = document.createElement('button');\n    plus.type " +
  "= 'button'; plus.className = 'camera-pill'; plus.title = 'Nuova stanza';\n    plus.innerHTML = '<span>➕</span>" +
  "<span>Nuova</span>';\n    plus.onclick = apriNuovaStanza;\n    c.appendChild(plus);\n  }\n  setTimeout(aggiorn" +
  "aIndicatoreScroll, 60);\n}\nfunction aggiornaIndicatoreScroll() {\n  var el = $('camereScroll'), hint = $('scr" +
  "ollHint'), tip = $('scrollTip');\n  if (!el || !hint) return;\n  var max = el.scrollWidth - el.clientWidth;\n " +
  " if (max <= 8 || el.scrollLeft >= max - 10) { hint.classList.add('hidden'); tip.style.opacity = '0'; }\n  else" +
  " { hint.classList.remove('hidden'); tip.style.opacity = '1'; }\n}\nfunction scorriCamereDestra() { $('camereSc" +
  "roll').scrollBy({ left: 200, behavior: 'smooth' }); }\nwindow.addEventListener('resize', aggiornaIndicatoreScr" +
  "oll);\n\nfunction renderViste() {\n  var cam = trovaCamera(selCamera), panel = $('vistePanel');\n  if (!cam) {" +
  " panel.style.display = 'none'; $('notaCamera').innerHTML = ''; return; }\n  panel.style.display = 'block';\n  " +
  "$('visteTitle').textContent = 'Viste nella camera \"' + cam.nome + '\"';\n  var g = $('visteGrid'); g.innerHTM" +
  "L = '';\n  var all = document.createElement('button');\n  all.type = 'button'; all.className = 'vista-btn' + (" +
  "!selVista ? ' active' : '');\n  all.innerHTML = '<span>Tutte le viste</span><span class=\"vista-count\">' + co" +
  "nta(cam.id) + '</span>';\n  all.onclick = function () { location.hash = '#/c/' + cam.id; };\n  g.appendChild(a" +
  "ll);\n  cam.viste.forEach(function (v) {\n    var b = document.createElement('button');\n    b.type = 'button'" +
  "; b.className = 'vista-btn' + (selVista === v.id ? ' active' : '');\n    b.innerHTML = '<span>' + esc(v.nome) " +
  "+ '</span><span class=\"vista-count\">' + conta(cam.id, v.id) + '</span>';\n    b.onclick = function () { loca" +
  "tion.hash = '#/c/' + cam.id + '/' + v.id; };\n    g.appendChild(b);\n  });\n  var nota = '';\n  if (cam.id ===" +
  " 'libera') {\n    nota = '<div class=\"nota-camera\"><strong>📜 Regole della casa</strong><ol>' +\n      '<li>R" +
  "ispetto: niente insulti o attacchi alle persone.</li>' +\n      '<li>Niente razzismo né incitamento all\\'odio" +
  ".</li>' +\n      '<li>Niente pornografia.</li>' +\n      '<li>Niente dati personali di privati: telefono, indi" +
  "rizzo di casa, dati di altre persone.</li>' +\n      '<li>I messaggi non adatti vengono cancellati.</li></ol><" +
  "/div>';\n  } else if (cam.id === 'ambulanze') {\n    nota = '<div class=\"nota-camera\">🚨 Per un\\'emergenza c" +
  "hiama il <strong>112</strong>: qui non si risponde alle urgenze.</div>';\n  }\n  if (user && user.admin && con" +
  "ta(cam.id) === 0) {\n    nota += '<div class=\"nota-camera\"><button class=\"del-btn\" type=\"button\" onclick" +
  "=\"eliminaStanza(\\'' + cam.id + '\\')\">🗑️ Elimina questa stanza (è vuota)</button></div>';\n  }\n  $('notaCa" +
  "mera').innerHTML = nota;\n}\nvar W3K = 'd26766e4-57d2-4940-b066-4f862fdf3587';\nfunction apriScrivimi() {\n  $" +
  "('frmScrivimi').style.display = 'block'; $('smOk').style.display = 'none'; $('smErr').style.display = 'none';\n" +
  "  $('smMsg').value = ''; $('smContact').value = '';\n  apriModal('scrivimiModal');\n}\nfunction inviaScrivimi(" +
  "e) {\n  e.preventDefault();\n  if ($('smBot').value) return false;\n  var m = $('smMsg').value.trim(); if (!m)" +
  " return false;\n  var b = $('smBtn'); b.disabled = true; b.textContent = 'Invio...'; $('smErr').style.display " +
  "= 'none';\n  fetch('https://api.web3forms.com/submit', {\n    method: 'POST', headers: { 'Content-Type': 'appl" +
  "ication/json', Accept: 'application/json' },\n    body: JSON.stringify({ access_key: W3K, subject: 'Scrivimi -" +
  " Camere con vista', from_name: 'Camere con vista', app: 'Camere con vista', message: m, contatto: $('smContact" +
  "').value.trim() || '(non lasciato)' })\n  }).then(function (r) { return r.json(); }).then(function (j) {\n    " +
  "if (j && j.success) { $('frmScrivimi').style.display = 'none'; $('smOk').style.display = 'block'; } else throw" +
  " 0;\n  }).catch(function () { $('smErr').style.display = 'block'; }).then(function () { b.disabled = false; b." +
  "textContent = 'Invia'; });\n  return false;\n}\nfunction apriNuovaStanza() {\n  if (!(user && user.admin)) ret" +
  "urn;\n  $('stanzaNome').value = ''; $('stanzaIcona').value = '';\n  apriModal('stanzaModal');\n  setTimeout(fu" +
  "nction () { $('stanzaNome').focus(); }, 80);\n}\nasync function creaStanza() {\n  var nome = $('stanzaNome').v" +
  "alue.trim();\n  if (nome.length < 2) { toast('Scrivi il nome della stanza.'); return; }\n  var b = $('stanzaBt" +
  "n'); b.disabled = true;\n  try {\n    var r = await api('/api/admin/stanza/nuova', { nome: nome, icona: $('sta" +
  "nzaIcona').value.trim() });\n    chiudiModal('stanzaModal');\n    await caricaStruttura(); renderCamere();\n  " +
  "  toast('Stanza creata ✅');\n    location.hash = '#/c/' + r.id;\n  } catch (e) { toast(e.message); }\n  b.disa" +
  "bled = false;\n}\nasync function eliminaStanza(id) {\n  var cam = trovaCamera(id);\n  if (!cam || !confirm('Vu" +
  "oi eliminare la stanza \"' + cam.nome + '\"?')) return;\n  try {\n    await api('/api/admin/stanza/elimina', {" +
  " id: id });\n    await caricaStruttura(); vaiHome(); renderCamere();\n    toast('Stanza eliminata');\n  } catc" +
  "h (e) { toast(e.message); }\n}\n\n/* ---------- NAVIGAZIONE ---------- */\nfunction vaiHome() { location.hash " +
  "= '#/'; }\nfunction indietro() {\n  if (navCount > 0) history.back();\n  else if (currentScorcioId && window._" +
  "scorcioCorrente) {\n    var s = window._scorcioCorrente; location.hash = '#/c/' + s.camera + '/' + s.vista;\n " +
  " } else vaiHome();\n}\nwindow.addEventListener('hashchange', function () { navCount++; onRoute(); });\n\nasync" +
  " function onRoute() {\n  var h = location.hash || '#/';\n  var m;\n  selCamera = null; selVista = null;\n  if " +
  "((m = h.match(/^#\\/s\\/(\\d+)$/))) {\n    currentScorcioId = parseInt(m[1], 10);\n    $('homeView').style.dis" +
  "play = 'none'; $('threadView').style.display = 'block';\n    window.scrollTo(0, 0);\n    apriScorcioDati(curre" +
  "ntScorcioId);\n    return;\n  }\n  currentScorcioId = null;\n  if ((m = h.match(/^#\\/c\\/([a-z0-9-]+)(?:\\/([" +
  "a-z0-9-]+))?$/))) {\n    if (trovaCamera(m[1])) {\n      selCamera = m[1];\n      if (m[2] && trovaVista(trova" +
  "Camera(m[1]), m[2])) selVista = m[2];\n    }\n  }\n  $('threadView').style.display = 'none'; $('homeView').sty" +
  "le.display = 'block';\n  renderCamere(); renderViste();\n  caricaLista();\n}\n\n/* ---------- LISTA SCORCI ---" +
  "------- */\nfunction ricercaDifferita() { clearTimeout(timerRicerca); timerRicerca = setTimeout(caricaLista, 2" +
  "80); }\nasync function caricaLista() {\n  var list = $('scorciList');\n  var q = $('searchInput').value.trim()" +
  ";\n  $('listaTitolo').textContent = q ? 'Risultati della ricerca' : (selCamera ? '' : 'Ultimi scorci');\n  lis" +
  "t.innerHTML = '<div class=\"loading\">Caricamento…</div>';\n  try {\n    var url = '/api/scorci?camera=' + enc" +
  "odeURIComponent(selCamera || '') + '&vista=' + encodeURIComponent(selVista || '') + '&q=' + encodeURIComponent" +
  "(q);\n    var d = await api(url);\n    list.innerHTML = '';\n    if (!d.scorci.length) {\n      list.innerHTML" +
  " = '<div class=\"empty-state\">Nessuno scorcio trovato qui.<br>Apri tu il primo con il pulsante <strong>+ Apri" +
  " scorcio</strong>!</div>';\n      return;\n    }\n    d.scorci.forEach(function (s) {\n      var card = docume" +
  "nt.createElement('div');\n      card.className = 'scorcio-card';\n      card.onclick = function () { location." +
  "hash = '#/s/' + s.id; };\n      var prev = s.ult_testo ? esc((s.ult_autore || '') + ': ' + s.ult_testo) : '';\n" +
  "      var del = (user && user.admin) ? '<button class=\"del-btn\" type=\"button\" onclick=\"eliminaScorcio(eve" +
  "nt,' + s.id + ')\">🗑️ Elimina</button>' : '';\n      card.innerHTML =\n        '<div class=\"scorcio-meta\"><s" +
  "pan class=\"badge-loc\">' + esc(nomeLuogo(s.camera, s.vista)) + '</span><span>' + esc(fmt(s.ultimo)) + '</span" +
  "></div>' +\n        '<div class=\"scorcio-title\">' + esc(s.titolo) + '</div>' +\n        '<div class=\"scorci" +
  "o-preview\">' + prev + '</div>' +\n        '<div class=\"scorcio-footer\"><span>💬 ' + s.n + (s.n === 1 ? ' mes" +
  "saggio' : ' messaggi') + '</span>' + del + '</div>';\n      list.appendChild(card);\n    });\n  } catch (e) {\n" +
  "    list.innerHTML = '<div class=\"empty-state\">' + esc(e.message) + '</div>';\n  }\n}\n\n/* ---------- SCORC" +
  "IO ---------- */\nasync function apriScorcioDati(id) {\n  var head = $('threadHeader'), ml = $('messagesList')" +
  ";\n  try {\n    var d = await api('/api/scorcio?id=' + id);\n    if (id !== currentScorcioId) return;\n    win" +
  "dow._scorcioCorrente = d.scorcio;\n    head.innerHTML =\n      '<div class=\"scorcio-meta\" style=\"margin-bot" +
  "tom:0;\"><span class=\"badge-loc\">' + esc(nomeLuogo(d.scorcio.camera, d.scorcio.vista)) + '</span>' +\n      " +
  "'<span>Aperto da <strong>' + esc(d.scorcio.autore) + '</strong></span></div>' +\n      '<div class=\"thread-ti" +
  "tle\">' + esc(d.scorcio.titolo) + '</div>';\n    var votati = [];\n    try { votati = JSON.parse(lsGet('ccv_vo" +
  "tati') || '[]'); } catch (e) {}\n    ml.innerHTML = '';\n    d.messaggi.forEach(function (m) {\n      var vote" +
  "d = votati.indexOf(m.id) !== -1;\n      var owner = m.autore === 'Cosimo' ? ' <span class=\"owner-badge\" titl" +
  "e=\"Creatore della community\">✔</span>' : '';\n      var del = (user && user.admin) ? '<button class=\"del-bt" +
  "n\" type=\"button\" onclick=\"eliminaMessaggio(' + m.id + ')\">🗑️ Elimina' + (m.segnalato ? ' (🚩' + m.segnalat" +
  "o + ')' : '') + '</button>' : '';\n      var div = document.createElement('div');\n      div.className = 'msg-" +
  "card';\n      div.innerHTML =\n        '<div class=\"msg-top\"><span class=\"msg-author\">' + esc(m.autore) + " +
  "owner + '</span><span class=\"msg-time\">' + esc(fmt(m.creato)) + '</span></div>' +\n        '<div class=\"msg" +
  "-body\">' + esc(m.testo) + '</div>' +\n        '<div class=\"msg-actions\">' +\n        '<button class=\"act-b" +
  "tn' + (voted ? ' voted' : '') + '\" type=\"button\" onclick=\"votaUtile(' + m.id + ')\">✨ Utile (' + m.utile +" +
  " ')</button>' +\n        '<button class=\"act-btn report\" type=\"button\" onclick=\"segnala(' + m.id + ')\">🚩" +
  " Segnala</button>' + del + '</div>';\n      ml.appendChild(div);\n    });\n  } catch (e) {\n    head.innerHTML" +
  " = '<div class=\"empty-state\">' + esc(e.message) + '</div>'; ml.innerHTML = '';\n  }\n}\nfunction richiediLog" +
  "in(fn) { pendingAfterLogin = fn; apriModalUtente(); }\n\nasync function inviaMessaggio() {\n  if (!user) { ric" +
  "hiediLogin(inviaMessaggio); return; }\n  var testo = $('replyInput').value.trim();\n  if (!testo) return;\n  v" +
  "ar b = $('sendBtn'); b.disabled = true;\n  try {\n    var body = credenziali(); body.scorcio = currentScorcioI" +
  "d; body.testo = testo;\n    await api('/api/messaggio/nuovo', body);\n    $('replyInput').value = '';\n    awa" +
  "it apriScorcioDati(currentScorcioId);\n    aggiornaConteggi();\n  } catch (e) { toast(e.message); }\n  b.disab" +
  "led = false;\n}\nasync function votaUtile(id) {\n  if (!user) { richiediLogin(function () { votaUtile(id); });" +
  " return; }\n  var votati = [];\n  try { votati = JSON.parse(lsGet('ccv_votati') || '[]'); } catch (e) {}\n  if" +
  " (votati.indexOf(id) !== -1) { toast('Hai già votato questo messaggio.'); return; }\n  try {\n    var body = c" +
  "redenziali(); body.msg = id;\n    await api('/api/utile', body);\n    votati.push(id); lsSet('ccv_votati', JSO" +
  "N.stringify(votati));\n    apriScorcioDati(currentScorcioId);\n  } catch (e) { toast(e.message); }\n}\nasync f" +
  "unction segnala(id) {\n  if (!confirm('Vuoi segnalare questo messaggio?')) return;\n  try { await api('/api/se" +
  "gnala', { msg: id }); toast('Grazie, ho ricevuto la segnalazione.'); } catch (e) { toast(e.message); }\n}\n\n/" +
  "* ---------- NUOVO SCORCIO ---------- */\nfunction apriModalNuovoScorcio() {\n  if (!user) { richiediLogin(apr" +
  "iModalNuovoScorcio); return; }\n  var sc = $('selCamera'); sc.innerHTML = '';\n  struttura.forEach(function (c" +
  ") {\n    var o = document.createElement('option'); o.value = c.id; o.textContent = c.icona + ' ' + c.nome;\n  " +
  "  if (c.id === selCamera) o.selected = true; sc.appendChild(o);\n  });\n  aggiornaSelVista();\n  $('titoloInpu" +
  "t').value = ''; $('primoInput').value = '';\n  apriModal('scorcioModal');\n}\nfunction aggiornaSelVista() {\n " +
  " var cam = trovaCamera($('selCamera').value), sv = $('selVista'); sv.innerHTML = '';\n  if (!cam) return;\n  c" +
  "am.viste.forEach(function (v) {\n    var o = document.createElement('option'); o.value = v.id; o.textContent =" +
  " v.nome;\n    if (v.id === selVista) o.selected = true; sv.appendChild(o);\n  });\n}\nasync function creaScorc" +
  "io() {\n  var titolo = $('titoloInput').value.trim(), testo = $('primoInput').value.trim();\n  if (!titolo || " +
  "!testo) { toast('Inserisci sia il titolo sia il primo messaggio.'); return; }\n  var b = $('pubBtn'); b.disabl" +
  "ed = true;\n  try {\n    var body = credenziali();\n    body.camera = $('selCamera').value; body.vista = $('se" +
  "lVista').value; body.titolo = titolo; body.testo = testo;\n    var r = await api('/api/scorcio/nuovo', body);\n" +
  "    chiudiModal('scorcioModal');\n    aggiornaConteggi();\n    location.hash = '#/s/' + r.id;\n  } catch (e) {" +
  " toast(e.message); }\n  b.disabled = false;\n}\nasync function aggiornaConteggi() {\n  try { var d = await api" +
  "('/api/struttura'); conteggi = d.conteggi || {}; if (!currentScorcioId) renderViste(); } catch (e) {}\n}\n\n/*" +
  " ---------- ADMIN ---------- */\nasync function eliminaScorcio(ev, id) {\n  ev.stopPropagation();\n  if (!conf" +
  "irm('Vuoi eliminare definitivamente questo scorcio?')) return;\n  try { await api('/api/admin/scorcio/elimina'" +
  ", { id: id }); toast('Scorcio eliminato.'); aggiornaConteggi(); caricaLista(); aggiornaSegnalati(); } catch (e" +
  ") { toast(e.message); }\n}\nasync function eliminaMessaggio(id) {\n  if (!confirm('Vuoi eliminare questo messa" +
  "ggio?')) return;\n  try {\n    var r = await api('/api/admin/messaggio/elimina', { id: id });\n    aggiornaCon" +
  "teggi(); aggiornaSegnalati();\n    if (r.scorcioEliminato) vaiHome(); else apriScorcioDati(currentScorcioId);\n" +
  "  } catch (e) { toast(e.message); }\n}\nasync function aggiornaSegnalati() {\n  if (!(user && user.admin)) ret" +
  "urn;\n  try { var d = await api('/api/admin/segnalati'); $('nSegnalati').textContent = d.messaggi.length ? '('" +
  " + d.messaggi.length + ')' : ''; } catch (e) {}\n}\nasync function apriSegnalati() {\n  var box = $('segnalati" +
  "List'); box.innerHTML = '<div class=\"loading\">Caricamento…</div>';\n  apriModal('segnalatiModal');\n  try {\n" +
  "    var d = await api('/api/admin/segnalati');\n    if (!d.messaggi.length) { box.innerHTML = '<p>Nessun messa" +
  "ggio segnalato. 🎉</p>'; return; }\n    box.innerHTML = '';\n    d.messaggi.forEach(function (m) {\n      var d" +
  "iv = document.createElement('div'); div.className = 'report-item';\n      div.innerHTML = '<div class=\"rt\">🚩" +
  " ' + m.segnalato + ' · ' + esc(m.autore) + ' · ' + esc(m.titolo) + '</div>' +\n        '<div class=\"rb\">' + " +
  "esc(m.testo) + '</div>' +\n        '<div class=\"report-actions\">' +\n        '<button class=\"btn-ghost\" ty" +
  "pe=\"button\" onclick=\"chiudiModal(\\'segnalatiModal\\');location.hash=\\'#/s/' + m.scorcio_id + '\\'\">Apri<" +
  "/button>' +\n        '<button class=\"btn-ghost\" type=\"button\" onclick=\"ignoraSegnalazione(' + m.id + ')\"" +
  ">Ignora</button>' +\n        '<button class=\"del-btn\" type=\"button\" onclick=\"eliminaDaSegnalati(' + m.id " +
  "+ ')\">🗑️ Elimina</button></div>';\n      box.appendChild(div);\n    });\n  } catch (e) { box.innerHTML = '<p>" +
  "' + esc(e.message) + '</p>'; }\n}\nasync function ignoraSegnalazione(id) { try { await api('/api/admin/segnala" +
  "zione/azzera', { id: id }); apriSegnalati(); aggiornaSegnalati(); } catch (e) { toast(e.message); } }\nasync f" +
  "unction eliminaDaSegnalati(id) {\n  if (!confirm('Vuoi eliminare questo messaggio?')) return;\n  try { await a" +
  "pi('/api/admin/messaggio/elimina', { id: id }); apriSegnalati(); aggiornaSegnalati(); aggiornaConteggi(); } ca" +
  "tch (e) { toast(e.message); }\n}\nasync function scaricaBackup() {\n  try {\n    var d = await api('/api/admin" +
  "/backup');\n    var blob = new Blob([JSON.stringify(d, null, 2)], { type: 'application/json' });\n    var url " +
  "= URL.createObjectURL(blob); var a = document.createElement('a');\n    a.href = url; a.download = 'backup-came" +
  "re-con-vista-' + new Date().toISOString().slice(0, 10) + '.json';\n    document.body.appendChild(a); a.click()" +
  "; document.body.removeChild(a); URL.revokeObjectURL(url);\n  } catch (e) { toast(e.message); }\n}\n\n/* ------" +
  "---- AVVIO ---------- */\n(async function avvio() {\n  caricaUtente();\n  await caricaStruttura();\n  renderCa" +
  "mere();\n  onRoute();\n})();\n</script>\n</body>\n</html>\n"
);
const ASSETS = {
  "logo": (
  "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" +
  "RU5ErkJggg=="
),
  "favicon": (
  "iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAABgFBMVEVTdWc5WU9FZlru5ND6+PMqS0VLbWByiHXHu5QAAADw2bny7eTPw5qIln" +
  "zw3cNzlIQ9YlVtfGnO1c3Hak6ltap1jIKZp6Csq4q8tpFukX2WppVAXlTly6fGzcVVVVWAjHSOnYLc4NlRd2lOdmjNzbMqTUfJcVYmSkUnS0Qx" +
  "Uklce2t/f3+RkW26xrfPg2fhtJk8WU9BW1F1iXXdqY4eQ0EAVVUAfwAA/wAA//88Wk5fb19Bal9HbmJIbmJNd2lgg3Nigm6RtpHOfWEvUElfgn" +
  "J/n3+etKMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAACVNJaEAAAAgHRSTlP+/v////7+/v4A/v/+/v////////////79//7//f8D//7/ksT+xP+Iu5c5Agf///82Ow7/yAMCAQFD" +
  "EMqMvrc1QAf/wv8I/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKHwBrMAAAMjSURBVH" +
  "japdeHdqJAFAbgKcAAM0jRhBLsJWVNTzabtilb3v+R9jIWBMGM7O8JAs79csVBzyArS8+y3kZjpJzx6E0WQRD8/bCs958oDiOhmCiM0c93WZgB" +
  "36ybERqI1AwHjlIGoZmKARr9gVIAoH7MTDtBeyWxTTa+gWL00PsYMztCeyey2fij94B61ojZobE/YIQ2G1k9ZJ0hM2pQD0JkojO4Bq+DFDVMOn" +
  "i10BmCC9owAwHlL/EENc6EvaDnsNkVWFyF8Bk2SXMggX9umM4WQGqyBTgmAKIMED/pVCbxSRkQFQA54FpN+AFRABDVaB7ONw40qtABOdC4nYcX" +
  "DrRiCyugcJK4uwC3ODYDiBIA/VcDpBpotWQZPAHQsql9eXsJ23rAWGcFLCMBmn622+3PlEpgc+wC6G8BrTwcDuhFewaPi1YtYNQDmgYNtBdJtS" +
  "JgkH4GmAXA+AoojO2bGcCIkU93I5sHLUplNTxlgD2T9TNbg3lQGMtqgHzuZUCL3krglvIawCO1ANXkvL68mF1c0jJAPGUAWpE3hgJAagC6AkgZ" +
  "8EqAtxvwSoBXBeyIIsDzlA4UALz7LeAqADcFcAbgPQDtP4HJcBvA2wBb1gST8/PzCV8Dk4QFGlMEOO24LssSDN3kb/ab4LI4Vgb4OQx3s8TDgM" +
  "VSggP1DjrMXYYNh+t911UFgrwmHg6XrUATSBmIZYH84g0C+T0s70Gvq9zB79UPNA6C/FV1YGOyBoGnAuB1MqCLdwGFsVWAr3HkLbN4C6sjxDW/" +
  "GjjKT8J+V6PdYJku5/k+hd6KQ6sATODTqkmACP4S6PDsDqoO3NCdSmDzJNd2hhe6rQCwf5gkhzWBV3z8FYD1ncFbgB45pbPq0Z1QR1PYNAYiZ4" +
  "qOfYEbR/jH6BqLfsMW9L6Jr5B1whq3INgJrFiucdTsKuhhhK8tWHSdYtHkg9AdgU+zRdf9fErSEO9J6DhMya/5vVz6Pk2PIsG+mEGl+dQX0dH0" +
  "abH0/W7NT3UmROgwXynMCYXJ9NM5lMoOII8nOnJCUzGhg/STR2u9epcr+avjO/V3cHd8tVr+/wPHE2ZxhnPhKAAAAABJRU5ErkJggg=="
),
  "touch": (
  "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"
),
  "i192": (
  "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"
),
  "i512": (
  "iVBORw0KGgoAAAANSUhEUgAAAgAAAAIACAMAAADDpiTIAAABgFBMVEVUdmc5WE9FZlr28+7x2K7t5NBMbWAAAABvlILw3cLIbVFAXlRsh3PTxZ" +
  "upqYiOl3tneWbjzKOSpJDS1su5tI/Gu5SouKxWeWo2VUy4xLY3VU1XeWpXeWo2VUxXeWo1VUyNnIjs6+V4kXrKc1fWlHk3VUxXeWqEi3I2VEzR" +
  "iG00VE1XemrTzKtTVVVWd2rcpYrEy8Pit5xdgXF2jIM0TUuAgIDe4NecqqLZnYLjvaNAQEBccF5TgG3NfWGgn4AAgICYsJ8zZjMzZmZYgGtAgI" +
  "BmZmZidmycsqGgrKXgy59AYFCgn3++x8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA" +
  "AAAAAAAAAAAAAAAADqWwqMAAAAgHRSTlP+/v//////AP///////////////////6/T/67SMW5uMf//////Skr/jv8RjP8EFf//////EgL/////" +
  "BP8T//8C/wUFJwQFDf///xD//wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADMS3/wAABfpSURBVH" +
  "ja7Z0Je6JIF4ULhWhHFBWXaFyTmH3tTHdPT8/y7fv//z0fcaOgCgRkq6pzfeyMJhNi3Zdzz70gklp2MbmePTwMh8Pzc4JIEOfnzuI9PMyu/5ph" +
  "kkgWv/TZyfwQWU+ThaHDwbMIAHyZzIbIV1YxnE2eSgwAki8gBOkBMHlAcvKKh0nZAJg8oOTnawrSYiANAP6K7BfCwGxSBgCeZ8h+gQw8FwzABK" +
  "6vaE84KRCAa6RfeASOAOA6gvabVrfV6/WbzaaOiBXOkvV7vVbXMiNUguv8AXg6kH4n873mI/KYRjz2e4c4OL9+yheA0PSb3V4HaUs7Or2umYEK" +
  "kHStn2m1IPYZRr8VLAXJvEACAP4ROPJb9JGiHCBYBA4I/5EDAF9mAVu3eshNXtGzApIw+5I1ABN+8TdbqPr5OoIWvxScTzIF4Fd+8bcg/UWUAr" +
  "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"
)
};

// Stanze di partenza: vengono scritte nel database la prima volta. Le nuove le crea l'amministratore con il tasto +.
const CAMERE = [
  { id: 'ambulanze', nome: 'Ambulanze PRO', icona: '🚑', ordine: 1 },
  { id: 'orari', nome: 'Orari PRO', icona: '🕒', ordine: 2 },
  { id: 'budget', nome: 'Budget Settimanale PRO', icona: '💶', ordine: 3 },
  { id: 'carburante', nome: 'Carburante PRO', icona: '⛽', ordine: 4 },
  { id: 'valanga', nome: 'Effetto Valanga PRO', icona: '❄️', ordine: 5 },
  { id: 'dividi', nome: 'Dividi Spese PRO', icona: '🤝', ordine: 6 },
  { id: 'percentuale', nome: 'Percentuale PRO', icona: '％', ordine: 7 },
  { id: 'porcellino', nome: 'Porcellino PRO', icona: '🐷', ordine: 8 },
  { id: 'preventivo', nome: 'Preventivo PRO', icona: '🧾', ordine: 9 },
  { id: 'suggerimenti', nome: 'Suggerimenti', icona: '💡', ordine: 1000 },
  { id: 'libera', nome: 'Camera libera', icona: '🪟', ordine: 1001 }
];
const MAX_STANZE = 60;
const VISTE_APP = [
  { id: 'spiega', nome: 'Spiega' },
  { id: 'migliora', nome: 'Migliora' },
  { id: 'suggerimenti', nome: 'Suggerimenti' }
];
const VISTE_SUGG = [
  { id: 'nuove-app', nome: 'Nuove app' },
  { id: 'miglioramenti', nome: 'Miglioramenti' },
  { id: 'problemi', nome: 'Qualcosa non va' }
];
const VISTE_LIBERA = [
  { id: 'chiacchiere', nome: 'Chiacchiere' },
  { id: 'curiosita', nome: 'Curiosità' },
  { id: 'presentazioni', nome: 'Presentazioni' }
];
function viste(id) { return id === 'suggerimenti' ? VISTE_SUGG : id === 'libera' ? VISTE_LIBERA : VISTE_APP; }
// Legge le stanze dal database: ogni stanza nuova ha da sola le tre viste (Spiega, Migliora, Suggerimenti)
async function caricaStanze(env) {
  var r = await env.DB.prepare('SELECT id, nome, icona FROM stanze ORDER BY ordine, rowid').all();
  return (r.results || []).map(function (c) {
    return { id: c.id, nome: c.nome, icona: c.icona, viste: viste(c.id) };
  });
}

const MAX_TITOLO = 110;
const MAX_TESTO = 1000;
const MAX_BODY = 8000;
const RISERVATI = ['cosimo', 'admin', 'amministratore', 'moderatore', 'staff'];
const RE_NICK = /^[A-Za-z0-9_.\-]{3,20}$/;
const RE_LINK = /(https?:|ftp:|www\.|@[a-z0-9_-]+\.[a-z]{2,}|\b[a-z0-9-]{2,}\.(com|it|net|org|io|me|ly|co|eu|info|xyz|app|dev|tv|gl|to|ru|cn|biz|site|online|shop|click|link)\b|t\.me\/|bit\.ly|tinyurl)/i;

let pronto = null;

async function inizializza(env) {
  if (pronto) return pronto;
  pronto = (async function () {
    const q = [
      'CREATE TABLE IF NOT EXISTS utenti (nick TEXT PRIMARY KEY COLLATE NOCASE, salt TEXT NOT NULL, hash TEXT NOT NULL, creato INTEGER NOT NULL)',
      'CREATE TABLE IF NOT EXISTS scorci (id INTEGER PRIMARY KEY AUTOINCREMENT, camera TEXT NOT NULL, vista TEXT NOT NULL, titolo TEXT NOT NULL, autore TEXT NOT NULL, creato INTEGER NOT NULL, ultimo INTEGER NOT NULL, n INTEGER NOT NULL DEFAULT 0)',
      'CREATE TABLE IF NOT EXISTS messaggi (id INTEGER PRIMARY KEY AUTOINCREMENT, scorcio_id INTEGER NOT NULL, autore TEXT NOT NULL, testo TEXT NOT NULL, creato INTEGER NOT NULL, utile INTEGER NOT NULL DEFAULT 0, segnalato INTEGER NOT NULL DEFAULT 0, ip TEXT)',
      'CREATE TABLE IF NOT EXISTS voti (msg_id INTEGER NOT NULL, nick TEXT NOT NULL COLLATE NOCASE, PRIMARY KEY (msg_id, nick))',
      'CREATE TABLE IF NOT EXISTS limiti (k TEXT NOT NULL, t INTEGER NOT NULL)',
      'CREATE INDEX IF NOT EXISTS i_scorci_ultimo ON scorci (ultimo DESC)',
      'CREATE INDEX IF NOT EXISTS i_scorci_cv ON scorci (camera, vista, ultimo DESC)',
      'CREATE INDEX IF NOT EXISTS i_msg_scorcio ON messaggi (scorcio_id, id)',
      'CREATE INDEX IF NOT EXISTS i_limiti_k ON limiti (k, t)',
      'CREATE TABLE IF NOT EXISTS stanze (id TEXT PRIMARY KEY, nome TEXT NOT NULL, icona TEXT NOT NULL, ordine INTEGER NOT NULL)'
    ];
    await env.DB.batch(q.map(function (s) { return env.DB.prepare(s); }));
    var n = await env.DB.prepare('SELECT COUNT(*) AS n FROM stanze').first();
    if (!n || !n.n) {
      await env.DB.batch(CAMERE.map(function (c) {
        return env.DB.prepare('INSERT OR IGNORE INTO stanze (id, nome, icona, ordine) VALUES (?, ?, ?, ?)').bind(c.id, c.nome, c.icona, c.ordine);
      }));
    }
  })();
  try { await pronto; } catch (e) { pronto = null; throw e; }
  return pronto;
}

/* ---------- utilità ---------- */
function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }
  });
}
class Errore extends Error { constructor(msg, status) { super(msg); this.status = status || 400; } }

function hex(buf) { return Array.from(new Uint8Array(buf)).map(function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); }
async function sha256(s) { return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))); }
function saleCasuale() { var a = new Uint8Array(16); crypto.getRandomValues(a); return hex(a); }
function uguali(a, b) {
  a = String(a); b = String(b);
  var r = a.length ^ b.length;
  var n = Math.max(a.length, b.length);
  for (var i = 0; i < n; i++) r |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  return r === 0;
}
async function ipHash(request) {
  var ip = request.headers.get('CF-Connecting-IP') || 'x';
  return (await sha256('ccv|' + ip)).slice(0, 16);
}
// Limite: massimo "max" azioni con la stessa chiave nella finestra "ms". Restituisce true se permesso.
async function limite(env, k, max, ms) {
  var now = Date.now();
  var r = await env.DB.prepare('SELECT COUNT(*) AS c FROM limiti WHERE k = ? AND t > ?').bind(k, now - ms).first();
  if (r && r.c >= max) return false;
  await env.DB.prepare('INSERT INTO limiti (k, t) VALUES (?, ?)').bind(k, now).run();
  if (Math.random() < 0.02) await env.DB.prepare('DELETE FROM limiti WHERE t < ?').bind(now - 86400000 * 2).run();
  return true;
}
function pulisci(s, max) {
  s = String(s == null ? '' : s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁦-⁩﻿]/g, '');
  s = s.replace(/\r\n?/g, '\n').replace(/\n{4,}/g, '\n\n\n').trim();
  if (s.length > max) throw new Errore('Il testo è troppo lungo (massimo ' + max + ' caratteri).');
  return s;
}
function controllaContenuto(s, admin) {
  if (!admin && RE_LINK.test(s)) throw new Errore('Per tenere pulita la community non sono ammessi link o indirizzi web.');
}
async function leggiBody(request) {
  var t = await request.text();
  if (t.length > MAX_BODY) throw new Errore('Richiesta troppo grande.', 413);
  try { var o = JSON.parse(t || '{}'); return (o && typeof o === 'object') ? o : {}; } catch (e) { throw new Errore('Richiesta non valida.'); }
}
function chiaveAdminOk(request, env) {
  var k = request.headers.get('X-Admin-Key') || '';
  if (!env.ADMIN_KEY || !k) return false;
  return uguali(k, env.ADMIN_KEY);
}
async function richiediAdmin(request, env) {
  var ip = await ipHash(request);
  if (chiaveAdminOk(request, env)) return true;
  if (!(await limite(env, 'adm:' + ip, 8, 600000))) throw new Errore('Troppi tentativi. Riprova tra qualche minuto.', 429);
  throw new Errore('Password non corretta.', 403);
}
function validaNick(nick) {
  nick = String(nick || '').trim();
  if (!RE_NICK.test(nick)) throw new Errore('Il nickname deve avere da 3 a 20 caratteri: lettere, numeri, trattino, punto o underscore.');
  return nick;
}
// Verifica l'utente (nick + PIN). Restituisce { nick, admin }
async function autentica(request, env, body) {
  var nick = String(body.nick || '').trim();
  if (nick.toLowerCase() === 'cosimo') {
    await richiediAdmin(request, env);
    return { nick: 'Cosimo', admin: true };
  }
  nick = validaNick(nick);
  var pin = String(body.pin || '');
  var ip = await ipHash(request);
  var u = await env.DB.prepare('SELECT nick, salt, hash FROM utenti WHERE nick = ?').bind(nick).first();
  if (!u) throw new Errore('Accedi con il tuo nickname e PIN per continuare.', 401);
  var h = await sha256(u.salt + '|' + pin);
  if (!uguali(h, u.hash)) {
    if (!(await limite(env, 'pin:' + ip, 10, 600000))) throw new Errore('Troppi tentativi. Riprova tra qualche minuto.', 429);
    throw new Errore('Nickname o PIN non corretti.', 401);
  }
  return { nick: u.nick, admin: false };
}
async function vistaValida(env, camera, vista) {
  var s = await caricaStanze(env);
  for (var i = 0; i < s.length; i++) {
    if (s[i].id === camera) {
      for (var j = 0; j < s[i].viste.length; j++) if (s[i].viste[j].id === vista) return true;
    }
  }
  return false;
}

/* ---------- API pubbliche ---------- */
async function apiStruttura(env) {
  var r = await env.DB.prepare('SELECT camera, vista, COUNT(*) AS c FROM scorci GROUP BY camera, vista').all();
  var conteggi = {};
  (r.results || []).forEach(function (x) { conteggi[x.camera + '|' + x.vista] = x.c; });
  return json({ camere: await caricaStanze(env), conteggi: conteggi });
}
async function apiScorci(env, url) {
  var camera = url.searchParams.get('camera') || '';
  var vista = url.searchParams.get('vista') || '';
  var qq = (url.searchParams.get('q') || '').trim().slice(0, 60);
  var where = [], args = [];
  if (camera) { where.push('s.camera = ?'); args.push(camera); }
  if (vista) { where.push('s.vista = ?'); args.push(vista); }
  if (qq) {
    var like = '%' + qq.replace(/[\\%_]/g, function (c) { return '\\' + c; }) + '%';
    where.push("(s.titolo LIKE ? ESCAPE '\\' OR EXISTS (SELECT 1 FROM messaggi m WHERE m.scorcio_id = s.id AND m.testo LIKE ? ESCAPE '\\'))");
    args.push(like, like);
  }
  var sql = 'SELECT s.id, s.camera, s.vista, s.titolo, s.autore, s.creato, s.ultimo, s.n, ' +
    '(SELECT m.autore FROM messaggi m WHERE m.scorcio_id = s.id ORDER BY m.id DESC LIMIT 1) AS ult_autore, ' +
    '(SELECT substr(m.testo, 1, 160) FROM messaggi m WHERE m.scorcio_id = s.id ORDER BY m.id DESC LIMIT 1) AS ult_testo ' +
    'FROM scorci s' + (where.length ? ' WHERE ' + where.join(' AND ') : '') + ' ORDER BY s.ultimo DESC LIMIT 60';
  var st = env.DB.prepare(sql);
  var r = await (args.length ? st.bind.apply(st, args) : st).all();
  return json({ scorci: r.results || [] });
}
async function apiScorcio(env, url) {
  var id = parseInt(url.searchParams.get('id'), 10);
  if (!id) throw new Errore('Scorcio non trovato.', 404);
  var s = await env.DB.prepare('SELECT id, camera, vista, titolo, autore, creato FROM scorci WHERE id = ?').bind(id).first();
  if (!s) throw new Errore('Questo scorcio non esiste più.', 404);
  var m = await env.DB.prepare('SELECT id, autore, testo, creato, utile, segnalato FROM messaggi WHERE scorcio_id = ? ORDER BY id ASC LIMIT 500').bind(id).all();
  return json({ scorcio: s, messaggi: m.results || [] });
}
async function apiEntra(request, env) {
  var b = await leggiBody(request);
  var nick = String(b.nick || '').trim();
  if (RISERVATI.indexOf(nick.toLowerCase()) !== -1) throw new Errore('Questo nickname è riservato. Scegline un altro.');
  nick = validaNick(nick);
  var pin = String(b.pin || '');
  if (pin.length < 4 || pin.length > 12) throw new Errore('Il PIN deve avere da 4 a 12 caratteri.');
  var ip = await ipHash(request);
  var u = await env.DB.prepare('SELECT nick, salt, hash FROM utenti WHERE nick = ?').bind(nick).first();
  if (u) {
    var h = await sha256(u.salt + '|' + pin);
    if (!uguali(h, u.hash)) {
      if (!(await limite(env, 'pin:' + ip, 10, 600000))) throw new Errore('Troppi tentativi. Riprova tra qualche minuto.', 429);
      throw new Errore('Questo nickname esiste già e il PIN non corrisponde. Se è il tuo, controlla il PIN; altrimenti scegline un altro.', 401);
    }
    return json({ ok: true, nick: u.nick });
  }
  if (!(await limite(env, 'reg:' + ip, 5, 3600000))) throw new Errore('Hai creato troppi nickname di recente. Riprova più tardi.', 429);
  var salt = saleCasuale();
  var hash = await sha256(salt + '|' + pin);
  try {
    await env.DB.prepare('INSERT INTO utenti (nick, salt, hash, creato) VALUES (?, ?, ?, ?)').bind(nick, salt, hash, Date.now()).run();
  } catch (e) { throw new Errore('Questo nickname è appena stato preso. Scegline un altro.'); }
  return json({ ok: true, nick: nick, nuovo: true });
}
async function controllaRitmo(request, env, utente) {
  var ip = await ipHash(request);
  if (utente.admin) return ip;
  var ult = await env.DB.prepare('SELECT MAX(creato) AS t FROM messaggi WHERE autore = ?').bind(utente.nick).first();
  if (ult && ult.t && Date.now() - ult.t < 6000) throw new Errore('Aspetta qualche secondo prima di scrivere di nuovo.', 429);
  if (!(await limite(env, 'post:' + ip, 8, 300000))) throw new Errore('Stai scrivendo troppo in fretta. Riprova tra qualche minuto.', 429);
  return ip;
}
async function apiNuovoScorcio(request, env) {
  var b = await leggiBody(request);
  var u = await autentica(request, env, b);
  var camera = String(b.camera || ''), vista = String(b.vista || '');
  if (!(await vistaValida(env, camera, vista))) throw new Errore('Camera o vista non valida.');
  var titolo = pulisci(b.titolo, MAX_TITOLO).replace(/\n+/g, ' ');
  var testo = pulisci(b.testo, MAX_TESTO);
  if (!titolo || !testo) throw new Errore('Inserisci sia il titolo sia il primo messaggio.');
  controllaContenuto(titolo, u.admin); controllaContenuto(testo, u.admin);
  var ip = await controllaRitmo(request, env, u);
  var now = Date.now();
  var r = await env.DB.prepare('INSERT INTO scorci (camera, vista, titolo, autore, creato, ultimo, n) VALUES (?, ?, ?, ?, ?, ?, 1)').bind(camera, vista, titolo, u.nick, now, now).run();
  var id = r.meta.last_row_id;
  await env.DB.prepare('INSERT INTO messaggi (scorcio_id, autore, testo, creato, ip) VALUES (?, ?, ?, ?, ?)').bind(id, u.nick, testo, now, ip).run();
  return json({ ok: true, id: id });
}
async function apiNuovoMessaggio(request, env) {
  var b = await leggiBody(request);
  var u = await autentica(request, env, b);
  var sid = parseInt(b.scorcio, 10);
  var s = sid ? await env.DB.prepare('SELECT id FROM scorci WHERE id = ?').bind(sid).first() : null;
  if (!s) throw new Errore('Questo scorcio non esiste più.', 404);
  var testo = pulisci(b.testo, MAX_TESTO);
  if (!testo) throw new Errore('Scrivi qualcosa prima di inviare.');
  controllaContenuto(testo, u.admin);
  var ip = await controllaRitmo(request, env, u);
  var now = Date.now();
  await env.DB.batch([
    env.DB.prepare('INSERT INTO messaggi (scorcio_id, autore, testo, creato, ip) VALUES (?, ?, ?, ?, ?)').bind(sid, u.nick, testo, now, ip),
    env.DB.prepare('UPDATE scorci SET n = n + 1, ultimo = ? WHERE id = ?').bind(now, sid)
  ]);
  return json({ ok: true });
}
async function apiUtile(request, env) {
  var b = await leggiBody(request);
  var u = await autentica(request, env, b);
  var mid = parseInt(b.msg, 10);
  var m = mid ? await env.DB.prepare('SELECT id FROM messaggi WHERE id = ?').bind(mid).first() : null;
  if (!m) throw new Errore('Messaggio non trovato.', 404);
  var r = await env.DB.prepare('INSERT OR IGNORE INTO voti (msg_id, nick) VALUES (?, ?)').bind(mid, u.nick).run();
  if (r.meta && r.meta.changes) await env.DB.prepare('UPDATE messaggi SET utile = utile + 1 WHERE id = ?').bind(mid).run();
  else throw new Errore('Hai già votato questo messaggio.');
  return json({ ok: true });
}
async function apiSegnala(request, env) {
  var b = await leggiBody(request);
  var mid = parseInt(b.msg, 10);
  if (!mid) throw new Errore('Messaggio non trovato.', 404);
  var ip = await ipHash(request);
  if (!(await limite(env, 'seg:' + ip + ':' + mid, 1, 86400000))) throw new Errore('Hai già segnalato questo messaggio. Grazie!');
  if (!(await limite(env, 'segtot:' + ip, 15, 3600000))) throw new Errore('Troppe segnalazioni in poco tempo.', 429);
  await env.DB.prepare('UPDATE messaggi SET segnalato = segnalato + 1 WHERE id = ?').bind(mid).run();
  return json({ ok: true });
}

/* ---------- API amministratore ---------- */
async function apiAdmin(request, env, path) {
  await richiediAdmin(request, env);
  if (path === '/api/admin/verifica') return json({ ok: true });
  if (path === '/api/admin/segnalati') {
    var r = await env.DB.prepare('SELECT m.id, m.scorcio_id, m.autore, m.testo, m.segnalato, s.titolo FROM messaggi m JOIN scorci s ON s.id = m.scorcio_id WHERE m.segnalato > 0 ORDER BY m.segnalato DESC, m.id DESC LIMIT 100').all();
    return json({ messaggi: r.results || [] });
  }
  if (path === '/api/admin/backup') {
    var t = {};
    t.utenti = (await env.DB.prepare('SELECT nick, creato FROM utenti').all()).results;
    t.scorci = (await env.DB.prepare('SELECT * FROM scorci').all()).results;
    t.messaggi = (await env.DB.prepare('SELECT id, scorcio_id, autore, testo, creato, utile, segnalato FROM messaggi').all()).results;
    return json({ versione: 1, esportato: new Date().toISOString(), dati: t });
  }
  if (request.method !== 'POST') throw new Errore('Metodo non consentito.', 405);
  var b = await leggiBody(request);
  if (path === '/api/admin/stanza/nuova') {
    var nome = pulisci(b.nome, 40).replace(/\s+/g, ' ');
    if (nome.length < 2 || nome.length > 30) throw new Errore('Il nome della stanza deve avere da 2 a 30 caratteri.');
    var icona = Array.from(pulisci(b.icona, 20)).slice(0, 3).join('') || '📱';
    var tot = await env.DB.prepare('SELECT COUNT(*) AS n, COALESCE(MAX(CASE WHEN ordine < 1000 THEN ordine END), 0) AS m FROM stanze').first();
    if (tot.n >= MAX_STANZE) throw new Errore('Hai raggiunto il numero massimo di stanze.');
    var base = nome.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 24) || 'stanza';
    if (base === 'c' || base === 's') base = 'stanza';
    var sid = base, k = 2;
    while (await env.DB.prepare('SELECT id FROM stanze WHERE id = ?').bind(sid).first()) { sid = base + '-' + k; k++; }
    await env.DB.prepare('INSERT INTO stanze (id, nome, icona, ordine) VALUES (?, ?, ?, ?)').bind(sid, nome, icona, tot.m + 1).run();
    return json({ ok: true, id: sid });
  }
  if (path === '/api/admin/stanza/elimina') {
    var eid = String(b.id || '');
    var st = await env.DB.prepare('SELECT id FROM stanze WHERE id = ?').bind(eid).first();
    if (!st) throw new Errore('Stanza non trovata.', 404);
    var usata = await env.DB.prepare('SELECT COUNT(*) AS n FROM scorci WHERE camera = ?').bind(eid).first();
    if (usata && usata.n) throw new Errore('In questa stanza ci sono ancora degli scorci: eliminali prima, poi potrai togliere la stanza.');
    await env.DB.prepare('DELETE FROM stanze WHERE id = ?').bind(eid).run();
    return json({ ok: true });
  }
  var id = parseInt(b.id, 10);
  if (!id) throw new Errore('Elemento non trovato.', 404);
  if (path === '/api/admin/segnalazione/azzera') {
    await env.DB.prepare('UPDATE messaggi SET segnalato = 0 WHERE id = ?').bind(id).run();
    return json({ ok: true });
  }
  if (path === '/api/admin/scorcio/elimina') {
    await env.DB.batch([
      env.DB.prepare('DELETE FROM voti WHERE msg_id IN (SELECT id FROM messaggi WHERE scorcio_id = ?)').bind(id),
      env.DB.prepare('DELETE FROM messaggi WHERE scorcio_id = ?').bind(id),
      env.DB.prepare('DELETE FROM scorci WHERE id = ?').bind(id)
    ]);
    return json({ ok: true });
  }
  if (path === '/api/admin/messaggio/elimina') {
    var m = await env.DB.prepare('SELECT id, scorcio_id FROM messaggi WHERE id = ?').bind(id).first();
    if (!m) throw new Errore('Messaggio non trovato.', 404);
    await env.DB.batch([
      env.DB.prepare('DELETE FROM voti WHERE msg_id = ?').bind(id),
      env.DB.prepare('DELETE FROM messaggi WHERE id = ?').bind(id)
    ]);
    var c = await env.DB.prepare('SELECT COUNT(*) AS n, MAX(creato) AS u FROM messaggi WHERE scorcio_id = ?').bind(m.scorcio_id).first();
    if (!c || !c.n) {
      await env.DB.prepare('DELETE FROM scorci WHERE id = ?').bind(m.scorcio_id).run();
      return json({ ok: true, scorcioEliminato: true });
    }
    await env.DB.prepare('UPDATE scorci SET n = ?, ultimo = ? WHERE id = ?').bind(c.n, c.u, m.scorcio_id).run();
    return json({ ok: true });
  }
  throw new Errore('Non trovato.', 404);
}

/* ---------- file statici ---------- */
const MANIFEST = {
  name: 'Camere con vista',
  short_name: 'Camere',
  description: 'La community di App Utili PRO Gratis',
  start_url: '/',
  scope: '/',
  display: 'standalone',
  background_color: '#F7F4EF',
  theme_color: '#4A6B5D',
  lang: 'it',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
  ]
};
const SW = "self.addEventListener('install',function(e){self.skipWaiting();});self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim());});self.addEventListener('fetch',function(e){});";
const FILE_PNG = { '/logo.png': 'logo', '/favicon.png': 'favicon', '/apple-touch-icon.png': 'touch', '/icon-192.png': 'i192', '/icon-512.png': 'i512' };
const PNG_CACHE = {};
function png(nome) {
  if (!PNG_CACHE[nome]) {
    var bin = atob(ASSETS[nome]); var a = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
    PNG_CACHE[nome] = a;
  }
  return new Response(PNG_CACHE[nome], { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400', 'X-Content-Type-Options': 'nosniff' } });
}
const SEC = {
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://api.web3forms.com; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY'
};

export default {
  async fetch(request, env) {
    var url = new URL(request.url);
    var path = url.pathname;
    try {
      if (path === '/' || path === '/index.html') {
        var h = Object.assign({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-cache' }, SEC);
        return new Response(FRONT, { headers: h });
      }
      if (path === '/manifest.json') return new Response(JSON.stringify(MANIFEST), { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
      if (path === '/sw.js') return new Response(SW, { headers: { 'Content-Type': 'application/javascript; charset=utf-8', 'Cache-Control': 'no-cache' } });
      if (FILE_PNG[path]) return png(FILE_PNG[path]);
      if (path === '/robots.txt') return new Response('User-agent: *\nAllow: /\n', { headers: { 'Content-Type': 'text/plain' } });

      if (path.indexOf('/api/') === 0) {
        if (!env.DB) throw new Errore('Il database non è collegato. Controlla la guida di installazione.', 500);
        await inizializza(env);
        var get = request.method === 'GET';
        if (get && path === '/api/struttura') return await apiStruttura(env);
        if (get && path === '/api/scorci') return await apiScorci(env, url);
        if (get && path === '/api/scorcio') return await apiScorcio(env, url);
        if (path.indexOf('/api/admin/') === 0) return await apiAdmin(request, env, path);
        if (request.method === 'POST') {
          if (path === '/api/entra') return await apiEntra(request, env);
          if (path === '/api/scorcio/nuovo') return await apiNuovoScorcio(request, env);
          if (path === '/api/messaggio/nuovo') return await apiNuovoMessaggio(request, env);
          if (path === '/api/utile') return await apiUtile(request, env);
          if (path === '/api/segnala') return await apiSegnala(request, env);
        }
        throw new Errore('Non trovato.', 404);
      }
      return new Response('Pagina non trovata', { status: 404 });
    } catch (e) {
      if (e instanceof Errore) return json({ error: e.message }, e.status);
      return json({ error: 'Errore del server. Riprova tra poco.' }, 500);
    }
  }
};
