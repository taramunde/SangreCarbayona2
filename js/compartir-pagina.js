/* ===================================
   COMPARTIR-PAGINA.JS
   Rellena el bloque genérico "Comparte esta página"
   (<div class="page-share"><div id="pageShareButtons">) allí donde exista.
   Autónomo: no depende de app.js, funciona en cualquier página que lo cargue.

   El texto que acompaña al enlace es el título de la página, salvo que
   la página ponga uno propio con window.actualizarCompartir('texto')
   (p. ej. la alineación, con el partido que toca).
   =================================== */

(function () {
  function pintar() {
    const contenedor = document.getElementById('pageShareButtons');
    if (!contenedor) return;

    const url = window.location.href;
    const texto = window.SC_TEXTO_COMPARTIR || document.title;
    const urlCodificada = encodeURIComponent(url);
    const textoCodificado = encodeURIComponent(texto);

    contenedor.innerHTML = `
    <a href="https://api.whatsapp.com/send?text=${encodeURIComponent(texto + '\n\n' + url)}" target="_blank" rel="noopener noreferrer" class="page-share-btn whatsapp" title="WhatsApp"><i class="fab fa-whatsapp"></i></a>
    <a href="https://t.me/share/url?url=${urlCodificada}&text=${textoCodificado}" target="_blank" rel="noopener noreferrer" class="page-share-btn telegram" title="Telegram"><i class="fab fa-telegram-plane"></i></a>
    <a href="https://x.com/intent/post?url=${urlCodificada}&text=${textoCodificado}" target="_blank" rel="noopener noreferrer" class="page-share-btn twitter" title="X"><svg class="icono-x" viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
  `;
  }

  window.actualizarCompartir = function (texto) {
    window.SC_TEXTO_COMPARTIR = texto || '';
    pintar();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', pintar);
  } else {
    pintar();
  }
})();

/* ===================================
   WHATSAPP DIRECTO EN EL MÓVIL
   Los botones apuntan a https://api.whatsapp.com/send (sirve en el
   ordenador), pero en el móvil esa dirección se abre en el navegador y
   pregunta «¿Abrir en otra aplicación?». En el móvil se abre la app
   directamente (whatsapp://send); si en 1,5 s no se ha abierto (no hay
   WhatsApp instalado), se abre la dirección web de siempre.
   =================================== */
(function () {
  if (window.__scWhatsappDirecto) return;
  window.__scWhatsappDirecto = true;
  if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '')) return;
  document.addEventListener(
    'click',
    function (ev) {
      const a =
        ev.target && ev.target.closest
          ? ev.target.closest('a[href^="https://api.whatsapp.com/send"]')
          : null;
      if (!a) return;
      ev.preventDefault();
      const web = a.href;
      const app = 'whatsapp://send?' + (web.split('?')[1] || '');
      let fuera = false;
      const marcar = () => (fuera = true);
      document.addEventListener('visibilitychange', marcar, { once: true });
      window.addEventListener('pagehide', marcar, { once: true });
      window.location.href = app;
      setTimeout(function () {
        document.removeEventListener('visibilitychange', marcar);
        if (!fuera && !document.hidden) window.open(web, '_blank', 'noopener');
      }, 1500);
    },
    true,
  );
})();
