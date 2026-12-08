// =============================================================
//  Botones flotantes de contacto (WhatsApp y correo)
//  Para cambiar el número o el correo, edite estas dos líneas:
// =============================================================
const CONTACTO_WHATSAPP = "50761541127";
const CONTACTO_CORREO   = "williamstopography@gmail.com";

(function(){
  const css = `
  .flotante{position:fixed;right:18px;bottom:18px;z-index:1500;display:flex;flex-direction:column;gap:12px;align-items:flex-end}
  .flotante a{position:relative;width:58px;height:58px;border-radius:50%;display:grid;place-items:center;color:#fff;
    box-shadow:0 6px 16px rgba(0,0,0,.25);transition:transform .2s, box-shadow .2s;text-decoration:none}
  .flotante a:hover{transform:scale(1.08);box-shadow:0 8px 22px rgba(0,0,0,.3)}
  .flotante a svg{width:30px;height:30px;fill:#fff}
  .flotante .fl-wa{background:#25d366}
  .flotante .fl-wa::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #25d366;animation:fl-pulso 2.2s infinite}
  .flotante .fl-mail{background:#0f2a4a;width:50px;height:50px}
  .flotante .fl-mail svg{width:24px;height:24px}
  .flotante .fl-txt{position:absolute;right:calc(100% + 10px);top:50%;transform:translateY(-50%);background:#0f2a4a;color:#fff;
    font:600 13px/1 "Segoe UI",Roboto,Arial,sans-serif;padding:8px 11px;border-radius:7px;white-space:nowrap;opacity:0;pointer-events:none;transition:.2s}
  .flotante a:hover .fl-txt{opacity:1}
  @keyframes fl-pulso{0%{transform:scale(1);opacity:.8}70%{transform:scale(1.45);opacity:0}100%{opacity:0}}
  @media (max-width:600px){.flotante{right:12px;bottom:12px}.flotante a{width:52px;height:52px}.flotante .fl-mail{width:46px;height:46px}}
  @media print{.flotante{display:none}}`;
  const estilo = document.createElement("style"); estilo.textContent = css; document.head.appendChild(estilo);

  const msg = encodeURIComponent("Hola William, vi su página web y quisiera información sobre un trabajo de topografía.");
  const asunto = encodeURIComponent("Consulta desde la página web – Williams Topography");
  const caja = document.createElement("div");
  caja.className = "flotante";
  caja.innerHTML = `
    <a class="fl-mail" href="mailto:${CONTACTO_CORREO}?subject=${asunto}" aria-label="Enviar correo">
      <span class="fl-txt">${CONTACTO_CORREO}</span>
      <svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.4V17h16V7.4l-8 5.6-8-5.6zM5.3 7l6.7 4.7L18.7 7H5.3z"/></svg>
    </a>
    <a class="fl-wa" href="https://wa.me/${CONTACTO_WHATSAPP}?text=${msg}" target="_blank" rel="noopener" aria-label="Escribir por WhatsApp">
      <span class="fl-txt">Escríbame por WhatsApp</span>
      <svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3z"/></svg>
    </a>`;
  document.body.appendChild(caja);
})();
