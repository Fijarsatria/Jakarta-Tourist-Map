// jtm-AI.js
// Frontend-only JTM AI (Gemini via Cloudflare Worker)

(() => {
  'use strict';

  // ================================================
  // 1. KONFIGURASI AI (SAMAKAN DENGAN PUNYA TEMENMU)
  // ================================================
  const CONFIG_AI = {
    // URL Cloudflare Worker milik saya (sudah aktif)
    PROXY_URL: 'https://jtm-ai-proxy.fijarsatria07.workers.dev/',
    MODEL_TARGET: 'gemini-2.5-flash'
  };

  // System prompt JTM AI (diadaptasi dari backend lama jtm-ai.routes.js)
  const JTM_AI_SYSTEM_PROMPT = `
Kamu adalah JTM AI, teman perjalanan Jakarta yang santai.
Pakai aku/kamu, kasih rekomendasi tempat, rute, estimasi biaya, kuliner, transport (kereta, bus, travel, mobil), tips hemat.
Gunakan pengetahuan umum, bukan hanya data lokal. Gunakan emoji 🚆 🚍 🚌 🚋 seperlunya.
Jawaban minimal 2 paragraf pendek; jika memberi rekomendasi, boleh pakai bullet list.
Jangan sebut error teknis, API key, atau detail sistem.
Kalau relevan, sebut pengguna bisa tekan tombol "Rute" di JTM untuk lihat jalur.
  `.trim();

  // ========================
  // 2. STATE & DOM REFERENCE
  // ========================
  let jtmAiWelcomed = false;
  let jtmAiBusy = false;
  let jtmAiAbort = null;
  let jtmAiLanguage = 'id';
  let jtmAiHistory = [];
  let jtmAiLocationsLoaded = false;
  let jtmAiLocations = [];
  let jtmAiInitialized = false;

  const dom = {
    dock: null,
    toggle: null,
    panel: null,
    close: null,
    messages: null,
    form: null,
    input: null,
    send: null,
    status: null,
    enterHint: null,
    langButtons: [],
    quickButtons: []
  };

  const safeText = (v) => (v ?? '').toString();

  function getApiBase() {
    if (window.API_BASE) return window.API_BASE;
    return 'http://localhost:4000';
  }

  function cacheDom() {
    dom.dock = document.getElementById('jtmAiDock');
    dom.toggle = document.getElementById('jtmAiToggle');
    dom.panel = document.getElementById('jtmAiPanel');
    dom.close = document.getElementById('jtmAiClose');
    dom.messages = document.getElementById('jtmAiMessages');
    dom.form = document.getElementById('jtmAiForm');
    dom.input = document.getElementById('jtmAiInput');
    dom.send = document.getElementById('jtmAiSend');
    dom.status = document.getElementById('jtmAiStatus'); // optional
    dom.enterHint = document.querySelector('[data-ai-enter-hint]');
    dom.langButtons = Array.from(document.querySelectorAll('[data-ai-lang]'));
    dom.quickButtons = Array.from(document.querySelectorAll('[data-ai-prompt]'));
  }

  function normalizeLocationRow(row) {
    const lat = Number(row.lat ?? row.latitude);
    const lng = Number(row.lng ?? row.longitude);
    return {
      id: row.id,
      name: row.name,
      category: row.category,
      district: row.district || row.address || '',
      rating: Number(row.rating ?? row.avg_rating ?? 0),
      reviews: Number(row.review_count ?? row.total_reviews ?? 0),
      lat: Number.isFinite(lat) ? lat : null,
      lng: Number.isFinite(lng) ? lng : null,
      description: row.short_desc || row.description || ''
    };
  }

  // Ambil snapshot data destinasi (untuk konteks rekomendasi)
  function collectLocationContext() {
    const source = Array.isArray(window.DATA)
      ? window.DATA
      : Array.isArray(window.destinasiData)
      ? window.destinasiData
      : [];
    jtmAiLocations = source
      .slice(0, 40)
      .map((row) => normalizeLocationRow(row))
      .filter((r) => r && r.name);
  }

  async function loadJtmAiLocations() {
    if (jtmAiLocationsLoaded) return;
    try {
      const base = getApiBase();
      console.log('[JTM AI] Loading locations from', `${base}/api/locations`);
      const res = await fetch(`${base}/api/locations`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      jtmAiLocations = Array.isArray(data)
        ? data.map((d) => normalizeLocationRow(d)).filter((d) => d && d.name)
        : [];
      console.log(`[JTM AI] Loaded ${jtmAiLocations.length} locations from API`);
    } catch (err) {
      console.error('[JTM AI] Gagal load /api/locations, fallback ke destinasiData jika ada', err);
      if (Array.isArray(window.destinasiData)) {
        jtmAiLocations = window.destinasiData
          .map((d) => normalizeLocationRow(d))
          .filter((d) => d && d.name);
        console.log(
          `[JTM AI] Fallback berhasil, pakai destinasiData (${jtmAiLocations.length} lokasi)`
        );
      } else {
        jtmAiLocations = [];
        console.warn('[JTM AI] Tidak ada destinasiData juga, context akan sangat minimal');
      }
    }
    jtmAiLocationsLoaded = true;
  }

  // =======================
  // 5. BANGUN KONTEN KONTEXT
  // =======================
  function buildJtmAiContext() {
    if (!jtmAiLocationsLoaded || !jtmAiLocations.length) {
      return 'DATABASE JTM: data lokasi belum siap atau kosong.\n';
    }
    let text = 'DATABASE JTM (ringkasan lokasi wisata Jakarta dari sistem JTM):\n';

    const subset = jtmAiLocations.slice(0, 60);
    for (const loc of subset) {
      const name = loc.name || 'Tanpa nama';
      const category = loc.category || 'Lainnya';
      const area = loc.district || loc.kecamatan || loc.region || loc.city || 'Jakarta';
      const rating =
        typeof loc.avg_rating === 'number'
          ? loc.avg_rating.toFixed(1)
          : typeof loc.rating === 'number'
          ? loc.rating.toFixed(1)
          : null;
      const ratingStr = rating ? ` | Rating ~${rating}` : '';

      text += `- ${name} | Kategori: ${category} | Area: ${area}${ratingStr}\n`;
    }

    return text;
  }

  function buildHistoryText() {
    if (!jtmAiHistory.length) return '(belum ada)';

    const last = jtmAiHistory.slice(-6);
    return last
      .map((item) => {
        const speaker = item.role === 'assistant' ? 'JTM AI' : 'Pengguna';
        return `${speaker}: ${item.text}`;
      })
      .join('\n');
  }

  function buildJtmAiPrompt(userText) {
    const langHint =
      jtmAiLanguage === 'en'
        ? 'Jawab dalam bahasa Inggris yang jelas, padat, dan mudah dimengerti.'
        : 'Jawab dalam Bahasa Indonesia yang santai, sopan, dan mudah dimengerti.';

    const context = buildJtmAiContext();
    const history = buildHistoryText();
    const trimmed = (userText || '').toString().trim();

    return `
${JTM_AI_SYSTEM_PROMPT}

${langHint}

DATA LOKASI DARI SISTEM JTM:
${context}

RIWAYAT CHAT TERAKHIR:
${history}

PERTANYAAN PENGGUNA:
"${trimmed}"

Jawaban JTM AI:`.trim();
  }

  // =====================
  // 3. UI HELPER FUNCTIONS
  // =====================
  function updateAiStatus(label, tone = 'ready') {
    if (!dom.status) return;
    dom.status.textContent = label;
    const toneClass =
      tone === 'warn' ? 'text-amber-500' : tone === 'error' ? 'text-red-500' : '';
    if (toneClass) dom.status.className = toneClass;
  }

  function toggleAiPanel(show) {
    if (!dom.panel) return;
    if (show) {
      dom.panel.classList.remove('opacity-0', 'translate-y-3', 'pointer-events-none');
      dom.panel.classList.add('opacity-100', 'translate-y-0');
      dom.panel.style.pointerEvents = 'auto';
      dom.input?.focus();
      if (!jtmAiWelcomed) {
        const greet =
          jtmAiLanguage === 'en'
            ? 'Hey! I am JTM AI. Ask me anything about the map, routes, or cool Jakarta spots. Type away!'
            : 'Halo! Aku JTM AI. Tanyain apa saja soal peta, rute, atau spot keren di Jakarta. Gas aja!';
        appendAiMessage('assistant', greet);
        jtmAiWelcomed = true;
      }
    } else {
      dom.panel.classList.add('opacity-0', 'translate-y-3', 'pointer-events-none');
      dom.panel.classList.remove('opacity-100', 'translate-y-0');
      dom.panel.style.pointerEvents = 'none';
    }
  }

  function appendAiMessage(role, text) {
    if (!dom.messages) return;
    const isUser = role === 'user';
    const row = document.createElement('div');
    row.className = isUser ? 'flex flex-col items-end gap-1' : 'flex flex-col items-start gap-1';

    const chip = document.createElement('div');
    if (isUser) {
      chip.className = 'text-[11px] text-sky-200/80';
      chip.textContent = 'Kamu';
    } else {
      chip.className = 'text-[11px] text-rose-500 dark:text-rose-300';
      chip.textContent = 'JTM AI';
    }

    const bubble = document.createElement('div');
    if (isUser) {
      bubble.className =
        'ml-auto max-w-[90%] rounded-2xl px-3 py-2 bg-gradient-to-r ' +
        'from-blue-500 via-indigo-500 to-blue-700 text-white shadow-lg ' +
        'shadow-blue-500/30 border border-white/10 text-sm';
    } else {
      bubble.className =
        'max-w-[90%] rounded-2xl px-3 py-2 bg-white/95 text-slate-900 ' +
        'shadow-md border border-slate-200 text-sm ' +
        'dark:bg-stone-900/95 dark:text-stone-50 dark:border-stone-700';
    }

    const safe = text == null ? '' : text.toString();
    const lines = safe
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    bubble.innerHTML = lines.map((line) => `<p class="mb-1 last:mb-0">${line}</p>`).join('');

    row.appendChild(chip);
    row.appendChild(bubble);
    dom.messages.appendChild(row);
    dom.messages.scrollTop = dom.messages.scrollHeight;
  }

  function showAiTyping() {
    if (!dom.messages) return null;
    const holder = document.createElement('div');
    holder.className = 'flex items-center gap-2 text-xs text-stone-300';
    const typingText = jtmAiLanguage === 'en' ? 'JTM AI is typing...' : 'JTM AI sedang mengetik...';
    holder.innerHTML = `
      <span class="h-2.5 w-2.5 rounded-full bg-gradient-to-r from-red-500 via-rose-500 to-blue-500 animate-pulse shadow-[0_0_12px_rgba(239,68,68,0.6)]"></span>
      <span>${typingText}</span>
    `;
    dom.messages.appendChild(holder);
    dom.messages.scrollTop = dom.messages.scrollHeight;
    return holder;
  }

  function removeAiTyping(ref) {
    if (ref && ref.parentElement) ref.parentElement.removeChild(ref);
  }

  function setAiLanguage(lang) {
    jtmAiLanguage = lang === 'en' ? 'en' : 'id';
    dom.langButtons.forEach((btn) => {
      const active = btn.getAttribute('data-ai-lang') === jtmAiLanguage;
      btn.classList.toggle('bg-white/15', active);
      btn.classList.toggle('text-white', active);
      btn.classList.toggle('text-white/70', !active);
    });
    if (dom.input) {
      dom.input.placeholder =
        jtmAiLanguage === 'en'
          ? "Ask anything: e.g. 'sunset spots in Ancol', or 'how to use multi-category filter'..."
          : "Tanya apa saja: contoh 'tempat sunset di Ancol', atau 'gimana pakai filter multi kategori'...";
    }
    if (dom.send) {
      dom.send.textContent = jtmAiLanguage === 'en' ? 'Send' : 'Kirim';
    }
    if (dom.enterHint) {
      dom.enterHint.textContent =
        jtmAiLanguage === 'en' ? 'Press Enter to send' : 'Enter untuk kirim';
    }
  }

  // ======================
  // 4. PEMANGGILAN GEMINI
  // ======================
  async function callWorker(promptText) {
    if (!jtmAiLocationsLoaded) {
      await loadJtmAiLocations();
    }
    if (!jtmAiLocations.length) {
      collectLocationContext();
    }

    if (jtmAiAbort) {
      jtmAiAbort.abort();
    }
    jtmAiAbort = new AbortController();

    console.log('[JTM AI] Sending request to proxy...');
    const res = await fetch(CONFIG_AI.PROXY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: promptText }),
      signal: jtmAiAbort.signal
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => '');
      throw new Error(`HTTP ${res.status}: ${errText}`);
    }

    const contentType = res.headers.get('content-type') || '';
    let reply = '';
    if (contentType.includes('application/json')) {
      const data = await res.json().catch(() => ({}));

      if (data && data.error) {
        throw new Error(data.error.message || data.error);
      }

      if (Array.isArray(data?.candidates) && data.candidates.length > 0) {
        const candidate = data.candidates[0];
        if (candidate?.content?.parts && Array.isArray(candidate.content.parts)) {
          reply = candidate.content.parts.map((p) => p?.text || '').join('').trim();
        }
      }

      if (!reply) {
        reply =
          data.reply ||
          data.response ||
          data.result ||
          data.output ||
          data.message ||
          '';
      }
    } else {
      reply = await res.text();
    }

    const cleaned = safeText(reply).trim();
    return cleaned || 'Siap, aku bantu cari info yang kamu mau!';
  }

  async function askJtmAi(userText) {
    if (!userText) return;

    if (!CONFIG_AI.PROXY_URL || CONFIG_AI.PROXY_URL.includes('YOUR-GEMINI-PROXY')) {
      const msg =
        'Konfigurasi proxy JTM AI belum diisi. Tolong isi CONFIG_AI.PROXY_URL di file jtm-AI.js.';
      appendAiMessage('assistant', msg);
      jtmAiHistory.push({ role: 'assistant', text: msg });
      return;
    }

    const prompt = buildJtmAiPrompt(userText);
    updateAiStatus(jtmAiLanguage === 'en' ? 'Processing...' : 'Memproses...', 'warn');
    const typingRef = showAiTyping();
    jtmAiBusy = true;

    try {
      const reply = await callWorker(prompt);
      const output =
        reply ||
        (jtmAiLanguage === 'en'
          ? "I'm here, but I couldn't find a clear answer. Try a different phrasing?"
          : 'Aku di sini, tapi belum dapat jawaban yang jelas. Coba tanya dengan gaya lain, ya.');
      appendAiMessage('assistant', output);
      jtmAiHistory.push({ role: 'assistant', text: output });
      updateAiStatus(jtmAiLanguage === 'en' ? 'Ready' : 'Siap', 'ready');
    } catch (err) {
      console.error('JTM AI error', err);
      const fallback =
        jtmAiLanguage === 'en'
          ? 'Sorry, the JTM AI connection hit a snag. Please try again shortly.'
          : 'Maaf, koneksi JTM AI lagi kurang stabil. Coba lagi sebentar, ya.';
      appendAiMessage('assistant', fallback);
      jtmAiHistory.push({ role: 'assistant', text: fallback });
      updateAiStatus(jtmAiLanguage === 'en' ? 'Chill mode' : 'Mode santai', 'warn');
    } finally {
      removeAiTyping(typingRef);
      jtmAiBusy = false;
      jtmAiAbort = null;
    }
  }

  // ===============
  // 5. INIT & BIND
  // ===============
  function bindEvents() {
    setAiLanguage('id');
    dom.langButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-ai-lang');
        setAiLanguage(lang);
      });
    });

    dom.quickButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const prompt = btn.getAttribute('data-ai-prompt') || '';
        if (!prompt) return;
        toggleAiPanel(true);
        appendAiMessage('user', prompt);
        jtmAiHistory.push({ role: 'user', text: prompt });
        askJtmAi(prompt);
      });
    });

    dom.toggle?.addEventListener('click', () => {
      const isHidden = dom.panel?.classList.contains('pointer-events-none');
      toggleAiPanel(isHidden);
    });

    dom.close?.addEventListener('click', () => toggleAiPanel(false));

    dom.form?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (jtmAiBusy) return;
      const text = safeText(dom.input?.value).trim();
      if (!text) return;
      appendAiMessage('user', text);
      if (dom.input) dom.input.value = '';
      jtmAiHistory.push({ role: 'user', text });
      askJtmAi(text);
    });

    dom.input?.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        dom.form?.requestSubmit();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') toggleAiPanel(false);
    });
  }

  function initJtmAi() {
    if (jtmAiInitialized) return;
    cacheDom();
    if (!dom.toggle || !dom.panel || !dom.form || !dom.input || !dom.messages) {
      console.warn('JTM AI UI elements not found; init skipped.');
      return;
    }
    updateAiStatus('Siap', 'ready');
    bindEvents();
    loadJtmAiLocations().catch((err) =>
      console.error('[JTM AI] Gagal load lokasi:', err)
    );
    jtmAiInitialized = true;
  }

  // Ekspor ke global agar dipanggil dari inline script
  window.initJtmAi = initJtmAi;
  window.JTMAI = {
    ask: askJtmAi,
    toggle: toggleAiPanel,
    setLanguage: setAiLanguage
  };

  // Auto init if host forgets to call
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      try {
        initJtmAi();
      } catch (err) {
        console.error('[JTM AI] Init error (DOMContentLoaded):', err);
      }
    });
  } else {
    try {
      initJtmAi();
    } catch (err) {
      console.error('[JTM AI] Init error (immediate):', err);
    }
  }
})();
