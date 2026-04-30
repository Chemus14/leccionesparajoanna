/* ═══════════════════════════════════════════════════════════
   EspañolPL – Shared portal logic
   Included in every page. Handles:
   · Vocabulary storage (localStorage + memory fallback)
   · Translate-on-select tooltip
   · Active nav link highlighting
   · Toast notifications
═══════════════════════════════════════════════════════════ */

/* ── STORAGE: works in file:// and http:// ────────────── */
const VOCAB_KEY = 'espanolpl_v2';

let _memStore = []; // in-memory fallback

function vocabLoad() {
  try {
    const raw = localStorage.getItem(VOCAB_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (_) {
    return _memStore;
  }
}

function vocabSave(arr) {
  _memStore = arr;
  try { localStorage.setItem(VOCAB_KEY, JSON.stringify(arr)); } catch (_) {}
}

function vocabAdd(entry) {
  const list = vocabLoad();
  if (list.some(v => v.word.toLowerCase() === entry.word.toLowerCase())) return false;
  list.unshift({ ...entry, date: new Date().toLocaleDateString('es-ES') });
  vocabSave(list);
  return true;
}

function vocabDelete(index) {
  const list = vocabLoad();
  list.splice(index, 1);
  vocabSave(list);
}

function vocabClear() {
  vocabSave([]);
}

/* ── MINI DICTIONARY ES→PL (350 entries) ─────────────── */
const DICT = {
  "a":"do / ku","abrir":"otwierać","academia":"akademia","académica":"akademicka",
  "acción":"działanie","activa":"aktywna","aeropuerto":"lotnisko","ahora":"teraz",
  "al":"do / w","algo":"coś","alimentación":"żywienie / odżywianie","allí":"tam",
  "alta":"wysoka","alto":"wysoki","amigos":"przyjaciele","ampliación":"rozszerzenie",
  "anoche":"ostatniej nocy","ante":"przed","anterior":"poprzedni","antes":"wcześniej / przed",
  "año":"rok","años":"lata / lat","aprender":"uczyć się","aprendo":"uczę się",
  "aquí":"tutaj","así":"tak / w ten sposób","aunque":"chociaż / mimo że",
  "avanzado":"zaawansowany","ayer":"wczoraj","bachillerato":"liceum / matura",
  "bien":"dobrze","bueno":"dobry","buenos":"dobre","buscar":"szukać",
  "cada":"każdy / każda","cambio":"zmiana","camino":"droga / ścieżka",
  "cantar":"śpiewać","casa":"dom","casi":"prawie","comer":"jeść",
  "como":"jak / jako","comprender":"rozumieć","con":"z","conocer":"znać / poznać",
  "constante":"stały / stała","correcto":"poprawny","cuando":"kiedy / gdy",
  "cuerpo":"ciało","dar":"dawać","de":"z / od / o","debe":"powinien / musi",
  "decir":"mówić / powiedzieć","del":"z / od (skrócone)","después":"potem / po",
  "día":"dzień","dificultad":"trudność","dificultades":"trudności",
  "diversas":"różnorodne","donde":"gdzie","durante":"podczas / przez",
  "educación":"edukacja / wykształcenie","ejercicio":"ćwiczenie",
  "ejercicios":"ćwiczenia","el":"the (m.)","ella":"ona","ellas":"one",
  "ellos":"oni","emoción":"emocja","en":"w / na","encontrar":"znajdować / znaleźć",
  "entonces":"więc / wtedy","entre":"między / wśród","escribir":"pisać",
  "español":"hiszpański / Hiszpan","españa":"Hiszpania","estar":"być (stan/miejsce)",
  "este":"ten / ten (adj.)","estructura":"struktura","estudiante":"uczeń / student",
  "estudiar":"uczyć się / studiować","examen":"egzamin","expresión":"wyrażenie",
  "extranjero":"obcokrajowiec / zagraniczny","fácil":"łatwy","falsos":"fałszywi",
  "familia":"rodzina","fin":"cel / koniec","forma":"forma / sposób","frases":"zdania / wyrażenia",
  "futuro":"przyszłość / czas przyszły","gramática":"gramatyka",
  "gran":"wielki / duży","grande":"duży / wielki","gracias":"dziękuję",
  "haber":"być (aux.) / mieć","habitual":"zwykły / habitualny",
  "hablar":"mówić / rozmawiać","hacer":"robić / zrobić","hechas":"gotowe",
  "historia":"historia","hotel":"hotel","hoy":"dzisiaj","humano":"ludzki",
  "importante":"ważny","imperfecto":"czas przeszły niedokonany",
  "indefinido":"czas przeszły dokonany","irregular":"nieregularny",
  "juntos":"razem","la":"the (f.)","las":"the (pl.f.)","latín":"łacina",
  "leer":"czytać","lengua":"język","léxico":"leksyka","lo":"to / go",
  "los":"the (pl.)","lugar":"miejsce","luz":"światło","llegar":"przychodzić / przybywać",
  "materiales":"materiały","mientras":"podczas gdy / tymczasem",
  "millones":"miliony","mismo":"ten sam / sam","modismos":"idiomy",
  "mundo":"świat","muy":"bardzo","nativos":"rodzimi","nivel":"poziom",
  "no":"nie","noche":"noc","nosotros":"my","nuevo":"nowy","nunca":"nigdy",
  "o":"lub / albo","oral":"ustny","oraciones":"zdania","otra":"inna",
  "otras":"inne","otro":"inny","país":"kraj","palabras":"słowa",
  "para":"dla / żeby / na","pasado":"przeszłość / miniony","pero":"ale / lecz",
  "poder":"móc / potrafić","por":"przez / za / po","porque":"ponieważ / bo",
  "posible":"możliwe","práctica":"praktyka","primaria":"szkoła podstawowa",
  "puede":"może","puertas":"drzwi","que":"że / który / co","querer":"chcieć / kochać",
  "regiones":"regiony","regular":"regularny","ricas":"bogate","retos":"wyzwania",
  "saber":"wiedzieć / umieć","salud":"zdrowie","se":"się","secundaria":"szkoła średnia",
  "ser":"być (tożsamość/charakter)","si":"jeśli / czy","siempre":"zawsze",
  "sin":"bez","sino":"lecz / ale raczej","sobre":"o / na / ponad",
  "son":"są","su":"jego / jej / ich","subjuntivo":"tryb łączący",
  "sus":"jego / jej / ich (pl.)","también":"również / także","tan":"tak (bardzo)",
  "te":"ci / cię / sobie","tener":"mieć","texto":"tekst","tiempo":"czas / pogoda",
  "tiempos":"czasy","todo":"wszystko / cały","todos":"wszyscy / wszystkie",
  "trabajo":"praca","traducción":"tłumaczenie","un":"jeden / pewien",
  "una":"jedna / pewna","unas":"kilka (f.)","unos":"kilka (m.)","usar":"używać",
  "varios":"kilka / różne","ver":"widzieć / oglądać","verbales":"czasownikowe",
  "verbos":"czasowniki","vida":"życie","viajes":"podróże","vocabulario":"słownictwo",
  "vosotros":"wy","y":"i","ya":"już","yo":"ja","también":"również",
};

function translateText(raw) {
  const word = raw.toLowerCase().replace(/[¡!¿?,;:.«»"()\n\r]/g, '').trim();
  // direct hit
  if (DICT[word]) return DICT[word];
  // try stripping leading/trailing common words for short phrases
  if (raw.includes(' ')) {
    const parts = raw.split(/\s+/)
      .map(w => w.toLowerCase().replace(/[^a-záéíóúüñ]/g, ''))
      .filter(Boolean);
    const hits = parts.map(p => DICT[p]).filter(Boolean);
    if (hits.length) return hits.join(' / ');
  }
  return null;
}

/* ── TOAST ─────────────────────────────────────────────── */
function showToast(msg, type = 'info') {
  let el = document.getElementById('_portal_toast');
  if (!el) {
    el = document.createElement('div');
    el.id = '_portal_toast';
    el.style.cssText = `
      position:fixed;bottom:1.5rem;left:50%;
      transform:translateX(-50%) translateY(80px);
      background:#fff;color:#111;border-radius:999px;
      padding:.6rem 1.6rem;font-size:.85rem;font-weight:700;
      box-shadow:0 8px 28px rgba(0,0,0,.25);z-index:99999;
      transition:transform .35s cubic-bezier(.34,1.56,.64,1),opacity .35s;
      opacity:0;white-space:nowrap;font-family:'DM Sans',sans-serif;
      pointer-events:none;`;
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.style.background = type === 'ok' ? '#3ecf8e' : type === 'err' ? '#e84545' : '#fff';
  el.style.color = type === 'info' ? '#111' : '#fff';
  el.style.transform = 'translateX(-50%) translateY(0)';
  el.style.opacity = '1';
  clearTimeout(el._t);
  el._t = setTimeout(() => {
    el.style.transform = 'translateX(-50%) translateY(80px)';
    el.style.opacity = '0';
  }, 2400);
}

/* ── TRANSLATE TOOLTIP ─────────────────────────────────── */
function initTranslateTooltip() {
  // Build tooltip DOM
  const tip = document.createElement('div');
  tip.id = '_portal_tip';
  tip.style.cssText = `
    position:fixed;background:#fff;color:#111;border-radius:12px;
    padding:.6rem .5rem .5rem;box-shadow:0 8px 40px rgba(0,0,0,.4);
    z-index:99998;display:none;flex-direction:column;gap:.35rem;
    min-width:190px;max-width:290px;font-family:'DM Sans',sans-serif;`;

  tip.innerHTML = `
    <div id="_tip_word" style="font-size:.75rem;color:#888;padding:0 .3rem;
      font-style:italic;overflow:hidden;text-overflow:ellipsis;white-space:nowrap"></div>
    <button id="_tip_btn" style="display:flex;align-items:center;gap:.5rem;
      background:#e84545;color:#fff;border:none;border-radius:8px;
      font-size:.84rem;font-weight:700;padding:.55rem .8rem;cursor:pointer;
      width:100%;font-family:'DM Sans',sans-serif;">🔍 Traducir al polaco</button>
    <div id="_tip_result" style="display:none;background:#f0faf5;border-radius:8px;
      padding:.55rem .8rem;font-size:.85rem;color:#1a6641;font-weight:600;line-height:1.4"></div>
    <button id="_tip_save" style="display:none;background:#3ecf8e;color:#fff;
      border:none;border-radius:8px;font-size:.8rem;font-weight:700;
      padding:.5rem .8rem;cursor:pointer;width:100%;font-family:'DM Sans',sans-serif;">
      💾 Guardar en vocabulario</button>`;
  document.body.appendChild(tip);

  const tipWord   = document.getElementById('_tip_word');
  const tipBtn    = document.getElementById('_tip_btn');
  const tipResult = document.getElementById('_tip_result');
  const tipSave   = document.getElementById('_tip_save');

  let cur = { word: '', translation: '', context: '' };

  function show(x, y) {
    const tw = 290, th = 160;
    let left = x, top = y + 14;
    if (left + tw > window.innerWidth  - 8) left = window.innerWidth  - tw - 8;
    if (top  + th > window.innerHeight - 8) top  = y - th - 10;
    tip.style.left    = Math.max(4, left) + 'px';
    tip.style.top     = Math.max(4, top)  + 'px';
    tip.style.display = 'flex';
  }

  function hide() {
    tip.style.display   = 'none';
    tipResult.style.display = 'none';
    tipSave.style.display   = 'none';
    tipBtn.textContent  = '🔍 Traducir al polaco';
    tipBtn.disabled     = false;
  }

  document.addEventListener('mouseup', e => {
    if (tip.contains(e.target)) return;
    const sel = window.getSelection();
    const raw = sel ? sel.toString().trim() : '';
    if (!raw || raw.length > 120) { hide(); return; }

    cur = { word: raw, translation: '', context: '' };

    // grab context
    try {
      const txt = sel.getRangeAt(0).commonAncestorContainer.textContent || '';
      const idx = txt.indexOf(raw);
      if (idx !== -1) {
        const s = Math.max(0, idx - 35), en = Math.min(txt.length, idx + raw.length + 35);
        cur.context = txt.slice(s, en).replace(/\s+/g, ' ').trim();
      }
    } catch (_) {}

    tipWord.textContent      = `"${raw.length > 42 ? raw.slice(0, 40) + '…' : raw}"`;
    tipResult.style.display  = 'none';
    tipSave.style.display    = 'none';
    tipBtn.textContent       = '🔍 Traducir al polaco';
    tipBtn.disabled          = false;

    const rect = sel.getRangeAt(0).getBoundingClientRect();
    show(rect.left + window.scrollX, rect.bottom + window.scrollY);
  });

  document.addEventListener('mousedown', e => {
    if (!tip.contains(e.target)) hide();
  });

  tipBtn.addEventListener('click', () => {
    tipBtn.textContent = '⏳ Buscando…';
    tipBtn.disabled    = true;
    setTimeout(() => {
      const tr = translateText(cur.word);
      cur.translation = tr || '(sin traducción automática — puedes guardarlo manualmente)';
      tipResult.innerHTML    = `<strong>🇵🇱</strong> ${cur.translation}`;
      tipResult.style.display = 'block';
      tipSave.style.display   = 'block';
      tipBtn.textContent = '🔍 Traducir al polaco';
      tipBtn.disabled    = false;
    }, 300);
  });

  tipSave.addEventListener('click', () => {
    const ok = vocabAdd({
      word:        cur.word,
      translation: cur.translation,
      context:     cur.context.length > 70 ? cur.context.slice(0, 67) + '…' : cur.context,
    });
    if (ok) {
      showToast('💾 Guardado en vocabulario', 'ok');
      // refresh vocab box if visible on this page
      if (typeof renderVocabBox === 'function') renderVocabBox();
      updateNavCount();
    } else {
      showToast('Ya estaba guardada ✓', 'info');
    }
    hide();
    window.getSelection()?.removeAllRanges();
    document.dispatchEvent(new Event('_vocabUpdated'));
  });
}

/* ── NAV COUNT BADGE ────────────────────────────────────── */
function updateNavCount() {
  const el = document.getElementById('_nav_vocab_count');
  if (el) el.textContent = vocabLoad().length;
}

/* ── ACTIVE NAV LINK ────────────────────────────────────── */
function markActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('._portal_nav_link').forEach(a => {
    const href = a.getAttribute('href') || '';
    a.classList.toggle('_nav_active', href === page || href.startsWith(page));
  });
}

/* ── INIT ON DOM READY ──────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initTranslateTooltip();
  updateNavCount();
  markActiveNav();
});
