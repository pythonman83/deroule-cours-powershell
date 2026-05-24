/* ═══════════════════════════════════════════
       THEME TOGGLE
    ═══════════════════════════════════════════ */
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon   = document.getElementById('themeIcon');
    const html        = document.documentElement;

    function applyTheme(theme) {
      html.setAttribute('data-theme', theme);
      themeIcon.className = theme === 'dark'
        ? 'bi bi-moon-stars-fill'
        : 'bi bi-sun-fill';
      themeToggle.setAttribute('aria-label',
        theme === 'dark'
          ? 'Passer en mode clair'
          : 'Passer en mode sombre');
      localStorage.setItem('dp-theme', theme);
    }

    themeToggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });

    // Init theme
    const savedTheme = localStorage.getItem('dp-theme') || 'dark';
    applyTheme(savedTheme);

    /* ═══════════════════════════════════════════
       TASK STATE & PERSISTENCE
    ═══════════════════════════════════════════ */
    const STORAGE_KEY = 'dp-tasks-v1';

    function loadState() {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
      catch { return {}; }
    }

    function saveState(state) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }

    // Build unique task ID from day + index
    function getTaskId(btn) {
      const day   = btn.closest('[data-day]')?.getAttribute('data-day');
      const items = Array.from(document.querySelectorAll(`[data-day="${day}"] .task-item`));
      const idx   = items.indexOf(btn);
      return `d${day}_t${idx}`;
    }

    /* ═══════════════════════════════════════════
       TOGGLE TASK
    ═══════════════════════════════════════════ */
    function toggleTask(btn) {
      const isDone = btn.classList.toggle('done');
      btn.setAttribute('aria-checked', isDone ? 'true' : 'false');

      const state = loadState();
      state[getTaskId(btn)] = isDone;
      saveState(state);

      updateDayProgress(btn.closest('[data-day]').getAttribute('data-day'));
      updateGlobalProgress();
      if (isDone) showToast('Activité cochée ✓');
    }

    /* ═══════════════════════════════════════════
       CHECK ALL / RESET DAY
    ═══════════════════════════════════════════ */
    function checkAllDay(day) {
      const state   = loadState();
      const section = document.querySelector(`[data-day="${day}"]`);
      section.querySelectorAll('.task-item').forEach(btn => {
        btn.classList.add('done');
        btn.setAttribute('aria-checked', 'true');
        state[getTaskId(btn)] = true;
      });
      saveState(state);
      updateDayProgress(day);
      updateGlobalProgress();
      showToast(`Jour ${day} entièrement coché ✓`);
    }

    function resetDay(day) {
      if (!confirm(`Réinitialiser toutes les activités du Jour ${day} ?`)) return;
      const state   = loadState();
      const section = document.querySelector(`[data-day="${day}"]`);
      section.querySelectorAll('.task-item').forEach(btn => {
        btn.classList.remove('done');
        btn.setAttribute('aria-checked', 'false');
        state[getTaskId(btn)] = false;
      });
      saveState(state);
      updateDayProgress(day);
      updateGlobalProgress();
    }

    /* ═══════════════════════════════════════════
       PROGRESS INDICATORS
    ═══════════════════════════════════════════ */
    function updateDayProgress(day) {
      const section = document.querySelector(`[data-day="${day}"]`);
      if (!section) return;
      const all  = section.querySelectorAll('.task-item').length;
      const done = section.querySelectorAll('.task-item.done').length;
      const pill = document.getElementById(`day${day}-pill`);
      if (pill) pill.textContent = `${done} / ${all}`;
    }

    function updateGlobalProgress() {
      const allTasks  = document.querySelectorAll('.task-item');
      const doneTasks = document.querySelectorAll('.task-item.done');
      const total  = allTasks.length;
      const done   = doneTasks.length;
      const pct    = total ? Math.round((done / total) * 100) : 0;

      document.getElementById('globalDone').textContent  = done;
      document.getElementById('globalTotal').textContent = total;
      document.getElementById('globalPercent').textContent = pct;
      document.getElementById('globalFill').style.width = `${pct}%`;
      document.getElementById('globalProgressBar').setAttribute('aria-valuenow', pct);
      document.getElementById('headerStat').textContent = `${done} / ${total} réalisé${done > 1 ? 's' : ''}`;
    }

    /* ═══════════════════════════════════════════
       RESTORE STATE ON LOAD
    ═══════════════════════════════════════════ */
    function restoreState() {
      const state = loadState();
      [1, 2, 3, 4].forEach(day => {
        const section = document.querySelector(`[data-day="${day}"]`);
        if (!section) return;
        section.querySelectorAll('.task-item').forEach(btn => {
          const id = getTaskId(btn);
          if (state[id]) {
            btn.classList.add('done');
            btn.setAttribute('aria-checked', 'true');
          }
        });
        updateDayProgress(day);
      });
      updateGlobalProgress();
    }

    /* ═══════════════════════════════════════════
       TOAST
    ═══════════════════════════════════════════ */
    let toastTimer;
    function showToast(msg) {
      const toast = document.getElementById('toast');
      document.getElementById('toastMsg').textContent = msg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
    }

    /* ═══════════════════════════════════════════
       READ PROGRESS BAR
    ═══════════════════════════════════════════ */
    const readBar = document.getElementById('readProgress');
    function updateReadProgress() {
      const scrollTop    = window.scrollY;
      const docHeight    = document.documentElement.scrollHeight - window.innerHeight;
      const pct          = docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;
      readBar.style.width = `${pct}%`;
      readBar.setAttribute('aria-valuenow', pct);
    }

    /* ═══════════════════════════════════════════
       BACK TO TOP
    ═══════════════════════════════════════════ */
    const btt = document.getElementById('backToTop');
    function handleScroll() {
      updateReadProgress();
      btt.classList.toggle('visible', window.scrollY > 400);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    /* ═══════════════════════════════════════════
       KEYBOARD ACCESSIBILITY — SPACEBAR ON BUTTONS
    ═══════════════════════════════════════════ */
    document.addEventListener('keydown', e => {
      if ((e.key === ' ' || e.key === 'Enter') && e.target.classList.contains('task-item')) {
        e.preventDefault();
        toggleTask(e.target);
      }
    });

    /* ═══════════════════════════════════════════
       INIT
    ═══════════════════════════════════════════ */
    document.addEventListener('DOMContentLoaded', restoreState);



    // MÉTÉO EN TEMPS RÉEL — OpenWeatherMap
    (function () {
      'use strict';

      /* ── Configuration ── */
      const API_KEY  = 'a98b748d666d3943fe39fb54ad882d9e';
      const ENDPOINT = 'https://api.openweathermap.org/data/2.5/weather';
      const REFRESH  = 10 * 60 * 1000; // rafraîchissement toutes les 10 min

      /* ── Éléments DOM ── */
      const pill    = document.getElementById('weatherPill');
      const iconEl  = document.getElementById('weatherIcon');
      const tempEl  = document.getElementById('weatherTemp');
      const cityEl  = document.getElementById('weatherCity');
      const dotEl   = document.getElementById('weatherLiveDot');
      if (!pill || !iconEl || !tempEl || !cityEl) return;

      /* ── Correspondance code OWM → emoji ── */
      function getEmoji(id, icon) {
        const night = icon && icon.endsWith('n');
        if (id < 300) return '⛈️';
        if (id < 400) return '🌦️';
        if (id < 511) return '🌧️';
        if (id < 600) return '🌨️';
        if (id < 700) return '🌫️';
        if (id === 800) return night ? '🌙' : '☀️';
        if (id === 801) return night ? '🌤️' : '🌤️';
        if (id === 802) return '⛅';
        return '☁️';
      }

      /* ── Appel API OpenWeatherMap ── */
      async function fetchWeather(lat, lon) {
        const url = `${ENDPOINT}?lat=${lat}&lon=${lon}&units=metric&lang=fr&appid=${API_KEY}`;
        const r   = await fetch(url);
        if (!r.ok) throw new Error(`OWM: HTTP ${r.status}`);
        return r.json();
      }

      /* ── Mise à jour de l'interface ── */
      function render(data) {
        const { weather: [w], main: m, name } = data;
        const temp  = Math.round(m.temp);
        const feel  = Math.round(m.feels_like);
        const desc  = w.description;

        iconEl.textContent = getEmoji(w.id, w.icon);
        tempEl.textContent = `${temp}°C`;
        cityEl.textContent = name;

        pill.classList.remove('weather-loading', 'weather-error');

        const title = `${desc.charAt(0).toUpperCase() + desc.slice(1)} · `
                    + `Ressenti ${feel}°C · Humidité ${m.humidity}%`;
        pill.title = title;
        pill.setAttribute('aria-label', `Météo à ${name} : ${title}`);

        console.info(`%c[Météo] ${name} ${temp}°C — ${desc}`,
          'color:#06b6d4;font-weight:600;');
      }

      /* ── Affichage d'une erreur ── */
      function showError(msg) {
        iconEl.textContent = '⚠️';
        tempEl.textContent = '--°';
        cityEl.textContent = 'N/D';
        pill.classList.remove('weather-loading');
        pill.classList.add('weather-error');
        pill.title = msg;
        pill.setAttribute('aria-label', `Météo indisponible : ${msg}`);
        console.warn('[Météo TSSR]', msg);
      }

      /* ── Fallback géolocalisation par IP ──
           Utilisé si le navigateur refuse l'accès à la position
           ou si Geolocation n'est pas supporté (fichier local…)   */
      async function geoByIP() {
        const r = await fetch('https://ipapi.co/json/');
        if (!r.ok) throw new Error(`ipapi.co: HTTP ${r.status}`);
        const { latitude: lat, longitude: lon, city } = await r.json();
        if (!lat || !lon) throw new Error('Coordonnées IP vides');
        console.info(`%c[Météo] Géoloc IP : ${city} (${lat.toFixed(2)}, ${lon.toFixed(2)})`,
          'color:#f59e0b;');
        return { latitude: lat, longitude: lon };
      }

      /* ── Chargement principal ── */
      async function load() {
        pill.classList.add('weather-loading');

        /* Pas de Geolocation API → fallback immédiat */
        if (!navigator.geolocation) {
          try {
            const { latitude, longitude } = await geoByIP();
            render(await fetchWeather(latitude, longitude));
          } catch (e) {
            showError('Géolocalisation non disponible.');
          }
          return;
        }

        /* Tentative avec la Geolocation du navigateur */
        navigator.geolocation.getCurrentPosition(

          /* Succès : position précise */
          async ({ coords: { latitude, longitude } }) => {
            try {
              render(await fetchWeather(latitude, longitude));
            } catch (e) {
              showError(`Erreur API météo : ${e.message}`);
            }
          },

          /* Échec (refus, timeout…) → fallback IP silencieux */
          async (geoErr) => {
            console.info('[Météo TSSR] Géoloc navigateur refusée — fallback IP…');
            try {
              const { latitude, longitude } = await geoByIP();
              render(await fetchWeather(latitude, longitude));
            } catch (e) {
              const reasons = {
                1: 'Accès à la position refusé.',
                2: 'Position introuvable.',
                3: 'Délai de géolocalisation dépassé.',
              };
              showError(reasons[geoErr.code] || 'Erreur de localisation.');
            }
          },

          /* Options */
          { timeout: 8000, maximumAge: 300000, enableHighAccuracy: false }
        );
      }

      /* ── Lancement + rafraîchissement automatique ── */
      load();
      setInterval(load, REFRESH);

    })();
    // MÉTÉO EN TEMPS RÉEL — OpenWeatherMap



    // DATE & HEURE EN TEMPS RÉEL
    (function () {
      'use strict';

      const dateEl  = document.getElementById('datetimeDate');
      const clockEl = document.getElementById('datetimeClock');
      if (!dateEl || !clockEl) return;

      const LOCALE   = 'fr-FR';
      const DATE_FMT = new Intl.DateTimeFormat(LOCALE, {
        weekday: 'long',
        day    : 'numeric',
        month  : 'long',
        year   : 'numeric'
      });
      const TIME_FMT = new Intl.DateTimeFormat(LOCALE, {
        hour   : '2-digit',
        minute : '2-digit',
        second : '2-digit',
        hour12 : false
      });

      function tick() {
        const now = new Date();
        dateEl.textContent  = DATE_FMT.format(now)
          .replace(/^./, c => c.toUpperCase()); /* 1re lettre du jour en maj. */
        clockEl.textContent = TIME_FMT.format(now);
      }

      tick();                        /* Affichage immédiat au chargement */
      setInterval(tick, 1000);       /* Mise à jour chaque seconde        */

    })();
    // DATE & HEURE EN TEMPS RÉEL


    /* ═══════════════════════════════════════════
       ALARME SONORE — SIGNAL DE PAUSE
       Joue une alarme très puissante (Web Audio API)
       à chaque heure de début de pause détectée
       dans les blocs .pause-block du document.
       Conçu pour être audible même par des malentendants :
         • fréquences basses (200-500 Hz) → mieux perçues
         • amplitude maximale (gainNode × 1.5)
         • 5 sonneries répétées avec intervalle
         • 3 oscillateurs superposés (richesse harmonique)
         • notification visuelle renforcée via toast
    ═══════════════════════════════════════════ */
    (function () {
      'use strict';

      /* ── 1. Extraire toutes les heures de pause depuis le DOM ──
              On lit les aria-label des .pause-block :
              ex. "Pause de 10h30 à 10h45" → { h: 10, m: 30 }
              ex. "Pause déjeuner de 12h00 à 13h00" → { h: 12, m: 0 }  */
      function parsePauseTimes() {
        const blocks = document.querySelectorAll('.pause-block[aria-label]');
        const times  = new Set(); // Set de "HH:MM" pour éviter les doublons inter-jours
        blocks.forEach(block => {
          const label = block.getAttribute('aria-label');
          // Cherche le 1er horaire dans la chaîne : "…de 10h30 à…" ou "…de 12h00 à…"
          const match = label.match(/(\d{1,2})h(\d{2})/);
          if (match) {
            const hh = match[1].padStart(2, '0');
            const mm = match[2];
            times.add(`${hh}:${mm}`);
          }
        });
        return Array.from(times); // ex. ["10:30", "12:00", "14:30", "15:30"]
      }

      /* ── 2. Jouer l'alarme : 5 sonneries de 3 oscillateurs empilés ──
              Oscillateurs : 220 Hz (grave), 440 Hz (médium), 880 Hz (aigu)
              → couvre large spectre pour malentendants partiels
              Gain : 1.5 (max sans saturation) */
      function playBreakAlarm() {
        let ctx;
        try {
          ctx = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
          console.warn('[Alarme Pause] Web Audio API non disponible :', e);
          return;
        }

        const RING_COUNT    = 5;     // nombre de sonneries
        const RING_DURATION = 0.55;  // durée d'une sonnerie (secondes)
        const RING_GAP      = 0.30;  // silence entre chaque sonnerie
        const FREQS         = [220, 440, 880]; // Hz : grave, médium, aigu

        for (let ring = 0; ring < RING_COUNT; ring++) {
          const startTime = ctx.currentTime + ring * (RING_DURATION + RING_GAP);

          FREQS.forEach((freq, idx) => {
            /* --- Oscillateur --- */
            const osc  = ctx.createOscillator();
            osc.type   = idx === 0 ? 'sine'     // grave : sine → puissance
                       : idx === 1 ? 'square'   // médium : square → perçant
                       :             'sawtooth'; // aigu : sawtooth → brillant
            osc.frequency.setValueAtTime(freq, startTime);

            /* --- Enveloppe ADSR simple --- */
            const gain = ctx.createGain();
            gain.gain.setValueAtTime(0, startTime);
            gain.gain.linearRampToValueAtTime(1.5, startTime + 0.03);  // attaque rapide
            gain.gain.setValueAtTime(1.5, startTime + RING_DURATION - 0.08);
            gain.gain.linearRampToValueAtTime(0, startTime + RING_DURATION); // chute

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(startTime);
            osc.stop(startTime + RING_DURATION);
          });
        }

        /* Fermer le contexte proprement après la dernière sonnerie */
        const totalDuration = RING_COUNT * (RING_DURATION + RING_GAP) + 0.5;
        setTimeout(() => {
          ctx.close().catch(() => {});
        }, totalDuration * 1000);
      }

      /* ── 3. Vérifier toutes les 30 s si l'heure courante = début de pause ──
              On utilise un flag "déjà sonnée" (Set) pour ne pas rejouer
              plusieurs fois dans la même minute. */
      const PAUSE_TIMES = parsePauseTimes();
      const rungToday   = new Set(); // ex. "10:30" ajouté après la 1re sonnerie

      function checkPauseTime() {
        const now = new Date();
        const hh  = String(now.getHours()).padStart(2, '0');
        const mm  = String(now.getMinutes()).padStart(2, '0');
        const key = `${hh}:${mm}`;

        if (PAUSE_TIMES.includes(key) && !rungToday.has(key)) {
          rungToday.add(key);
          playBreakAlarm();
          showToast('☕ Pause ! Il est temps de faire une pause.');
          console.info(`%c[Alarme Pause] Sonnerie déclenchée à ${key}`,
            'color:#f59e0b;font-weight:700;font-size:1.1em;');
        }

        /* Réinitialiser le flag à minuit pour le lendemain */
        if (hh === '00' && mm === '00') rungToday.clear();
      }

      /* ── 4. Lancement ── */
      if (PAUSE_TIMES.length === 0) {
        console.warn('[Alarme Pause] Aucun bloc .pause-block trouvé dans le DOM.');
        return;
      }

      // Vérification immédiate au chargement, puis toutes les 30 secondes
      checkPauseTime();
      setInterval(checkPauseTime, 30_000);

      console.info(
        `%c[Alarme Pause] Horaires surveillés : ${PAUSE_TIMES.join(' · ')}`,
        'color:#10b981;font-weight:600;'
      );

    })();
    // ALARME SONORE — SIGNAL DE PAUSE
