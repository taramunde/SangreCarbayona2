/* ===================================
   AHORCADO CARBAYÓN - JUEGO
   (juegos/ahorcado.html). Los nombres y las pistas vienen de
   js/ahorcado/banco-ahorcado.js, que se genera solo con `npm run generar`.
   Basado en el ahorcado de entrenadores de Taramunde (2016).
   =================================== */

(function () {
  'use strict';

  const BANCO = (window.AhorcadoBanco && window.AhorcadoBanco.entradas) || [];
  const MAX_FALLOS = 10;
  const CLAVE = 'ahorcadoCarbayon_v1';
  const TECLAS = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
  const NOMBRE_CAT = {
    jugador: 'Jugador',
    entrenador: 'Entrenador',
    rival: 'Rival',
    campo: 'Campo',
    historia: 'Historia del club',
    pena: 'Peña',
  };

  const $ = (id) => document.getElementById(id);
  const el = {
    categoria: $('ahCategoria'),
    nuevo: $('ahNuevo'),
    pistaBtn: $('ahPistaBtn'),
    rendirse: $('ahRendirse'),
    palabra: $('ahPalabra'),
    pistas: $('ahPistas'),
    teclado: $('ahTeclado'),
    etiqueta: $('ahCategoriaTxt'),
    fallos: $('ahFallos'),
    max: $('ahMax'),
    racha: $('ahRacha'),
    record: $('ahRecord'),
    aciertos: $('ahAciertos'),
    final: $('ahFinal'),
    finalTitulo: $('ahFinalTitulo'),
    finalTexto: $('ahFinalTexto'),
    finalRespuesta: $('ahFinalRespuesta'),
    ficha: $('ahFicha'),
    otro: $('ahOtro'),
    compartir: $('ahCompartir'),
    pasos: document.querySelectorAll('#ahDibujo [data-paso]'),
  };
  if (!el.palabra) return;

  // "Á" -> "A", "Ć" -> "C"; la Ñ se conserva.
  function normalizar(c) {
    return String(c || '')
      .toUpperCase()
      .replace(/Ñ/g, '\u0001')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\u0001/g, 'Ñ')
      .replace(/Ł/g, 'L')
      .replace(/Ø/g, 'O')
      .replace(/Đ/g, 'D');
  }
  const esLetra = (c) => /^[A-ZÑ]$/.test(normalizar(c));

  // ── Marcador guardado en el navegador ──
  function leer() {
    try {
      const g = JSON.parse(localStorage.getItem(CLAVE));
      if (g && typeof g === 'object') return { racha: 0, record: 0, aciertos: 0, recientes: [], categoria: 'todo', ...g };
    } catch (e) {
      /* sin datos guardados */
    }
    return { racha: 0, record: 0, aciertos: 0, recientes: [], categoria: 'todo' };
  }
  function guardar() {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(g));
    } catch (e) {
      /* navegador sin almacenamiento: se juega igual */
    }
  }
  const g = leer();

  // ── Estado de la partida ──
  let actual = null; // entrada del banco
  let letras = []; // letras (normalizadas) que hay que adivinar
  let probadas = new Set();
  let fallos = 0;
  let pistasVistas = 0;
  let terminada = false;
  let tocada = false; // se ha probado alguna letra o pedido pista

  function pintarMarcador() {
    el.racha.textContent = g.racha;
    el.record.textContent = g.record;
    el.aciertos.textContent = g.aciertos;
    el.fallos.textContent = fallos;
    el.max.textContent = MAX_FALLOS;
    el.pasos.forEach((p) => p.classList.toggle('ah-visto', +p.dataset.paso <= fallos));
  }

  function crearTeclado() {
    el.teclado.textContent = '';
    TECLAS.forEach((l) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ah-tecla';
      b.textContent = l;
      b.dataset.letra = l;
      b.setAttribute('aria-label', 'Letra ' + l);
      b.addEventListener('click', () => probar(l));
      el.teclado.appendChild(b);
    });
  }

  function elegir() {
    const cat = el.categoria.value;
    const lista = BANCO.filter((e) => cat === 'todo' || e.c === cat);
    if (!lista.length) return null;
    const recientes = new Set(g.recientes);
    const libres = lista.filter((e) => !recientes.has(e.c + '|' + e.r));
    const de = libres.length ? libres : lista;
    return de[Math.floor(Math.random() * de.length)];
  }

  function pintarPalabra(reciente) {
    el.palabra.textContent = '';
    actual.r.split(' ').forEach((trozo) => {
      const caja = document.createElement('span');
      caja.className = 'ah-trozo';
      [...trozo].forEach((c) => {
        const s = document.createElement('span');
        if (esLetra(c)) {
          const n = normalizar(c);
          const vista = probadas.has(n);
          s.className = 'ah-letra';
          if (vista) {
            s.textContent = c.toUpperCase();
            if (n === reciente) s.classList.add('ah-letra--nueva');
          } else if (terminada) {
            s.textContent = c.toUpperCase();
            s.classList.add('ah-letra--falta');
          }
        } else {
          s.className = 'ah-letra ah-letra--signo';
          s.textContent = c;
        }
        caja.appendChild(s);
      });
      el.palabra.appendChild(caja);
    });
    const oculto = letras.filter((l) => !probadas.has(l)).length;
    el.palabra.setAttribute('aria-label', `Nombre por adivinar: ${oculto} letras sin descubrir`);
  }

  function pintarPistas() {
    el.pistas.textContent = '';
    actual.p.slice(0, pistasVistas).forEach((p) => {
      const li = document.createElement('li');
      const i = document.createElement('i');
      i.className = 'fas fa-lightbulb';
      i.setAttribute('aria-hidden', 'true');
      li.appendChild(i);
      li.appendChild(document.createTextNode(p));
      el.pistas.appendChild(li);
    });
    const quedan = actual.p.length - pistasVistas;
    el.pistaBtn.disabled = terminada || quedan <= 0;
    el.pistaBtn.title = quedan > 0 ? `Otra pista (cuenta como un fallo). Quedan ${quedan}` : 'No quedan pistas';
  }

  function nueva() {
    // Cambiar de nombre a mitad de partida cuenta como rendirse.
    if (actual && tocada && !terminada) perder(true);
    el.final.classList.add('hidden');
    actual = elegir();
    if (!actual) {
      el.palabra.textContent = 'No hay nombres en esta categoría.';
      return;
    }
    g.recientes = [actual.c + '|' + actual.r, ...g.recientes.filter((x) => x !== actual.c + '|' + actual.r)].slice(0, 60);
    g.categoria = el.categoria.value;
    guardar();
    letras = [...new Set([...actual.r].filter(esLetra).map(normalizar))];
    probadas = new Set();
    fallos = 0;
    pistasVistas = 1; // la primera pista va de regalo
    terminada = false;
    tocada = false;
    el.etiqueta.textContent = NOMBRE_CAT[actual.c] || '';
    el.rendirse.disabled = false;
    el.teclado.querySelectorAll('.ah-tecla').forEach((b) => {
      b.disabled = false;
      b.classList.remove('ah-tecla--si', 'ah-tecla--no');
    });
    pintarPalabra();
    pintarPistas();
    pintarMarcador();
  }

  function probar(letra) {
    if (!actual || terminada) return;
    const l = normalizar(letra);
    if (!/^[A-ZÑ]$/.test(l) || probadas.has(l)) return;
    probadas.add(l);
    tocada = true;
    const boton = el.teclado.querySelector(`[data-letra="${l}"]`);
    const esta = letras.includes(l);
    if (boton) {
      boton.disabled = true;
      boton.classList.add(esta ? 'ah-tecla--si' : 'ah-tecla--no');
    }
    if (!esta) fallos++;
    pintarPalabra(esta ? l : null);
    pintarMarcador();
    if (letras.every((x) => probadas.has(x))) ganar();
    else if (fallos >= MAX_FALLOS) perder();
  }

  function pedirPista() {
    if (!actual || terminada || pistasVistas >= actual.p.length) return;
    pistasVistas++;
    fallos++;
    tocada = true;
    pintarPistas();
    pintarMarcador();
    if (fallos >= MAX_FALLOS) perder();
  }

  function acabar() {
    terminada = true;
    el.rendirse.disabled = true;
    el.teclado.querySelectorAll('.ah-tecla').forEach((b) => (b.disabled = true));
    pintarPalabra();
    pintarPistas();
  }

  function ganar() {
    g.racha++;
    g.aciertos++;
    if (g.racha > g.record) g.record = g.racha;
    guardar();
    acabar();
    pintarMarcador();
    mostrarFinal(true);
  }

  function perder(callado) {
    g.racha = 0;
    guardar();
    fallos = Math.max(fallos, MAX_FALLOS);
    acabar();
    pintarMarcador();
    if (!callado) mostrarFinal(false);
  }

  function mostrarFinal(gano) {
    el.finalTitulo.textContent = gano ? '¡Acertaste, carbayón!' : '¡Te ahorcaron!';
    el.finalTexto.textContent = gano
      ? `Con ${fallos} ${fallos === 1 ? 'fallo' : 'fallos'}. Llevas ${g.racha} ${g.racha === 1 ? 'acierto seguido' : 'aciertos seguidos'}.`
      : 'La respuesta era:';
    el.finalRespuesta.textContent = actual.r;
    if (actual.f) {
      el.ficha.href = '../' + actual.f;
      el.ficha.classList.remove('hidden');
    } else el.ficha.classList.add('hidden');
    el.final.classList.remove('hidden');
    el.otro.focus();
  }

  async function compartir() {
    const url = new URL('ahorcado.html', location.href);
    const texto = g.racha
      ? `Llevo ${g.racha} ${g.racha === 1 ? 'acierto seguido' : 'aciertos seguidos'} en el Ahorcado Carbayón (récord: ${g.record}). ¿Cuántos nombres del Real Oviedo adivinas tú?`
      : `Juega al Ahorcado Carbayón: ¿cuántos nombres del Real Oviedo adivinas? Mi récord: ${g.record}.`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Ahorcado Carbayón', text: texto, url: url.href });
        return;
      }
      await navigator.clipboard.writeText(`${texto} ${url.href}`);
      el.compartir.textContent = '¡Copiado!';
      setTimeout(() => {
        el.compartir.textContent = '';
        const i = document.createElement('i');
        i.className = 'fas fa-share-nodes';
        i.setAttribute('aria-hidden', 'true');
        el.compartir.append(i, ' Compartir');
      }, 1800);
    } catch (e) {
      /* cancelado por el usuario */
    }
  }

  // ── Eventos ──
  el.nuevo.addEventListener('click', nueva);
  el.otro.addEventListener('click', nueva);
  el.pistaBtn.addEventListener('click', pedirPista);
  el.rendirse.addEventListener('click', () => {
    if (actual && !terminada) perder();
  });
  el.categoria.addEventListener('change', () => {
    tocada = tocada && !terminada;
    nueva();
  });
  el.compartir.addEventListener('click', compartir);
  el.final.addEventListener('click', (e) => {
    if (e.target === el.final) el.final.classList.add('hidden');
  });
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target && /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (e.key === 'Escape' && !el.final.classList.contains('hidden')) {
      el.final.classList.add('hidden');
      return;
    }
    if (e.key === 'Enter' && !el.final.classList.contains('hidden')) {
      e.preventDefault();
      nueva();
      return;
    }
    if (e.key && e.key.length === 1 && esLetra(e.key)) {
      e.preventDefault();
      probar(e.key);
    }
  });

  // ── Arranque ──
  if (g.categoria && [...el.categoria.options].some((o) => o.value === g.categoria)) el.categoria.value = g.categoria;
  crearTeclado();
  nueva();
})();
