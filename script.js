/* =====================================================================
   SCARDEN · Calendario de adviento
   ---------------------------------------------------------------------
   TODO LO QUE PUEDES EDITAR ESTÁ AQUÍ ARRIBA, en CONFIG.

   - title:        nombre del calendario
   - motto:        lema de amor en italiano
   - startDate:    fecha en que se abre el día 1 (formato AAAA-MM-DD).
                   Con 13 días, el 2026-12-12 termina el 24 de diciembre.
   - unlockByDate: true  = cada día se desbloquea en su fecha
                   false = todos los días están disponibles desde el inicio
   - gifts:        los 13 regalos, en orden (el primero es el día 1).
                   Cada regalo tiene:
                     title   -> título del regalo
                     message -> mensaje (usa \n para saltos de línea)
                     image   -> foto: una ruta como "img/dia-1.jpg"
                                o una URL. Déjala en "" si no quieres foto.

   MODO PRUEBA: abre index.html?preview para ver todos los días abiertos
   sin que se guarde nada. Con ?reset se borra el progreso guardado.
   ===================================================================== */

const CONFIG = {
  title: "Scarden",
  motto: "Un giorno alla volta, ti amo di più.",
  startDate: "2026-12-01",
  unlockByDate: true,

  gifts: [
    {
      title: "Buongiorno, amore",
      message: "Empiezo este calendario con una promesa: durante 13 días te voy a recordar por qué eres lo mejor de mi año. Podras encontrar regalos que tendras que reclamarlos como cupones, otros que son recuerdos y otros que son planes para los dos. Espero que te gusten amore mio❤️.",
      image: "" // ej: "img/dia-1.jpg"
    },
    {
      title: "Un recuerdo nuestro",
      message: "Recorda en el primer día que nos vimos. Yo todavía sonrío cada vez que me acuerdo de la pelicula tan fea que vimos pero recuerdo mas nuestros primeros besos❤️.",
      image: ""
    },
    {
      title: "ciò che mi piace di più di te",
      message: "Tu risa, tus ojos. Pase lo que pase, siempre el verte en fotos, videos, persona de cualquier forma el verte me  arregla y me alegra el día.❤️",
      image: ""
    },
    {
      title: "Un cupon con un gran sigfnicado",
      message: "Este regalo se trata de un cupon valido para poder reclamar un video, foto de tu servidor🙈 (para canjearlo mandame captura del regalo)",
      image: ""
    },
    {
      title: "Una cancion para ti",
      message: "Quiero dedicarte esta cancion por muchas veces que te la he cantado y quiero que sepas que habla de muchas cosas que siento por ti y quiero seguir sientiendo, que esta cancion sea especial para los dos, y esta cancion es 'usted' de luis miguel❤️",
      image: ""
    },
    {
      title: "Una salida que nunca quiero olvidar",
      message: "Este es un detalle para nunca olvidar la hermosa salida con que tuvimos a santa lucia y donde lleno de nervios te pedi que fueras mi novia, a la vez es un cupon para repetir un dia una salida a nuestro lugar especial, Ti amo❤️",
      image: ""
    },
    {
      title: "Gracias",
      message: "Gracias por estar siempre conmigo a mi lado, por tus detalles, tus regalo, lo que haces por mi, por escucharme y por siempre estar a mi lado. Gracias❤️",
      image: ""
    },
    {
      title: "Un dessert",
      message: "Hoy tienes disponible un cupon para comprar un postre que tu quieras, solo tienes que mandar captura del cupon y decirme el postre que tu quieras🙈",
      image: ""
    },
    {
      title: "Una promesa",
      message: "Prometo seguir estando a tu lado, quiero estar junto a ti cuando cumplas todos tus objetivos, metas y logros.❤️",
      image: ""
    },
    {
      title: "Lo que sueño contigo",
      message: "Sueño contigo en un futuro los dos siendo profesionales tener nuestra casita juntos, viajar a muchas partes del mundo juntos, conocer cada pueblito de honduras y sobre todo poder seguir junto contigo hasta viejitos.❤️",
      image: ""
    },
    {
      title: "Estamos en epocas de frio",
      message: "Sabes, estamos en epocas de frio, deberiamos de calentar el clima para que no nos de hipotermia del frio. podes canjear este cupo (mas recomendado en la noche)🙈",
      image: ""
    },
    {
      title: "Casi Navidad",
      message: "Ya casi es Navidad y mi mejor regalo que pudo haberme pasado este 2026 fue el poder tenerte en mi vida y poder hacerte pieza clave de mi vida, gracias por llegar a mi vida y llenarla de alegrias y momengo unicos que tengo solo con vos❤️.",
      image: ""
    },
    {
      title: "Il gran finale",
      message: "Ti amo. Feliz Navidad, amor. Gracias por ser mi mejor regalo este año, y como regalo de navidad y año nuevo quiero pagarte un vestido que lo haga mi suegrita🙈, te amo y muchas gracias por estar conmigo este año y quiero que sigas los proximos años❤️",
      image: ""
    }
  ]
};

/* =====================================================================
   A partir de aquí no hace falta tocar nada.
   ===================================================================== */

(() => {
  "use strict";

  const $ = (id) => document.getElementById(id);
  const grid = $("grid");
  const dialog = $("gift");
  const toastEl = $("toast");

  const params = new URLSearchParams(location.search);
  const PREVIEW = params.has("preview");
  const STORE_KEY = "scarden-opened-v1";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const total = CONFIG.gifts.length;

  /* ---------- Progreso guardado ---------- */

  if (params.has("reset")) {
    try { localStorage.removeItem(STORE_KEY); } catch (e) { /* sin almacenamiento */ }
  }

  function loadOpened() {
    if (PREVIEW) return new Set();
    try {
      return new Set(JSON.parse(localStorage.getItem(STORE_KEY)) || []);
    } catch (e) {
      return new Set();
    }
  }

  function saveOpened() {
    if (PREVIEW) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify([...opened]));
    } catch (e) { /* sin almacenamiento */ }
  }

  const opened = loadOpened();

  /* ---------- Fechas ---------- */

  function parseDate(s) {
    const [y, m, d] = s.split("-").map(Number);
    return new Date(y, m - 1, d);
  }

  const start = parseDate(CONFIG.startDate);

  function todayMidnight() {
    const n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }

  function currentDay() {
    return Math.round((todayMidnight() - start) / 86400000) + 1;
  }

  function unlockDate(n) {
    const d = new Date(start);
    d.setDate(d.getDate() + n - 1);
    return d;
  }

  function formatDate(d) {
    return d.toLocaleDateString("es", { day: "numeric", month: "long" });
  }

  function isUnlocked(n) {
    return PREVIEW || !CONFIG.unlockByDate || n <= currentDay();
  }

  /* ---------- Encabezado ---------- */

  document.title = CONFIG.title;
  $("title").textContent = CONFIG.title;
  $("motto").textContent = CONFIG.motto;

  function renderStatus() {
    const el = $("status");
    const count = opened.size;
    const pending = CONFIG.gifts.some((_, i) => !opened.has(i + 1) && isUnlocked(i + 1));

    if (PREVIEW) {
      el.textContent = "Modo prueba: todos los días están abiertos y no se guarda nada.";
    } else if (CONFIG.unlockByDate && currentDay() < 1) {
      el.textContent = "El primer regalo se abre el " + formatDate(start) + ".";
    } else if (count >= total) {
      el.textContent = "Abriste los " + total + " regalos. Ti amo.";
    } else if (pending) {
      el.textContent = count + " de " + total + " regalos abiertos. Tienes uno esperándote.";
    } else {
      el.textContent = count + " de " + total + " regalos abiertos. El próximo se abre el " +
        formatDate(unlockDate(nextLockedDay())) + ".";
    }
  }

  function nextLockedDay() {
    for (let n = 1; n <= total; n++) {
      if (!isUnlocked(n)) return n;
    }
    return total;
  }

  /* ---------- Cuadrícula ---------- */

  function render() {
    grid.innerHTML = "";

    CONFIG.gifts.forEach((gift, i) => {
      const n = i + 1;
      const state = opened.has(n) ? "opened" : isUnlocked(n) ? "ready" : "locked";

      const li = document.createElement("li");
      li.className = "cell" + (n === total ? " cell--finale" : "");

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "parcel is-" + state;
      btn.dataset.day = n;

      const labels = {
        opened: "Día " + n + ", abierto: " + gift.title,
        ready: "Día " + n + ", abrir regalo",
        locked: "Día " + n + ", bloqueado hasta el " + formatDate(unlockDate(n))
      };
      btn.setAttribute("aria-label", labels[state]);

      const num = document.createElement("span");
      num.className = "num";
      num.textContent = n;
      btn.appendChild(num);

      if (state === "opened") {
        const heart = document.createElement("span");
        heart.className = "heart";
        heart.setAttribute("aria-hidden", "true");
        heart.textContent = "♥";
        btn.appendChild(heart);
      }

      li.appendChild(btn);
      grid.appendChild(li);
    });

    renderStatus();
  }

  /* ---------- Aviso ---------- */

  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
  }

  /* ---------- Ventana del regalo ---------- */

  let lastDay = null;

  function showGift(n) {
    const gift = CONFIG.gifts[n - 1];
    lastDay = n;

    $("giftDay").textContent = "Día " + n + " de " + total;
    $("giftTitle").textContent = gift.title;
    $("giftMessage").textContent = gift.message;

    const photo = $("giftPhoto");
    const img = $("giftImage");
    if (gift.image) {
      img.onerror = () => { photo.hidden = true; };
      img.alt = gift.title;
      img.src = gift.image;
      photo.hidden = false;
    } else {
      photo.hidden = true;
      img.removeAttribute("src");
    }

    dialog.showModal();
    dialog.scrollTop = 0;
  }

  function openGift(n, btn) {
    const reveal = () => {
      opened.add(n);
      saveOpened();
      showGift(n);
    };

    if (reduceMotion) {
      reveal();
    } else {
      btn.classList.add("untying");
      setTimeout(reveal, 500);
    }
  }

  /* ---------- Eventos ---------- */

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".parcel");
    if (!btn) return;

    const n = Number(btn.dataset.day);

    if (btn.classList.contains("is-locked")) {
      toast("Este regalo se abre el " + formatDate(unlockDate(n)) + ".");
      if (!reduceMotion) {
        btn.classList.remove("shake");
        void btn.offsetWidth;
        btn.classList.add("shake");
      }
      return;
    }

    if (btn.classList.contains("is-opened")) {
      showGift(n);
    } else if (!btn.classList.contains("untying")) {
      openGift(n, btn);
    }
  });

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  $("giftClose").addEventListener("click", () => dialog.close());

  dialog.addEventListener("close", () => {
    render();
    if (lastDay) {
      const btn = grid.querySelector('[data-day="' + lastDay + '"]');
      if (btn) btn.focus();
    }
  });

  render();
})();
