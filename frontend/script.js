document.addEventListener('DOMContentLoaded', () => {

      // ===== PROFILE MENU (DESKTOP + MOBILE) =====
const mobileProfileBtn = document.getElementById('mobileProfileBtn');
const mobileProfileMenu = document.getElementById('mobileProfileMenu');
const mobileProfileContent = document.getElementById('mobileProfileContent');

const desktopProfileBtn = document.getElementById('desktopProfileBtn');
const desktopProfileMenu = document.getElementById('desktopProfileMenu');
const desktopProfileContent = document.getElementById('desktopProfileContent');

window.mobileProfileMenu = mobileProfileMenu;
window.desktopProfileMenu = desktopProfileMenu;

function updateMobileProfileUI() {
  if (!mobileProfileContent && !desktopProfileContent) return;

  let user = null;
  let token = null;
  try {
    user = JSON.parse(localStorage.getItem('jtm_user') || 'null');
    token = localStorage.getItem('jtm_token');
  } catch (_) {
    user = null;
    token = null;
  }

  let html = '';

  if (token && user) {
    // User sudah login: tampilkan nama, email, Favorit, Admin (jika ada), Logout
    html = `
      <div class="px-4 py-3 border-b border-stone-100 dark:border-stone-800">
        <p class="font-semibold text-stone-900 dark:text-white leading-tight truncate">
          ${user.name}
        </p>
        <p class="text-xs text-stone-500 dark:text-stone-400 truncate">
          ${user.email}
        </p>
      </div>

      <!-- Favorit Saya -->
      <button
        type="button"
        onclick="openFavoritesModal(); mobileProfileMenu?.classList.add('hidden'); desktopProfileMenu?.classList.add('hidden');"
        class="w-full flex items-center gap-2 px-4 py-2.5 text-sm
               text-stone-800 dark:text-stone-100
               bg-transparent hover:bg-stone-50 dark:hover:bg-stone-800
               transition">
        <span>❤️</span>
        <span>Favorit Saya</span>
      </button>

      ${user.role === 'admin' ? `
        <button
          type="button"
          onclick="openAdminPanel(); mobileProfileMenu?.classList.add('hidden'); desktopProfileMenu?.classList.add('hidden');"
          class="w-full flex items-center gap-2 px-4 py-2.5 text-sm
                 text-blue-600 dark:text-blue-400
                 bg-transparent hover:bg-blue-50/10 dark:hover:bg-stone-800
                 transition">
          <span>⚡</span>
          <span>Admin Panel</span>
        </button>
      ` : ''}

      <!-- Logout -->
      <button
        type="button"
        onclick="logout(); mobileProfileMenu?.classList.add('hidden'); desktopProfileMenu?.classList.add('hidden');"
        class="w-full flex items-center gap-2 px-4 py-2.5 text-sm
               text-red-600
               bg-transparent hover:bg-red-50/10 dark:hover:bg-red-900/20
               transition">
        <span>🚪</span>
        <span>Logout</span>
      </button>
    `;
  } else {
    // Belum login
    html = `
      <div class="px-4 py-3 text-sm">
        <p class="font-semibold mb-1 text-stone-900 dark:text-white">
          Masuk ke JTM
        </p>
        <p class="text-xs text-stone-500 dark:text-stone-400 mb-3">
          Login untuk menyimpan destinasi favorit Anda.
        </p>
        <button
          type="button"
          onclick="openAuthModal('login'); mobileProfileMenu?.classList.add('hidden'); desktopProfileMenu?.classList.add('hidden');"
          class="w-full py-2.5 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-700 transition">
          Login / Register
        </button>
      </div>
    `;
  }

  if (mobileProfileContent) mobileProfileContent.innerHTML = html;
  if (desktopProfileContent) desktopProfileContent.innerHTML = html;
}

// toggle buka / tutup
if (mobileProfileBtn && mobileProfileMenu) {
  mobileProfileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mobileProfileMenu.classList.toggle('hidden');
  });
}

if (desktopProfileBtn && desktopProfileMenu) {
  desktopProfileBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    desktopProfileMenu.classList.toggle('hidden');
  });
}

// klik di luar → tutup semua
document.addEventListener('click', (e) => {
  if (mobileProfileMenu && !mobileProfileMenu.classList.contains('hidden')) {
    if (!mobileProfileMenu.contains(e.target) &&
        !mobileProfileBtn.contains(e.target)) {
      mobileProfileMenu.classList.add('hidden');
    }
  }
  if (desktopProfileMenu && !desktopProfileMenu.classList.contains('hidden')) {
    if (!desktopProfileMenu.contains(e.target) &&
        !desktopProfileBtn.contains(e.target)) {
      desktopProfileMenu.classList.add('hidden');
    }
  }
});

updateMobileProfileUI();
// Update UI saat status auth berubah
window.addEventListener('jtm-auth-changed', updateMobileProfileUI);
      // ===== Seed data (fallback hardcode) =====
      let DATA = Array.isArray(window.destinasiData) ? window.destinasiData : [];
      window.DATA = DATA;

      // ===== Elements =====
      const categoryGridContainer = document.getElementById('categoryGridContainer');
      const listDesktop = document.getElementById('list');
      const listMobile = document.getElementById('listMobile');
      const themeToggle = document.getElementById('themeToggle');
      const searchInput = document.getElementById('search');
      const searchResults = document.getElementById('searchResults');
      const sheet = document.getElementById('sheet');
      const locateBtn = document.getElementById('locateBtn');
      const scrollDownBtn = document.getElementById('scroll-down-btn');
      if (scrollDownBtn) {
        scrollDownBtn.addEventListener('click', () => {
          const target = document.getElementById('jtm-intro-hero-section');
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        });
      }
      const jtmAiDock = document.getElementById('jtmAiDock');
      const jtmAiToggle = document.getElementById('jtmAiToggle');
      const jtmAiPanel = document.getElementById('jtmAiPanel');
      const jtmAiClose = document.getElementById('jtmAiClose');
      const jtmAiMessages = document.getElementById('jtmAiMessages');
      const jtmAiForm = document.getElementById('jtmAiForm');
      const jtmAiInput = document.getElementById('jtmAiInput');
      const jtmAiSend = document.getElementById('jtmAiSend');
      const jtmAiStatus = document.getElementById('jtmAiStatus'); // may be null (badge removed by design)
      const jtmAiEnterHint = document.querySelector('[data-ai-enter-hint]');
      const langButtons = Array.from(document.querySelectorAll('[data-ai-lang]'));

      const VIBES_CONFIG = [
        {
          id: 'sunset-skyline',
          title: 'Sunset & Skyline',
          emoji: '🌅',
          description: 'Citylight, rooftop, dan jalur sunset.',
          destinationIds: [55, 32, 136, 130]
        },
        {
          id: 'kuliner-malam',
          title: 'Kuliner Malam',
          emoji: '🌶',
          description: 'Street food sampai waterfront dining.',
          destinationIds: [18, 23, 130, 159]
        },
        {
          id: 'nightlife-citylight',
          title: 'Nightlife & Citylight',
          emoji: '🌃',
          description: 'Spot malam dengan view lampu kota.',
          destinationIds: [136, 32, 130, 55]
        },
        {
          id: 'family-friendly',
          title: 'Family Friendly',
          emoji: '👨👩👧',
          description: 'Aktivitas aman buat anak & keluarga.',
          destinationIds: [74, 79, 131, 132, 65]
        },
        {
          id: 'heritage-museum',
          title: 'Heritage & Museum',
          emoji: '🏛',
          description: 'Rute sejarah, museum, dan ikon kota tua.',
          destinationIds: [56, 30, 5, 6, 4]
        },
        {
          id: 'budget-day',
          title: 'Low Budget Day',
          emoji: '💸',
          description: 'Taman gratis dan area jalan kaki santai.',
          destinationIds: [68, 69, 65, 56]
        },
        {
          id: 'instagrammable',
          title: 'Instagrammable Spot',
          emoji: '📸',
          description: 'Tempat foto keren & ready to share.',
          destinationIds: [32, 30, 130, 136]
        }
      ];

      const EVENTS_CONFIG = [
        {
          id: 'pik-weekend',
          title: 'Sunset Weekend di PIK Bay',
          dateText: 'Setiap Sabtu | 16.00 - 22.00',
          description: 'Live music tepi laut, jajan seafood, dan view sunset.',
          tags: ['Kuliner', 'Citylight'],
          destinationIds: [18, 130, 159]
        },
        {
          id: 'heritage-walk',
          title: 'Heritage Walk Kota Tua',
          dateText: 'Sabtu & Minggu | 08.00 - 11.00',
          description: 'Tur jalan kaki singkat ke ikon sejarah Jakarta.',
          tags: ['Heritage', 'Morning'],
          destinationIds: [56, 5, 6, 4]
        },
        {
          id: 'family-ancol',
          title: 'Family Day Ancol',
          dateText: 'Setiap Hari | 09.00 - 17.00',
          description: 'Wahana keluarga, outbound, dan aquarium dalam satu area.',
          tags: ['Family', 'Outdoor'],
          destinationIds: [25, 74, 131, 132]
        },
        {
          id: 'skyline-gbk',
          title: 'Concert & Skyline GBK',
          dateText: 'Jadwal Berubah | Cek Kalender GBK',
          description: 'Konser stadion plus jelajah hutan kota & skywalk.',
          tags: ['Konser', 'Citylight'],
          destinationIds: [65, 32, 55]
        }
      ];

      // Route Pane elements (Now inside infoSidebar)
      const infoSidebarRoutePlannerContainer = document.getElementById('infoSidebarRoutePlannerContainer');
      const rpStart = document.getElementById('rpStart');
      const rpEnd = document.getElementById('rpEnd');
      const rpStartLocate = document.getElementById('rpStartLocate');
      const rpStartPick = document.getElementById('rpStartPick');
      const rpEndPick = document.getElementById('rpEndPick');
      const rpGo = document.getElementById('rpGo');
      const rpSwap = document.getElementById('rpSwap');
      const rpReset = document.getElementById('rpReset');
      const routeList = document.getElementById('routeList');
      const rpStartResults = document.getElementById('rpStartResults');
      const rpEndResults = document.getElementById('rpEndResults');

      // ===== NEW: Toast Notification System =====
      const toastContainer = document.getElementById('toast-container');
      function showToast(message, type = 'info', duration = 4000) {
        if (!toastContainer) return;
        const toast = document.createElement('div');
        toast.className = `toast ${type} pointer-events-auto`;
        toast.textContent = message;
        toastContainer.appendChild(toast);
        // Animate in
        setTimeout(() => toast.classList.add('show'), 10);
        // Animate out
        setTimeout(() => {
          toast.classList.remove('show');
          // Remove from DOM after transition
          toast.addEventListener('transitionend', () => toast.remove());
        }, duration);
      }

      // ===== Theme =====
      function applyTheme() {
        const lsTheme = localStorage.getItem('theme') || 'dark';
        const themeToggleCheckbox = document.getElementById('themeToggle');
        if (lsTheme === 'dark') {
          document.documentElement.classList.add('dark');
          if (themeToggleCheckbox) themeToggleCheckbox.checked = true;
        } else {
          document.documentElement.classList.remove('dark');
          if (themeToggleCheckbox) themeToggleCheckbox.checked = false;
        }
        document.body.classList.add('show-gradient');
      }
      applyTheme();

      if (themeToggle) {
        themeToggle.addEventListener('change', () => {
          if (themeToggle.checked) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
          } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
          }
          setMapLayer(); // Always call to update any map type
        });
      }

      function updateAdminPanelButton() {
        const adminBtn = document.getElementById('adminPanelBtn');
        if (!adminBtn) return;
        let user = null;
        try {
          user = JSON.parse(localStorage.getItem('jtm_user') || 'null');
        } catch (_) {
          user = null;
        }
        if (user && user.role === 'admin') {
          adminBtn.classList.remove('hidden');
        } else {
          adminBtn.classList.add('hidden');
        }
      }

      // ===== State =====
      let activeCategories = [];
      const storedMultiCategories = localStorage.getItem('jtm_active_categories');
      if (storedMultiCategories) {
        try {
          const parsed = JSON.parse(storedMultiCategories);
          if (Array.isArray(parsed)) {
            activeCategories = parsed;
          }
        } catch (_) {
          activeCategories = [];
        }
      } else {
        const legacyCategory = localStorage.getItem('jtm_active_category');
        if (legacyCategory && legacyCategory.trim()) {
          activeCategories = [legacyCategory];
        }
      }
      let currentSort = 'default';
      let userLocation = null; // L.LatLng
      let userLocationCircle = null; // circle overlay
      let userLocationMarker = null; // marker overlay for user's position
      let currentRoute = null; // L.Routing.Control
      let currentRouteLayers = []; // NEW: For manually drawn route lines
      let currentRoutesData = []; // NEW: Store alternatives
      let activeRouteIndex = 0; // NEW: Track selected alternative
      let currentProfile = 'driving';
      let currentModeLabel = 'Mobil';
      const API_BASE = "http://localhost:4000";
      window.API_BASE = API_BASE;
      const JTM_AI_BASE = API_BASE;
      const favoriteIds = new Set();
      let currentSidebarLocationId = null;
      const ROUTING_PROFILES = {
        driving: { isPedestrian: false, showDirectLine: false },
        motor: { isPedestrian: false, showDirectLine: false },
        walking: { isPedestrian: true, showDirectLine: true }
      };
      const FOLLOW_USER_MIN_ZOOM = 17;
      let map;

      // Picker state
      let pickMode = null; // 'start' | 'end' | null
      let destMarker = null;
      let startMarker = null;
      let lastRouteStartLatLng = null;
      let awaitingStartClick = false;
      let directLine = null; // For walking route reference line
      let routeProgressMarker = null; // Animated marker along the route
      let routeAnimationFrame = null; // requestAnimationFrame id
      let routeAnimationToken = 0; // Track concurrent animations
      let routeRequestToken = 0; // Track async routing requests
      let journeyInProgress = false;
      let locationWatcherId = null; // ID for geolocation watcher
      let followUserLocation = false; // Keep map centered on the user while journey runs

      // ===== Map init =====
      map = L.map('map', { zoomControl: false });
      const JKT = L.latLng(-6.1754, 106.8272);
      map.setView(JKT, 12);
      window.jtmMap = map;

      // --- UPDATED Map Layer Logic ---
      const lightTiles = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap contributors' });
      const darkTiles = L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { attribution: '&copy; OpenStreetMap & CartoDB' });

      // High-quality Google Satellite imagery layer
      const googleSatellite = L.tileLayer('https://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}', {
        maxZoom: 20,
        subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
        attribution: '&copy; Google'
      });

      // BARU: Layer Lalu Lintas Google Maps
      const googleTraffic = L.tileLayer('https://{s}.google.com/vt/lyrs=m@221097413,traffic&x={x}&y={y}&z={z}&s=Galile', {
        maxZoom: 20,
        subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
        attribution: '&copy; Google'
      });

      // Clean labels-only layer from CartoDB to overlay on top of the satellite imagery
      const roadLabels = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_only_labels/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; CartoDB',
        pane: 'shadowPane' // Ensures labels are always on top
      });


      let currentMapLayer = localStorage.getItem('jtm_map_layer') || 'default';

      function updateLabelVisibility() {
        const zoom = map.getZoom();
        const mapContainer = map.getContainer();
        if (zoom >= 15) { // Level zoom untuk menampilkan label
          mapContainer.classList.add('show-labels');
        } else {
          mapContainer.classList.remove('show-labels');
        }
      }

      map.on('zoomend', updateLabelVisibility);

      function setMapLayer() {
        const mapContainer = map.getContainer();
        mapContainer.classList.remove('map-dark-traffic'); // Selalu reset kelas filter

        // Remove all potential base layers and labels
        map.removeLayer(lightTiles);
        map.removeLayer(darkTiles);
        map.removeLayer(googleSatellite);
        map.removeLayer(roadLabels);
        map.removeLayer(googleTraffic);

        // Add the correct layer(s) based on selection
        if (currentMapLayer === 'satellite') {
          map.addLayer(googleSatellite); // Base satellite image
          map.addLayer(roadLabels); // Labels on top
        } else if (currentMapLayer === 'traffic') {
          const isDark = document.documentElement.classList.contains('dark');
          if (isDark) {
            mapContainer.classList.add('map-dark-traffic');
          }
          map.addLayer(googleTraffic);
        } else { // 'default'
          const isDark = document.documentElement.classList.contains('dark');
          if (isDark) {
            map.addLayer(darkTiles);
          } else {
            map.addLayer(lightTiles);
          }
        }
      }
      setMapLayer(); // Initial call
      updateLabelVisibility(); // Pengecekan awal untuk label

      function escapeHTML(str) {
        if (typeof str !== 'string') return '';
        return str.replace(/[&<>"']/g, (ch) => ({
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;'
        }[ch]));
      }

      // ===== Icons by category =====
      function iconByCategory(cat, name = '') {
        const colors = {
          'Budaya': '#7c3aed', // violet-600
          'Alam': '#16a34a',   // green-600
          'Edukatif': '#0284c7', // sky-600
          'Hiburan': '#db2777', // pink-600
          'Kuliner': '#f97316', // orange-500
          'Religi': '#ca8a04',  // yellow-500
          'Belanja': '#2563eb', // blue-600
          'Taman': '#16a34a',   // green-600
          'Bahari': '#0891b2' // cyan-600
        };

        const color = colors[cat] || '#B91C1C';
        const safeName = escapeHTML(name);
        const labelHTML = safeName ? `<div class="jtm-marker-label">${safeName}</div>` : '';
        return L.divIcon({
          html: `
        <div class="jtm-marker" style="--marker-color:${color};">
          <div class="jtm-marker-pin"></div>
          ${labelHTML}
        </div>
      `,
          className: 'custom-div-icon',
          iconSize: [24, 32],
          iconAnchor: [12, 32],
          popupAnchor: [0, -32]
        });
      }


      // ===== Custom Start/End icons =====
      function pinIcon(color, label) {
        const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='48' height='64' viewBox='0 0 48 64'>
      <defs>
        <filter id='sh' x='-20%' y='-20%' width='140%' height='140%'>
          <feDropShadow dx='0' dy='2' stdDeviation='2' flood-opacity='0.25'/>
        </filter>
      </defs>
      <path filter='url(#sh)' d='M24 62c-1-8-20-22-20-38A20 20 0 1124 24c0 16-19 30-20 38z' fill='${color}'/>
      <circle cx='24' cy='24' r='11' fill='white'/>
      <text x='24' y='28' font-size='12' font-weight='bold' font-family='Inter, Segoe UI, Arial, sans-serif' text-anchor='middle' fill='${color}'>${label}</text>
    </svg>`;
        return L.icon({
          iconUrl: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
          iconSize: [32, 44],
          iconAnchor: [16, 42],
          popupAnchor: [0, -40]
        });
      }
      const START_ICON = pinIcon('#10b981', 'A');
      const END_ICON = pinIcon('#ef4444', 'B');
      const USER_LOCATION_ICON = L.divIcon({
        html: "<div class='user-location-marker'></div>",
        className: 'user-location-icon',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12]
      });

      // ===== Markers Layer =====
      const markersLayer = L.layerGroup().addTo(map);

      function buildMarkers(list) {
        markersLayer.clearLayers();
        list.forEach(d => {
          const coords = coordsFromData(d);
          if (!coords) return;
          const m = L.marker(coords, { icon: iconByCategory(d.category, d.name || '') });
          m.markerId = d.id; // Store ID on marker

          // NEW: Click event to open info sidebar
          m.on('click', (e) => {
            const clickedId = e.target.markerId;
            const data = DATA.find(item => item.id === clickedId);
            if (data) {
              showInfoSidebar(data);
            }
          });
          markersLayer.addLayer(m);
        });
      }

      // ===== Lists =====
      function cardHTML(d) {
        // rating & review
        const rawRating = Number(d.rating || 0);
        const hasRating = !Number.isNaN(rawRating) && rawRating > 0;

        let ratingColor = 'bg-stone-500'; // default abu kalau nggak ada rating
        if (hasRating) {
          if (rawRating <= 3.0) {
            ratingColor = 'bg-red-500';          // 0–3.0
          } else if (rawRating <= 4.5) {
            ratingColor = 'bg-emerald-500';      // 3.1–4.5
          } else {
            ratingColor = 'bg-sky-500';          // 4.6–5.0
          }
        }

        const ratingText = hasRating ? rawRating.toFixed(1) : '';
        const reviewText = d.review_count
          ? d.review_count.toLocaleString('id-ID')
          : '0';

        const locationMeta = d.district
          ? `${d.category} &bull; ${d.district}`
          : (d.category || 'Kategori tidak diketahui');

        const imgSrc =
          (d.images && d.images[0]) ||
          'https://placehold.co/192x192/e2e8f0/94a3b8?text=Foto';

        return `
<div class="destination-card flex gap-3 p-3 rounded-2xl bg-white/95 dark:bg-stone-900 shadow ring-1 ring-stone-200/80 dark:ring-stone-700/80">
  <!-- Kolom foto + rating -->
  <div class="flex flex-col items-center">
    <div class="w-24 h-24 rounded-xl overflow-hidden bg-stone-200 dark:bg-stone-800 flex-shrink-0">
      <img
        src="${imgSrc}"
        alt="${d.name}"
        class="w-full h-full object-cover"
        onerror="this.onerror=null;this.src='https://placehold.co/192x192/e2e8f0/94a3b8?text=Foto';"
      >
    </div>
    <div class="mt-2 flex flex-col items-center text-[11px] leading-tight">
      <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full font-semibold text-[11px] text-white ${ratingColor}">
         ${ratingText}
      </span>
      <span class="mt-1 text-[10px] text-stone-600 dark:text-stone-300">
        ${reviewText} ulasan
      </span>
    </div>
  </div>

  <!-- Kolom info -->
  <div class="flex-1 min-w-0">
    <div class="text-[11px] font-semibold tracking-wide text-sky-500 uppercase mb-0.5">
      ${d.category || 'Kategori'}
    </div>
    <div class="font-semibold leading-snug text-sm text-stone-900 dark:text-stone-50 line-clamp-2">
      ${d.name}
    </div>
    <div class="text-xs opacity-80 mb-3 text-stone-600 dark:text-stone-300">
      ${locationMeta}
    </div>
    <div class="flex gap-2">
      <button
        class="text-sm px-3 py-1.5 rounded-lg bg-stone-900 text-stone-50 shadow-sm btn-hover-lift"
        onclick="event.stopPropagation(); window.focusAndShowInfo(${d.id});"
      >
        Fokus
      </button>
      <button
        class="text-sm px-3 py-1.5 rounded-lg border border-white/30 text-stone-900 dark:text-stone-100 bg-white/20 dark:bg-stone-900/30 arahkan-btn-style"
        onclick="event.stopPropagation(); window.startRoute ? window.startRoute(${d.id}) : console.log('Route to ${d.id}')"
      >
        Arahkan
      </button>
    </div>
  </div>
</div>`;
      }

      function renderLists(list) {
        if (listDesktop) listDesktop.innerHTML = list.map(cardHTML).join('');
        if (listMobile) listMobile.innerHTML = list.map(cardHTML).join('');
      }

      function toggleCategory(cat) {
        if (!cat) return;
        const alreadyActive = activeCategories.includes(cat);
        activeCategories = alreadyActive
          ? activeCategories.filter(c => c !== cat)
          : [...activeCategories, cat];
        localStorage.setItem('jtm_active_categories', JSON.stringify(activeCategories));
        localStorage.removeItem('jtm_active_category');
        update();
      }

      // ==========================================
      // RENDER KATEGORI (UPDATED: GOOGLE MAPS STYLE)
      // ==========================================
      function renderCategoryGrid() {
        if (!categoryGridContainer) return;

        categoryGridContainer.innerHTML = '';

        const uniqueCategories = [...new Set(DATA.map(item => item.category))];
        uniqueCategories.sort();

        // Container Class sudah diatur di HTML (flex di mobile, grid di desktop)
        // Kita fokus ke styling Button-nya

        uniqueCategories.forEach(cat => {
          const button = document.createElement('button');
          button.dataset.cat = cat;
          
          // Google Maps Style Pill Button
          // w-auto: Ukuran ikut teks (untuk Mobile)
          // md:w-full: Ukuran penuh grid (untuk Desktop)
          // rounded-full: Bentuk Pill
          button.className = `category-btn w-auto md:w-full flex items-center justify-center 
                              px-4 py-2 rounded-full 
                              text-xs md:text-sm font-bold category-font
                              transition-all duration-200 ease-out 
                              border shadow-sm truncate backdrop-blur-md whitespace-nowrap
                              
                              /* Light Mode */
                              bg-white/95 text-stone-600 border-stone-200
                              
                              /* Dark Mode */
                              dark:bg-stone-900/80 dark:text-stone-200 dark:border-white/10
                              
                              /* Hover */
                              hover:shadow-md hover:bg-white dark:hover:bg-white/10
                              active:scale-[0.98]`;
          
          button.textContent = cat;

          button.addEventListener('click', () => {
            toggleCategory(cat);
          });

          categoryGridContainer.appendChild(button);
        });
        
        setTimeout(updateActiveButtonUI, 0); 
      }

      // ==========================================
      // UPDATE UI (FIX: WARNA SESUAI JTM AI)
      // ==========================================
            function updateActiveButtonUI() {
        const buttons = document.querySelectorAll('.category-btn');

        buttons.forEach(btn => {
          const cat = btn.dataset.cat;
          const isActive = activeCategories.includes(cat);

          // cuma toggle class "active", BIARKAN class dasar dari renderCategoryGrid
          btn.classList.toggle('active', isActive);
        });
      }

      // ===== Search & filter =====
      let searchTerm = '';
      function filterData() {
        const t = (searchTerm || '').trim().toLowerCase();
        let filtered = DATA.filter(d => {
          const name = (d.name || '').toLowerCase();
          const address = (d.address || '').toLowerCase();
          const district = (d.district || '').toLowerCase();
          const category = d.category || 'Lainnya';
          const byCat = activeCategories.length ? activeCategories.includes(category) : true;
          const byText = t ? (name.includes(t) || address.includes(t) || district.includes(t)) : true;
          return byCat && byText;
        });

        // NEW: Sorting logic
        if (currentSort === 'rating') {
          filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        } else if (currentSort === 'reviews') {
          filtered.sort((a, b) => (b.review_count || 0) - (a.review_count || 0));
        }
        // 'default' does not require extra sorting

        return filtered;
      }

      // ===== Main Search Suggestions Functionality =====
      function renderSearchResults() {
        if (!searchResults || !searchInput) return;
        const term = (searchInput.value || '').trim().toLowerCase();
        if (!term) {
          searchResults.classList.add('hidden');
          return;
        }

        const results = DATA.filter(d => {
          const name = (d.name || '').toLowerCase();
          const address = (d.address || '').toLowerCase();
          const district = (d.district || '').toLowerCase();
          return name.includes(term) || address.includes(term) || district.includes(term);
        });

        if (results.length === 0) {
          searchResults.innerHTML = `<div class="p-3 text-sm text-center text-stone-500">Tidak ada hasil ditemukan.</div>`;
          searchResults.classList.remove('hidden');
        } else {
          searchResults.innerHTML = results.map(d => `
            <div class="p-3 text-sm cursor-pointer hover:bg-stone-100 dark:hover:bg-stone-700 search-item" data-id="${d.id}">
                <div class="font-semibold">${d.name}</div>
                <div class="text-xs opacity-70">${d.district || 'Lokasi belum tersedia'}</div>
            </div>
        `).join('');
          searchResults.classList.remove('hidden');

          document.querySelectorAll('.search-item').forEach(item => {
            item.addEventListener('click', () => {
              const id = Number(item.dataset.id);
              const destination = DATA.find(d => d.id === id);
              if (destination) {
                searchInput.value = destination.name;
                searchTerm = destination.name; // Update global search term for filterData
                update(); // Filter lists and markers to show only the selected one
                window.focusAndShowInfo(destination.id); // Fokuskan peta dan tampilkan detail
                searchResults.classList.add('hidden'); // Hide results dropdown
                searchInput.blur(); // Unfocus search input to hide keyboard on mobile
              }
            });
          });
        }
      }

      // MODIFIED: bindSearch now also handles the suggestions dropdown
      function bindSearch() {
        if (!searchInput) return;
        let timer = null;
        searchInput.addEventListener('input', (e) => {
          clearTimeout(timer);
          timer = setTimeout(() => {
            searchTerm = e.target.value;
            update(); // This keeps the original live filtering of the main list
            renderSearchResults(); // This adds the new dropdown suggestion functionality
          }, 250);
        });
      }

      // ===== Map helpers =====
      function parseCoordinate(value) {
        if (typeof value === 'number') {
          return Number.isFinite(value) ? value : NaN;
        }
        if (typeof value === 'string') {
          const trimmed = value.trim();
          if (!trimmed) return NaN;
          const parsed = parseFloat(trimmed);
          return Number.isFinite(parsed) ? parsed : NaN;
        }
        return NaN;
      }

      function toCoords(lat, lng) {
        const latNum = parseCoordinate(lat);
        const lngNum = parseCoordinate(lng);
        if (!Number.isFinite(latNum) || !Number.isFinite(lngNum)) return null;
        return [latNum, lngNum];
      }

      function coordsFromData(item) {
        return item ? toCoords(item.lat, item.lng) : null;
      }

      window.focusMarker = (lat, lng) => {
        const coords = toCoords(lat, lng);
        if (!coords) {
          showToast('Koordinat destinasi belum tersedia.', 'warn');
          return false;
        }
        map.setView(coords, 15, { animate: true });
        return true;
      };

      // NEW: Fungsi untuk fokus ke marker dan menampilkan info sidebar
      window.focusAndShowInfo = (id) => {
        const data = DATA.find(d => d.id === id);
        if (!data) return;
        window.focusMarker(data.lat, data.lng);
        showInfoSidebar(data);
      };

      const dataList = () => Array.isArray(DATA) ? DATA : [];

      function findDestinationById(id) {
        return dataList().find(d => d.id === id || d.slug === id || d.name === id);
      }

      function scrollToMap() {
        const mapEl = document.getElementById('map');
        if (mapEl) {
          mapEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }

      function focusDestinationsByIds(ids = [], options = {}) {
        const mapInstance = window.jtmMap || map;
        if (!mapInstance || !ids.length) return;

        const selected = dataList()
          .filter(d => ids.includes(d.id) || ids.includes(d.slug) || ids.includes(d.name));

        if (!selected.length) return;

        const coords = selected.map(d => coordsFromData(d)).filter(Boolean);

        if (selected.length === 1) {
          const d = selected[0];
          if (typeof d.lat === 'number' && typeof d.lng === 'number') {
            mapInstance.flyTo([d.lat, d.lng], options.zoom || 15, { duration: 1.2 });
            if (typeof window.startRoute === 'function' && options.openRoute !== false) {
              window.startRoute(d.id);
            }
          }
          if (options.openSidebar !== false) {
            showInfoSidebar(d);
          }
          return;
        }

        if (!coords.length) return;

        const bounds = [];
        selected.forEach(d => {
          if (typeof d.lat === 'number' && typeof d.lng === 'number') {
            bounds.push([d.lat, d.lng]);
          }
        });

        if (bounds.length) {
          mapInstance.fitBounds(bounds, { padding: [60, 60] });
        }

        if (options.openSidebar) {
          showInfoSidebar(selected[0]);
        }

        if (typeof window.startRoute === 'function' && options.openRoute !== false) {
          const first = selected[0];
          window.startRoute(first.id);
        }
      }

      function handleFeaturedClick(id) {
        scrollToMap();
        setTimeout(() => window.startRoute?.(id), 120);
      }

      window.findDestinationById = findDestinationById;
      window.focusDestinationsByIds = focusDestinationsByIds;
      window.handleFeaturedClick = handleFeaturedClick;

      // --- Time Formatting Helper ---
      function formatTime(totalMinutes) {
        const roundedMinutes = Math.round(totalMinutes);
        if (roundedMinutes < 60) {
          return `${roundedMinutes} mnt`;
        }
        const hours = Math.floor(roundedMinutes / 60);
        const minutes = roundedMinutes % 60;
        if (minutes === 0) {
          return `${hours} jam`;
        }
        return `${hours} jam ${minutes} mnt`;
      }

      // --- ETA UPDATE: Helper baru untuk format jam tiba ---
      function formatArrivalTime(date) {
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${hours}:${minutes}`;
      }

      // ===== Routing core =====
      function stopRouteAnimation() {
        routeAnimationToken += 1;
        if (routeAnimationFrame) {
          cancelAnimationFrame(routeAnimationFrame);
          routeAnimationFrame = null;
        }
        if (routeProgressMarker) {
          try { map.removeLayer(routeProgressMarker); } catch (_) { }
          routeProgressMarker = null;
        }
      }

      function clearCurrentRouteLayers() {
        currentRouteLayers.forEach(layer => {
          if (!layer) return;
          if (typeof layer.stopSnake === 'function') {
            try { layer.stopSnake(); } catch (_) { }
          }
          try { map.removeLayer(layer); } catch (_) { }
        });
        currentRouteLayers = [];
      }

      function clearRouteLine() {
        routeRequestToken += 1;
        if (currentRoute) { try { map.removeControl(currentRoute); } catch (e) { } currentRoute = null; }
        stopJourney(); // Pastikan pelacakan berhenti saat rute dibersihkan
        stopRouteAnimation();
        clearCurrentRouteLayers();
        if (directLine) { try { map.removeLayer(directLine); } catch (e) { } directLine = null; }
        currentRoutesData = [];
        activeRouteIndex = 0;
        const ri = document.getElementById('routeInfo');
        if (ri) ri.classList.remove('visible');
        if (startMarker) { try { map.removeLayer(startMarker); } catch (e) { } startMarker = null; }
        if (destMarker) { try { map.removeLayer(destMarker); } catch (e) { } destMarker = null; }
        lastRouteStartLatLng = null;
      }

      function clearRoute() {
        clearRouteLine();
        // Do not remove user location circle when clearing route
        awaitingStartClick = false;
        if (rpStart) rpStart.value = '';
        if (rpStart) rpStart.dataset.coords = '';
        // rpEnd is set by the destination, no need to clear it here
        if (routeList) routeList.innerHTML = '';
        if (scrollDownBtn) scrollDownBtn.classList.remove('hidden');
      }

      // ETA UPDATE: Fungsi ini diubah untuk menampilkan estimasi waktu tiba
      function buildRouteList(routes) {
        if (!routeList) return;
        if (!routes || !routes.length) {
          routeList.innerHTML = '<div class="px-4 py-3 text-sm">Rute tidak ditemukan.</div>';
          return;
        }
        routeList.innerHTML = routes.map((r, idx) => {
          const km = (r.summary.totalDistance / 1000).toFixed(1);
          const profileConfig = ROUTING_PROFILES[currentProfile] || ROUTING_PROFILES.driving;
          const isPedestrian = Boolean(profileConfig && profileConfig.isPedestrian);
          const travelSeconds = isPedestrian
            ? ((r.summary.totalDistance / 1000) / 4.5) * 3600 // Kecepatan jalan kaki 4.5 km/jam
            : r.summary.totalTime;

          const totalMinutes = travelSeconds / 60;
          const timeDisplay = formatTime(totalMinutes);

          const arrivalTime = new Date(Date.now() + travelSeconds * 1000);
          const arrivalTimeString = formatArrivalTime(arrivalTime);

          const name = Array.isArray(r.name) ? r.name.join(' • ') : (r.name || '');
          const isActive = idx === activeRouteIndex;
          const activeClasses = isActive ? 'ring-2 ring-blue-400/70 bg-blue-50/80 dark:bg-stone-800/70' : '';
          return `<button type="button" class="route-option block w-full text-left px-4 py-3 rounded-lg transition-colors hover:bg-stone-100 dark:hover:bg-stone-800/60 cursor-pointer ${activeClasses}" data-route-index="${idx}">
        <div class="flex items-center justify-between gap-3">
          <div class="font-medium">${currentModeLabel} • ${timeDisplay}</div>
          <div class="text-sm opacity-80">${km} km</div>
        </div>
        <div class="flex items-center justify-between text-xs opacity-70 mt-0.5">
            <span class="truncate">${name ? 'via ' + name : ''}</span>
            <span class="font-semibold text-stone-800 dark:text-stone-200">Tiba ~${arrivalTimeString}</span>
        </div>
      </button>`;
        }).join('');

        const routeButtons = routeList.querySelectorAll('[data-route-index]');
        routeButtons.forEach(btn => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.routeIndex);
            if (!Number.isFinite(idx)) return;
            setActiveRoute(idx, { fitBounds: true });
          });
        });
      }

      function toLatLngArray(coords) {
        if (!Array.isArray(coords)) return [];
        return coords.map(c => {
          if (!c) return null;
          if (Array.isArray(c) && c.length >= 2) return L.latLng(c[0], c[1]);
          if (typeof c.lat === 'number' && typeof c.lng === 'number') return L.latLng(c.lat, c.lng);
          if (typeof c.latitude === 'number' && typeof c.longitude === 'number') return L.latLng(c.latitude, c.longitude);
          return null;
        }).filter(Boolean);
      }

      function animateRouteFlow(latLngs, options = {}) {
        const shouldAnimate = options.animate !== false;
        stopRouteAnimation();
        if (!shouldAnimate) {
          if (typeof options.onUpdate === 'function') {
            options.onUpdate({ progress: 1, latLng: latLngs[latLngs.length - 1], partialLatLngs: latLngs });
          }
          if (typeof options.onComplete === 'function') {
            options.onComplete({ finished: false });
          }
          return;
        }
        if (!map || !Array.isArray(latLngs) || latLngs.length < 2) return;
        const animationToken = ++routeAnimationToken;

        const segmentDistances = [];
        let totalDistance = 0;
        for (let i = 1; i < latLngs.length; i++) {
          const dist = map.distance(latLngs[i - 1], latLngs[i]);
          segmentDistances.push(dist);
          totalDistance += dist;
        }
        if (!totalDistance) return;

        const baseDuration = options.duration ?? Math.min(5500, Math.max(1800, totalDistance * 3.0));
        const startTimestamp = performance && typeof performance.now === 'function' ? performance.now() : Date.now();

        if (!routeProgressMarker) {
          routeProgressMarker = L.circleMarker(latLngs[0], {
            radius: 5,
            weight: 2,
            color: '#ef4444',
            fillColor: '#fef3f2',
            fillOpacity: 1,
            opacity: 0.95,
            className: 'route-progress-marker',
            interactive: false
          }).addTo(map);
        } else {
          routeProgressMarker.setLatLng(latLngs[0]);
          routeProgressMarker.setStyle({ opacity: 1, fillOpacity: 1 });
        }

        function step(now) {
          const currentTime = now ?? (performance && typeof performance.now === 'function' ? performance.now() : Date.now());
          const elapsed = currentTime - startTimestamp;
          const progress = Math.min(1, elapsed / baseDuration);
          let distanceTarget = progress * totalDistance;

          let segmentIndex = 0;
          while (segmentIndex < segmentDistances.length && distanceTarget > segmentDistances[segmentIndex]) {
            distanceTarget -= segmentDistances[segmentIndex];
            segmentIndex++;
          }

          const from = latLngs[segmentIndex] || latLngs[latLngs.length - 1];
          const to = latLngs[Math.min(segmentIndex + 1, latLngs.length - 1)] || from;
          const segDist = segmentDistances[segmentIndex] || 1;
          const ratio = segDist ? (distanceTarget / segDist) : 0;
          const lat = from.lat + (to.lat - from.lat) * ratio;
          const lng = from.lng + (to.lng - from.lng) * ratio;
          const currentLatLng = L.latLng(lat, lng);

          let partialLatLngs;
          if (progress >= 1) {
            partialLatLngs = latLngs.slice();
          } else {
            partialLatLngs = latLngs.slice(0, segmentIndex + 1);
            if (ratio > 0 && segmentIndex < latLngs.length - 1) {
              partialLatLngs.push(currentLatLng);
            }
          }

          if (typeof options.onUpdate === 'function') {
            options.onUpdate({ progress, latLng: currentLatLng, partialLatLngs });
          }
          if (routeProgressMarker) {
            routeProgressMarker.setLatLng(currentLatLng);
          }

          if (progress < 1) {
            routeAnimationFrame = requestAnimationFrame(step);
          } else {
            routeAnimationFrame = null;
            if (routeProgressMarker) {
              const fadeToken = animationToken;
              setTimeout(() => {
                if (fadeToken !== routeAnimationToken || !routeProgressMarker) return;
                routeProgressMarker.setStyle({ opacity: 0, fillOpacity: 0 });
                setTimeout(() => {
                  if (fadeToken !== routeAnimationToken) return;
                  stopRouteAnimation();
                }, 280);
              }, 360);
            }
            requestAnimationFrame(() => {
              if (animationToken !== routeAnimationToken) return;
              if (typeof options.onComplete === 'function') {
                options.onComplete({ finished: true });
              }
            });
          }
        }

        routeAnimationFrame = requestAnimationFrame(step);
      }

      // ETA UPDATE: Fungsi ini diubah untuk menampilkan estimasi waktu tiba
      function renderActiveRoute(options = {}) {
        if (!currentRoutesData.length) return;
        const route = currentRoutesData[activeRouteIndex];
        if (!route) return;

        stopRouteAnimation();
        clearCurrentRouteLayers();

        const latLngs = toLatLngArray(route.coordinates);
        if (!latLngs.length) return;
        lastRouteStartLatLng = latLngs[0];

        const shouldAnimate = options.animate !== false;
        const routeCasing = L.polyline(latLngs, {
          color: '#ffffff',
          weight: 7,
          opacity: 0.55,
          className: 'route-casing',
          interactive: false
        });

        const routeLine = L.polyline(shouldAnimate ? [latLngs[0]] : latLngs, {
          color: '#ef4444', // Red-500
          weight: 5,
          opacity: 1,
          lineCap: 'round',
          className: 'route-line',
          interactive: false
        });

        const routeHighlight = L.polyline(shouldAnimate ? [latLngs[0]] : latLngs, {
          color: '#fde68a',
          weight: 2.5,
          opacity: 0.95,
          dashArray: '16 18',
          lineCap: 'round',
          className: 'route-line-highlight',
          interactive: false
        });

        [routeCasing, routeLine, routeHighlight].forEach(layer => {
          currentRouteLayers.push(layer);
          layer.addTo(map);
        });

        if (shouldAnimate) {
          animateRouteFlow(latLngs, {
            duration: options.duration,
            onUpdate: ({ partialLatLngs }) => {
              routeLine.setLatLngs(partialLatLngs);
              routeHighlight.setLatLngs(partialLatLngs);
            },
            onComplete: () => {
              routeLine.setLatLngs(latLngs);
              routeHighlight.setLatLngs(latLngs);
            }
          });
        } else {
          routeLine.setLatLngs(latLngs);
          routeHighlight.setLatLngs(latLngs);
        }

        if (options.fitBounds) {
          try { map.fitBounds(L.latLngBounds(latLngs), { padding: [50, 50] }); } catch (_) { }
        }

        const km = (route.summary.totalDistance / 1000).toFixed(1);
        const profileConfig = ROUTING_PROFILES[currentProfile] || ROUTING_PROFILES.driving;
        const isPedestrian = Boolean(profileConfig && profileConfig.isPedestrian);
        const travelSeconds = isPedestrian
          ? ((route.summary.totalDistance / 1000) / 4.5) * 3600 // Kecepatan jalan kaki 4.5 km/jam
          : route.summary.totalTime;
        const totalMinutes = travelSeconds / 60;
        const timeDisplay = formatTime(totalMinutes);

        const arrivalTime = new Date(Date.now() + travelSeconds * 1000);
        const arrivalTimeString = formatArrivalTime(arrivalTime);

        const routeSummaryEl = document.getElementById('routeSummary');
        const routeInfoEl = document.getElementById('routeInfo');

        if (routeSummaryEl && routeInfoEl) {
          let modeIcon = '🚗';
          if (currentModeLabel === 'Jalan kaki') modeIcon = '🚶‍♂️';
          if (currentModeLabel === 'Motor') modeIcon = '🏍️';

          const journeyButtonLabel = journeyInProgress ? 'Hentikan perjalanan' : 'Mulai perjalanan';
          const journeyButtonClass = journeyInProgress ? 'route-info-stop-btn' : 'route-info-start-btn';
          const journeyButtonState = journeyInProgress ? 'active' : 'idle';

          routeSummaryEl.innerHTML = `
        <div class="route-info-icon">${modeIcon}</div>
        <div class="route-info-main">${timeDisplay} <span class="font-normal opacity-80">(${km} km)</span></div>
        <div class="route-info-sub">Perkiraan tiba pukul <strong>${arrivalTimeString}</strong></div>
        <div class="route-info-actions">
          <button type="button" class="route-info-action-btn ${journeyButtonClass}" data-action="route-toggle" data-journey-state="${journeyButtonState}">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path d="M3.612 2.197a.5.5 0 01.776-.416l8.5 5.303a.5.5 0 010 .832l-8.5 5.303a.5.5 0 01-.776-.416V2.197z"/></svg>
            <span data-journey-label>${journeyButtonLabel}</span>
          </button>
          <button type="button" class="route-info-action-btn route-info-edit-btn" data-action="mobile-route-edit">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor"><path d="M12.146.146a.5.5 0 01.708 0l3 3a.5.5 0 010 .708L5.207 14.5H2a1 1 0 01-1-1v-3.207L12.146.146zM11.207 3L3 11.207V13h1.793L14 3.793 11.207 3zM15 15.5a.5.5 0 01-.5.5H1.5a.5.5 0 010-1h13a.5.5 0 01.5.5z"/></svg>
            <span>Atur rute</span>
          </button>
        </div>
      `;

          routeInfoEl.classList.add('visible');

          const journeyToggleBtn = routeSummaryEl.querySelector('[data-action="route-toggle"]');
          if (journeyToggleBtn) {
            syncJourneyButtonState(journeyToggleBtn);
            journeyToggleBtn.addEventListener('click', (event) => {
              event.preventDefault();
              event.stopPropagation();
              if (journeyInProgress) {
                clearRoute();
              } else {
                startJourney();
              }
            });
          }

          const mobileEditBtn = routeSummaryEl.querySelector('[data-action="mobile-route-edit"]');
          if (mobileEditBtn) {
            mobileEditBtn.addEventListener('click', (event) => {
              event.preventDefault();
              event.stopPropagation();
              if (!infoSidebar) return;
              infoSidebar.classList.add('open');
              openRoutePane();
            });
          }
        }
      }

      function getJourneyToggleButton() {
        const summary = document.getElementById('routeSummary');
        if (!summary) return null;
        return summary.querySelector('[data-action="route-toggle"]');
      }

      function focusMapOnUserLocation(targetLatLng, { instant = false } = {}) {
        if (!followUserLocation || !map || !targetLatLng) return;
        const currentZoom = map.getZoom();
        const targetZoom = Math.max(typeof currentZoom === 'number' ? currentZoom : 0, FOLLOW_USER_MIN_ZOOM);
        map.setView(targetLatLng, targetZoom, { animate: !instant });
      }

      // ===== NEW: Journey Progress Update =====
      function updateJourneyProgress(pos) {
        if (!journeyInProgress || !currentRoutesData.length) return;

        const newLatLng = L.latLng(pos.coords.latitude, pos.coords.longitude);
        userLocation = newLatLng;

        if (userLocationMarker) {
          userLocationMarker.setLatLng(newLatLng);
        } else {
          userLocationMarker = L.marker(newLatLng, {
            icon: USER_LOCATION_ICON,
            interactive: false,
            zIndexOffset: 1000
          }).addTo(map);
        }

        focusMapOnUserLocation(newLatLng);

        const originalRoute = currentRoutesData[activeRouteIndex];
        const originalLatLngs = toLatLngArray(originalRoute.coordinates);

        if (originalLatLngs.length < 2) return;

        let closestVertexIndex = -1;
        let minDistance = Infinity;

        for (let i = 0; i < originalLatLngs.length; i++) {
          const distance = newLatLng.distanceTo(originalLatLngs[i]);
          if (distance < minDistance) {
            minDistance = distance;
            closestVertexIndex = i;
          }
        }

        if (closestVertexIndex === -1) return;

        const remainingLatLngs = [newLatLng, ...originalLatLngs.slice(closestVertexIndex)];

        let remainingDistance = 0;
        for (let i = 0; i < remainingLatLngs.length - 1; i++) {
          remainingDistance += remainingLatLngs[i].distanceTo(remainingLatLngs[i + 1]);
        }

        const destinationLatLng = destMarker ? destMarker.getLatLng() : (originalLatLngs[originalLatLngs.length - 1] || null);
        if (destinationLatLng && newLatLng.distanceTo(destinationLatLng) <= 30) {
          showToast('Anda sudah tiba di tujuan.', 'success');
          stopJourney();
          return;
        }

        const profileConfig = ROUTING_PROFILES[currentProfile] || ROUTING_PROFILES.driving;
        const isPedestrian = Boolean(profileConfig && profileConfig.isPedestrian);

        const originalAverageSpeed = originalRoute.summary.totalDistance / originalRoute.summary.totalTime;
        const travelSeconds = isPedestrian
          ? ((remainingDistance / 1000) / 4.5) * 3600
          : (originalAverageSpeed > 0 ? (remainingDistance / originalAverageSpeed) : 0);

        if (currentRouteLayers.length > 0) {
          currentRouteLayers.forEach(layer => {
            if (layer.setLatLngs) {
              layer.setLatLngs(remainingLatLngs);
            }
          });
        }

        const km = (remainingDistance / 1000).toFixed(1);
        const timeDisplay = formatTime(travelSeconds / 60);
        const arrivalTime = new Date(Date.now() + travelSeconds * 1000);
        const arrivalTimeString = formatArrivalTime(arrivalTime);

        const routeSummaryEl = document.getElementById('routeSummary');
        if (routeSummaryEl) {
          const mainInfo = routeSummaryEl.querySelector('.route-info-main');
          const subInfo = routeSummaryEl.querySelector('.route-info-sub');
          if (mainInfo) mainInfo.innerHTML = `${timeDisplay} <span class="font-normal opacity-80">(${km} km)</span>`;
          if (subInfo) subInfo.innerHTML = `Perkiraan tiba pukul <strong>${arrivalTimeString}</strong>`;
        }
      }

      function syncJourneyButtonState(button = getJourneyToggleButton()) {
        if (!button) return;
        const labelEl = button.querySelector('[data-journey-label]');
        button.dataset.journeyState = journeyInProgress ? 'active' : 'idle';
        button.classList.remove('route-info-start-btn', 'route-info-stop-btn');
        button.classList.add(journeyInProgress ? 'route-info-stop-btn' : 'route-info-start-btn');
        if (labelEl) {
          labelEl.textContent = journeyInProgress ? 'Hentikan perjalanan' : 'Mulai perjalanan';
        }
      }

      function startJourney() {
        if (journeyInProgress) return;

        // NEW: Check if the starting point is the user's actual location
        if (!rpStart || (rpStart.value.toLowerCase() !== 'lokasi anda' && rpStart.value.toLowerCase() !== 'lokasi saya')) {
          showToast('Anda harus menggunakan lokasi asli untuk "Mulai perjalanan".', 'warn');
          return;
        }

        // Re-add the original check for userLocationMarker, as it's still needed to start the watcher.
        if (!userLocationMarker) {
          showToast('Lokasi Anda belum ditemukan. Aktifkan pelacakan lokasi.', 'warn');
          return;
        }

        if (!currentRoutesData.length) {
          showToast('Rute belum dibuat untuk memulai perjalanan.', 'warn');
          return;
        }

        journeyInProgress = true;
        followUserLocation = true;
        syncJourneyButtonState();

        map.flyTo(userLocationMarker.getLatLng(), FOLLOW_USER_MIN_ZOOM, { animate: true });

        if (navigator.geolocation && typeof navigator.geolocation.watchPosition === 'function') {
          if (locationWatcherId) {
            navigator.geolocation.clearWatch(locationWatcherId);
          }
          locationWatcherId = navigator.geolocation.watchPosition(
            updateJourneyProgress,
            (err) => {
              showToast(`Pelacakan lokasi gagal: ${err.message}`, 'error');
              stopJourney();
            },
            {
              enableHighAccuracy: true,
              timeout: 10000,
              maximumAge: 0
            }
          );
        } else {
          showToast('Browser Anda tidak mendukung pelacakan lokasi real-time.', 'error');
          stopJourney();
          return;
        }

        showToast('Perjalanan dimulai. Lokasi Anda akan dilacak secara real-time.', 'info');
      }

      function stopJourney() {
        if (!journeyInProgress && !locationWatcherId) return;

        journeyInProgress = false;
        followUserLocation = false;
        if (locationWatcherId) {
          navigator.geolocation.clearWatch(locationWatcherId);
          locationWatcherId = null;
        }

        syncJourneyButtonState();
        showToast('Perjalanan dihentikan.', 'warn');

        if (currentRoutesData.length > 0) {
          setActiveRoute(activeRouteIndex, { force: true, animate: true, fitBounds: false });
        }
      }




      function setActiveRoute(index, options = {}) {
        if (!currentRoutesData.length) return;
        if (index < 0 || index >= currentRoutesData.length) return;
        const isSameIndex = activeRouteIndex === index;
        if (isSameIndex && !options.force) return;

        if (journeyInProgress) {
          stopJourney();
        }

        activeRouteIndex = index;

        renderActiveRoute({
          fitBounds: Boolean(options.fitBounds),
          animate: options.animate !== false
        });
        buildRouteList(currentRoutesData);
      }

      function doRoute(startLL, destLL) {
        clearRouteLine();
        if (scrollDownBtn) scrollDownBtn.classList.add('hidden');

        // Marker awal & tujuan
        startMarker = L.marker(startLL, { icon: START_ICON, title: 'Lokasi Awal' }).addTo(map);
        destMarker = L.marker(destLL, { icon: END_ICON, title: 'Tujuan' }).addTo(map);

        lastRouteStartLatLng = startLL;

        const mode = currentProfile || 'driving';
        const profileConfig = ROUTING_PROFILES[mode] || ROUTING_PROFILES.driving;

        currentRoutesData = [];
        activeRouteIndex = 0;

        // Jika walking, tetap gambar garis lurus sebagai referensi
        if (profileConfig && profileConfig.showDirectLine) {
          directLine = L.polyline([startLL, destLL], {
            color: '#f97316', // Orange-500
            weight: 3,
            opacity: 0.9,
            dashArray: '8, 8'
          }).addTo(map);
          directLine.bindPopup('Jarak lurus sebagai referensi');
        }

        try {
          if (!window.JTM_GH_ROUTING || typeof window.JTM_GH_ROUTING.fetchGhRoutes !== 'function') {
            console.error('JTM_GH_ROUTING.fetchGhRoutes tidak ditemukan. Pastikan jtm-routing-gh.js sudah dimuat.');
            showToast('Routing belum siap. Muat ulang halaman.', 'error');
            return;
          }

          const requestToken = ++routeRequestToken;

          window.JTM_GH_ROUTING.fetchGhRoutes(mode, startLL, destLL)
            .then((routes) => {
              if (requestToken !== routeRequestToken) return;

              const list = Array.isArray(routes) ? routes : [];
              if (!list.length) {
                if (!journeyInProgress) {
                  showToast('Rute tidak ditemukan.', 'error');
                }
                return;
              }

              currentRoutesData = list;
              activeRouteIndex = 0;

              const options = journeyInProgress
                ? { fitBounds: false, animate: false, force: true }
                : { fitBounds: true, animate: true, force: true };

              setActiveRoute(activeRouteIndex, options);

              if (mobileSidebarMedia.matches && !journeyInProgress) {
                hideInfoSidebar({ resetRoutePane: false });
              }
            })
            .catch((err) => {
              console.error(err);
              showToast('Gagal memuat rute dari GraphHopper.', 'error');
            });

        } catch (e) {
          console.error(e);
          showToast('Gagal membuat rute. Coba lagi.', 'error');
        }
      }

      window.startRoute = (id) => {
        const dest = DATA.find(x => x.id === id);
        if (!dest) return;

        // Isi tujuan pada form rute
        if (rpEnd) {
          rpEnd.value = dest.name || '';
          if (typeof dest.lat === 'number' && typeof dest.lng === 'number') {
            rpEnd.dataset.coords = `${dest.lat},${dest.lng}`;
          } else {
            rpEnd.dataset.coords = '';
          }
        }

        // Pastikan sidebar tampil
        if (typeof showInfoSidebar === 'function') {
          showInfoSidebar(dest, false);
        } else if (infoSidebar) {
          infoSidebar.classList.add('open');
        }

        // Buka perencana rute langsung
        if (typeof openRoutePane === 'function') {
          openRoutePane();
        }
      };

      // ===== Route Pane (open/close) =====
      function openRoutePane() {
        const detailView = document.getElementById('infoSidebarDetailView');
        const routePlanner = document.getElementById('infoSidebarRoutePlanner');
        const navBtn = document.getElementById('infoSidebarNavBtn');

        // Hide Detail View
        if (detailView) {
          detailView.style.opacity = '0';
          detailView.style.pointerEvents = 'none';
        }

        // Show Route Planner
        if (routePlanner) {
          routePlanner.style.opacity = '1';
          routePlanner.style.pointerEvents = 'auto';
        }

        // Change Nav Button to "Back" arrow
        if (navBtn) {
          navBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16"><path fill-rule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8z"/></svg>`;
          navBtn.onclick = () => {
            closeRoutePane();
          };
        }
      }

      function closeRoutePane() {
        const detailView = document.getElementById('infoSidebarDetailView');
        const routePlanner = document.getElementById('infoSidebarRoutePlanner');
        const navBtn = document.getElementById('infoSidebarNavBtn');

        // Fade in detail view
        detailView.style.opacity = '1';
        detailView.style.pointerEvents = 'auto';

        // Fade out route planner
        routePlanner.style.opacity = '0';
        routePlanner.style.pointerEvents = 'none';

        // Change Nav Button back to close
        if (navBtn) {
          navBtn.innerHTML = `&times;`;
          navBtn.onclick = () => hideInfoSidebar();
        }
        clearRoute();
      }

      function parseLL(text) {
        if (!text) return null;
        if (text.toLowerCase() === 'lokasi anda' && userLocation) {
          return userLocation;
        }
        if (text.toLowerCase() === 'lokasi saya' && userLocation) {
          return userLocation;
        }
        const parts = text.trim().split(/[, ]+/);
        if (parts.length !== 2) return null;

        const lat = parseFloat(parts[0]);
        const lng = parseFloat(parts[1]);

        if (isNaN(lat) || isNaN(lng)) return null;
        if (lat < -90 || lat > 90 || lng < -180 || lng > 180) return null;

        return L.latLng(lat, lng);
      }

      // ===== Pick mode (klik peta untuk isi input) =====
      function enterPickMode(which) {
        pickMode = which; // 'start' | 'end'
        map.getContainer().classList.add('pick-cursor');
        showToast(`Klik di peta untuk mengatur ${which === 'start' ? 'Lokasi Awal' : 'Tujuan'}.`, 'info');
      }
      function exitPickMode() { pickMode = null; map.getContainer().classList.remove('pick-cursor'); }
      rpStartPick.addEventListener('click', () => enterPickMode('start'));
      rpEndPick.addEventListener('click', () => enterPickMode('end'));

      map.on('click', (e) => {
        if (pickMode) {
          const ll = e.latlng;
          const val = `${ll.lat.toFixed(6)},${ll.lng.toFixed(6)}`;
          if (pickMode === 'start') {
            if (startMarker) map.removeLayer(startMarker);
            startMarker = L.marker(ll, { icon: START_ICON, title: 'Lokasi Awal' }).addTo(map);
            rpStart.value = "Lokasi Pilihan";
            rpStart.dataset.coords = val;
          } else {
            if (destMarker) map.removeLayer(destMarker);
            destMarker = L.marker(ll, { icon: END_ICON, title: 'Tujuan' }).addTo(map);
            rpEnd.value = "Lokasi Pilihan";
            rpEnd.dataset.coords = val;
          }
          exitPickMode();
          return;
        }
        if (!map || !rpEnd) return;
        const ll = e.latlng;
        const val = `${ll.lat.toFixed(6)},${ll.lng.toFixed(6)}`;
        if (destMarker) map.removeLayer(destMarker);
        destMarker = L.marker(ll, { icon: END_ICON, title: 'Tujuan' }).addTo(map);
        rpEnd.value = "Lokasi Peta";
        rpEnd.dataset.coords = val;
        if (typeof closeMobileSidebar === 'function') {
          closeMobileSidebar();
        }
        if (rpEndResults) rpEndResults.classList.add('hidden');
        if (infoSidebar) {
          infoSidebar.classList.add('open');
          openRoutePane();
        }
      });

      // ===== Location helpers =====
      function locateUser(onSuccess, onError) {
        navigator.geolocation.getCurrentPosition(pos => {
          userLocation = L.latLng(pos.coords.latitude, pos.coords.longitude);
          if (userLocationCircle) { try { map.removeLayer(userLocationCircle); } catch (e) { } }
          userLocationCircle = L.circle(userLocation, {
            radius: Math.max(30, pos.coords.accuracy || 30),
            color: '#2563eb',
            fillColor: '#3b82f6',
            fillOpacity: 0.18,
            weight: 1
          }).addTo(map);
          if (userLocationMarker) { try { map.removeLayer(userLocationMarker); } catch (e) { } }
          userLocationMarker = L.marker(userLocation, {
            icon: USER_LOCATION_ICON,
            interactive: false,
            zIndexOffset: 1000
          }).addTo(map);
          onSuccess(userLocation);
        }, () => {
          onError();
          showToast('Tidak bisa mendapatkan lokasi.', 'error');
        }, { enableHighAccuracy: true, timeout: 8000 });
      }

      // ===== Basic controls =====
      if (locateBtn) {
        locateBtn.addEventListener('click', () => {
          locateUser(ll => map.setView(ll, 15), () => { });
        });
      }

      if (rpStartLocate) {
        rpStartLocate.addEventListener('click', () => {
          locateUser(ll => {
            rpStart.value = "Lokasi Anda";
            rpStart.dataset.coords = `${ll.lat.toFixed(6)},${ll.lng.toFixed(6)}`;
            if (startMarker) map.removeLayer(startMarker);
            startMarker = L.marker(ll, { icon: START_ICON, title: 'Lokasi Awal' }).addTo(map);
            showToast('Lokasi awal diatur.', 'info');
          }, () => { });
        });
      }

      // --- Map Layer Controls ---
      const mapLayerBtn = document.getElementById('mapLayerBtn');
      const layerOptions = document.getElementById('layerOptions');

      if (mapLayerBtn) {
        mapLayerBtn.addEventListener('click', (e) => {
          if (!layerOptions) return;
          e.stopPropagation(); // Prevent the document click listener from firing immediately
          layerOptions.classList.toggle('hidden');
        });
      }

      const setActiveLayerOpt = (value) => {
        if (!layerOptions) return;
        layerOptions.querySelectorAll('.layer-opt').forEach(btn => {
          if (btn.dataset.layer === value) {
            btn.classList.add('active');
          } else {
            btn.classList.remove('active');
          }
        });
      };

      if (layerOptions) {
        layerOptions.querySelectorAll('.layer-opt').forEach(button => {
          button.addEventListener('click', (e) => {
            e.stopPropagation();
            const selectedLayer = button.dataset.layer;
            if (selectedLayer !== currentMapLayer) {
              currentMapLayer = selectedLayer;
              localStorage.setItem('jtm_map_layer', selectedLayer);
              setMapLayer();
              setActiveLayerOpt(selectedLayer);
            }
            layerOptions.classList.add('hidden');
          });
        });
      }

      // ===== Global Click Listener =====
      document.addEventListener('click', (e) => {
        // Hide main search results
        if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
          searchResults.classList.add('hidden');
        }
        // Hide routing search results
        if (rpStart && !rpStart.parentElement.contains(e.target)) {
          rpStartResults.classList.add('hidden');
        }
        if (rpEnd && !rpEnd.parentElement.contains(e.target)) {
          rpEndResults.classList.add('hidden');
        }
        // Hide map layer options
        if (layerOptions && !layerOptions.classList.contains('hidden') && mapLayerBtn && !mapLayerBtn.contains(e.target)) {
          layerOptions.classList.add('hidden');
        }
      });


      // ===== Route Pane controls & Search =====
      if (rpReset) rpReset.addEventListener('click', () => { clearRoute(); });

      // MODIFIED: rpSwap to handle both value and data-coords
      if (rpSwap) rpSwap.addEventListener('click', () => {
        const tempVal = rpStart.value;
        const tempCoords = rpStart.dataset.coords;

        rpStart.value = rpEnd.value;
        rpStart.dataset.coords = rpEnd.dataset.coords || '';

        rpEnd.value = tempVal;
        rpEnd.dataset.coords = tempCoords || '';
      });

      // MODIFIED: rpGo to handle both value and data-coords
      if (rpGo) rpGo.addEventListener('click', () => {
        const startVal = rpStart.dataset.coords || rpStart.value;
        const endVal = rpEnd.dataset.coords || rpEnd.value;
        const s = parseLL(startVal), e = parseLL(endVal);
        if (!s || !e) { showToast('Isi Lokasi Awal & Tujuan.', 'warn'); return; }
        doRoute(s, e);
      });
      document.querySelectorAll('.rpModeBtn').forEach(btn => {
        const btnProfile = btn.getAttribute('data-profile');
        const btnLabel = btn.getAttribute('data-label');
        btn.addEventListener('click', () => {
          currentProfile = btnProfile;
          currentModeLabel = btnLabel;
          // No need to manually manage classes, updateSliderPosition will do it.
          const startVal = rpStart.dataset.coords || rpStart.value;
          const endVal = rpEnd.dataset.coords || rpEnd.value;
          const s = parseLL(startVal), e = parseLL(endVal); if (s && e) doRoute(s, e);
        });
      });

      // NEW: Search functionality for routing inputs
      function renderRouteSearchResults(inputEl, resultsContainerEl) {
        if (!inputEl || !resultsContainerEl) return;
        const term = (inputEl.value || '').trim().toLowerCase();
        inputEl.dataset.coords = ''; // Clear coords on new input

        if (!term) {
          resultsContainerEl.classList.add('hidden');
          return;
        }

        const results = DATA.filter(d => (d.name || '').toLowerCase().includes(term));
        if (results.length === 0) {
          resultsContainerEl.innerHTML = `<div class="p-2 text-xs text-center text-stone-500">Tidak ditemukan.</div>`;
        } else {
          resultsContainerEl.innerHTML = results.map(d => `
            <div class="px-3 py-2 text-sm cursor-pointer hover:bg-stone-100 dark:hover:bg-stone-700 route-search-item" data-id="${d.id}">
                ${d.name}
            </div>
        `).join('');
        }
        resultsContainerEl.classList.remove('hidden');

        resultsContainerEl.querySelectorAll('.route-search-item').forEach(item => {
          item.addEventListener('click', () => {
            const id = Number(item.dataset.id);
            const dest = DATA.find(d => d.id === id);
            if (dest) {
              inputEl.value = dest.name;
              const coords = coordsFromData(dest);
              if (coords) {
                inputEl.dataset.coords = coords.join(',');
                resultsContainerEl.classList.add('hidden');
              } else {
                inputEl.dataset.coords = '';
                showToast('Koordinat destinasi belum tersedia.', 'warn');
              }
            }
          });
        });
      }

      if (rpStart) {
        rpStart.addEventListener('input', () => renderRouteSearchResults(rpStart, rpStartResults));
        rpStart.addEventListener('focus', () => { if (rpStart.value) renderRouteSearchResults(rpStart, rpStartResults); });
      }
      if (rpEnd) {
        rpEnd.addEventListener('input', () => renderRouteSearchResults(rpEnd, rpEndResults));
        rpEnd.addEventListener('focus', () => { if (rpEnd.value) renderRouteSearchResults(rpEnd, rpEndResults); });
      }


      // ===== Bottom sheet visibility =====
      function updateSheetVisibility() {
        if (!sheet) return;
        const hasResults = filterData().length > 0 && searchInput.value.trim() !== '';
        sheet.style.transform = hasResults ? 'translateY(0%)' : 'translateY(100%)';
      }

      // ===== Sidebar Logic Mobile & Desktop =====
      const sidebar = document.getElementById('sidebar');
      const mobileSidebarToggle = document.getElementById('mobileSidebarToggle'); // Tombol 'Destinasi' di bawah
      const mobileSidebarCloseBtn = document.getElementById('mobileSidebarClose'); // Tombol 'X' di header sidebar
      const sidebarMiniContent = document.getElementById('sidebar-content-mini'); // Keep for legacy
      const mobileSidebarMedia = window.matchMedia('(max-width: 1024px)'); // Keep for desktop toggle logic

      function openMobileSidebar() {
        if (!sidebar) return;
        sidebar.classList.add('mobile-open');
        document.body.classList.add('sidebar-open'); // Untuk memicu overlay gelap
      }

      function closeMobileSidebar() {
        if (!sidebar) return;
        sidebar.classList.remove('mobile-open');
        document.body.classList.remove('sidebar-open');
      }

      // Event Listener Tombol Buka (Destinasi)
      if (mobileSidebarToggle) {
        mobileSidebarToggle.addEventListener('click', (e) => {
          e.stopPropagation();
          openMobileSidebar();
        });
      }

      // Event Listener Tombol Tutup (X)
      if (mobileSidebarCloseBtn) {
        mobileSidebarCloseBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          closeMobileSidebar();
        });
      }

      // Tutup sidebar jika klik di luar area (Overlay)
      document.addEventListener('click', (e) => {
        if (document.body.classList.contains('sidebar-open')) {
          // Jika klik bukan di dalam sidebar dan bukan di tombol toggle
          if (!sidebar.contains(e.target) && !mobileSidebarToggle.contains(e.target)) {
             closeMobileSidebar();
          }
        }
      });

      // Reset saat resize layar (Desktop <-> Mobile switch)
      window.addEventListener('resize', () => {
        if (window.innerWidth > 1024) {
          // Reset style mobile saat kembali ke desktop
          document.body.classList.remove('sidebar-open');
          sidebar.classList.remove('mobile-open');
        }
      });

      const categoryIcons = {
        'Budaya': '🏛️', 'Alam': '🌳', 'Edukatif': '🎓', 'Hiburan': '🎡', 'Kuliner': '🍔', 'Religi': '🕌', 'Belanja': '🛍️', 'Taman': '🌷', 'Bahari': '🌊'
      };

      const uniqueCategoriesForMini = [...new Set(DATA.map(item => item.category))].sort();

      // REMOVED DUPLICATE TOGGLE BUTTON INJECTION
      if(sidebarMiniContent) {
          sidebarMiniContent.innerHTML = `
          <div class="flex flex-col items-center justify-center space-y-4 pt-4">
            <div class="flex flex-col items-center justify-center space-y-2">
              ${uniqueCategoriesForMini.map(cat => `
                  <button data-cat="${cat}" class="mini-cat-btn w-12 h-12 rounded-lg flex items-center justify-center text-2xl bg-white/80 dark:bg-stone-800/80 ring-1 ring-stone-300 dark:ring-stone-700" title="${cat}">
                      ${categoryIcons[cat] || '📍'}
                  </button>
              `).join('')}
            </div>
          </div>
          `;
      }

      function bindMiniCatButtons() {
        document.querySelectorAll('.mini-cat-btn').forEach(b => {
          b.addEventListener('click', () => {
            const c = b.getAttribute('data-cat');
            toggleCategory(c);
          });
        });
      }
      bindMiniCatButtons();

      function updateMiniCatButtonsState() {
        document.querySelectorAll('.mini-cat-btn').forEach(b => {
          const cat = b.getAttribute('data-cat');
          const isActive = activeCategories.includes(cat);
          b.classList.toggle('bg-red-700', isActive);
          b.classList.toggle('text-white', isActive);
          b.classList.toggle('bg-white/80', !isActive);
          b.classList.toggle('dark:bg-stone-800/80', !isActive);
          b.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
      }

      // UPDATED TOGGLE LOGIC
      function handleToggleSidebar() {
        if (mobileSidebarMedia.matches) {
          closeMobileSidebar();
          return;
        }
        
        const sidebar = document.getElementById('sidebar');
        const icon = document.getElementById('sidebar-toggler-icon');
        // Content elements are handled via CSS opacity/visibility now
        
        if (!sidebar) return;

        if (sidebar.classList.contains('expanded')) {
          // Collapse
          sidebar.classList.replace('expanded', 'collapsed');
          if(icon) icon.style.transform = 'rotate(180deg)';
        } else {
          // Expand
          sidebar.classList.replace('collapsed', 'expanded');
          if(icon) icon.style.transform = 'rotate(0deg)';
        }

        setTimeout(() => {
            if(window.jtmMap && window.jtmMap.invalidateSize) {
                window.jtmMap.invalidateSize();
            }
        }, 450); // Wait for transition
      }

      // Remove listener for mini-sidebar-toggler since it doesn't exist anymore
      
      // Robust Event Listener for Sidebar Toggler
      const toggleBtn = document.getElementById('sidebar-toggler');
      if (toggleBtn) {
        // Remove old listener if any to prevent duplicates (though usually safe here)
        toggleBtn.removeEventListener('click', handleToggleSidebar);
        toggleBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent bubbling
            handleToggleSidebar();
        });
      }
      
      // Fallback global listener just in case
      document.addEventListener('click', (e) => {
        const btn = e.target.closest('#sidebar-toggler');
        if (btn) {
           // If the specific listener didn't fire (e.g. button replaced), this catches it
           // We check if we already handled it to avoid double toggle? 
           // Actually simpler: just ensure handleToggleSidebar checks state correctly.
           // But best to rely on the specific listener above if possible.
        }
      });

      // Filter & Sortir dropdown toggle
      const featureMenuBtn = document.getElementById('featureMenuBtn');
      const featureMenuContent = document.getElementById('featureMenuContent');
      const featureMenuArrow = featureMenuBtn ? featureMenuBtn.querySelector('.arrow-icon') : null;

      if (featureMenuBtn && featureMenuContent) {
        featureMenuBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          featureMenuContent.classList.toggle('open');
          if (featureMenuArrow) featureMenuArrow.classList.toggle('rotate-180');
        });
      }

      // ===== NEW: Info Sidebar Logic =====
      const infoSidebarImg = document.getElementById('infoSidebarImg');
      const infoSidebarTitle = document.getElementById('infoSidebarTitle');
      const infoSidebarSubtitle = document.getElementById('infoSidebarSubtitle');
      const infoSidebarContent = document.getElementById('infoSidebarContent');
      const infoSidebarDetailView = document.getElementById('infoSidebarDetailView');
      const infoSidebarRoutePlanner = document.getElementById('infoSidebarRoutePlanner');
      const infoSidebarActions = document.getElementById('infoSidebarActions');
      const infoSidebarNavBtn = document.getElementById('infoSidebarNavBtn');
      const infoSidebarRouteBtn = document.getElementById('infoSidebarRouteBtn');
      const infoSidebarFocusBtn = document.getElementById('infoSidebarFocusBtn');

      infoSidebarNavBtn.addEventListener('click', () => {
        const plannerVisible = infoSidebarRoutePlanner.style.opacity === '1';
        if (plannerVisible) {
          closeRoutePane(); // Go back to details
        } else {
          hideInfoSidebar(); // Close panel
        }
      });


      function showInfoSidebar(data, showRoutePlannerImmediately = false) {
        const sidebar = infoSidebar;
        if (!sidebar) return;
        const coords = coordsFromData(data);

        if (mobileSidebarMedia.matches) {
          closeMobileSidebar();
        }

        // === isi teks dasar ===
        const subtitleParts = [data.category];
        if (data.district) subtitleParts.push(data.district);
        infoSidebarSubtitle.textContent = subtitleParts.join(' - ');

        infoSidebarTitle.textContent = data.name;
        const reviewText = data.review_count ? data.review_count.toLocaleString('id-ID') : '0';
        const descriptionText = data.short_desc?.trim() ? data.short_desc : 'Deskripsi belum tersedia.';
        const addressText = data.address?.trim() ? data.address : 'Alamat belum tersedia.';
        const hoursText = data.hours?.trim() ? data.hours : 'Informasi jam belum tersedia.';
        const ratingText = data.rating ?? 'N/A';

        // === tampilkan sidebar (pastikan muncul lebih dulu) ===
        sidebar.classList.add('open');

        // === delay 50ms agar DOM slider sudah ter-render baru di-init ===
        setTimeout(() => {
          initImageSlider(data.images, data);
        }, 50);

        // === routing handling (kalau ada) ===
        if (!coords) {
          rpEnd.dataset.coords = '';
        }

        if (showRoutePlannerImmediately) {
          startRoutingTo(coords);
        }


        infoSidebarContent.innerHTML = `
          <p class="text-stone-900 dark:text-stone-300 text-sm leading-relaxed mb-4 font-medium">
            ${descriptionText}
          </p>
          
          <div class="space-y-0 text-sm">
            <div class="flex items-start gap-3 py-3 border-t border-stone-200 dark:border-stone-800">
              <div class="mt-0.5 text-red-500 text-lg">📍</div>
              <div>
                <div class="font-bold text-black dark:text-stone-100">Alamat</div>
                <div class="text-stone-800 dark:text-stone-400 text-xs leading-relaxed font-medium">
                  ${addressText}
                </div>
              </div>
            </div>

            <div class="flex items-start gap-3 py-3 border-t border-stone-200 dark:border-stone-800">
              <div class="mt-0.5 text-blue-500 text-lg">🕒</div>
              <div>
                <div class="font-bold text-black dark:text-stone-100">Jam Buka</div>
                <div class="text-stone-800 dark:text-stone-400 text-xs leading-relaxed font-medium">
                  ${hoursText}
                </div>
              </div>
            </div>

            <div class="flex items-start gap-3 py-3 border-t border-stone-200 dark:border-stone-800">
              <div class="mt-0.5 text-yellow-500 text-lg">⭐</div>
              <div>
                <div class="font-bold text-black dark:text-stone-100">Rating</div>
                <div class="text-stone-800 dark:text-stone-400 text-xs leading-relaxed font-medium">
                  ${ratingText} <span class="text-stone-600 dark:text-stone-500">(${reviewText} ulasan)</span>
                </div>
              </div>
            </div>
          </div>

          <div id="reviewsSection" class="border-t border-stone-200 dark:border-stone-800 pt-4 mt-2">
            <div class="flex items-center justify-between mb-3">
              <h3 class="font-bold text-sm text-black dark:text-white">Ulasan Pengunjung</h3>
              <span id="reviewsCountText" class="text-xs text-stone-600 dark:text-stone-500">${reviewText} ulasan</span>
            </div>

            <div id="reviewsList" class="space-y-3 text-sm">
              <div class="text-xs text-stone-500">Memuat ulasan...</div>
            </div>

            <div id="reviewFormWrap" class="mt-4"></div>
          </div>
        `;

        infoSidebarRouteBtn.onclick = () => {
          if (!coords) {
            showToast('Koordinat destinasi belum tersedia.', 'warn');
            return;
          }
          rpEnd.value = data.name;
          rpEnd.dataset.coords = coords.join(',');
          openRoutePane();
        };

        infoSidebarFocusBtn.onclick = () => window.focusMarker(data.lat, data.lng);
        const infoSidebarFavBtn = document.getElementById('infoSidebarFavBtn');
        const updateFavButton = () => {
          if (!infoSidebarFavBtn) return;
          const isFav = favoriteIds.has(Number(data.id));
          infoSidebarFavBtn.textContent = isFav ? 'Hapus Favorit' : 'Tambah Favorit';
          infoSidebarFavBtn.className = isFav
            ? 'w-full px-4 py-3 rounded-xl bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-200 border border-red-200 dark:border-red-600 font-semibold hover:bg-red-100 dark:hover:bg-red-800 transition-colors'
            : 'w-full px-4 py-3 rounded-xl bg-white/20 dark:bg-stone-900/30 border border-white/40 dark:border-stone-700 font-semibold hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors';
        };
        if (infoSidebarFavBtn) {
          infoSidebarFavBtn.onclick = async () => {
            const ok = await toggleFavoriteById(data.id);
            if (!ok) return;
            updateFavButton();
          };
          updateFavButton();
        }

        if (showRoutePlannerImmediately) {
          if (coords) {
            rpEnd.value = data.name;
            rpEnd.dataset.coords = coords.join(',');
            openRoutePane();
          } else {
            showToast('Koordinat destinasi belum tersedia.', 'warn');
            closeRoutePane();
          }
        } else {
          closeRoutePane();
        }

        currentSidebarLocationId = data.id;
        setTimeout(() => loadReviews(data.id), 0);
        infoSidebar.classList.add('open');
      }

      function hideInfoSidebar(options = {}) {
        if (!infoSidebar) return;
        const { resetRoutePane = true } = options;
        infoSidebar.classList.remove('open');
        if (resetRoutePane) {
          setTimeout(() => {
            closeRoutePane();
          }, 400);
        }
      }

      // ===== Pipeline =====
      function update() {
        const filtered = filterData();
        // Defer the UI update for the slider to ensure buttons are in the DOM
        setTimeout(updateActiveButtonUI, 0);
        renderLists(filtered);
        buildMarkers(filtered);
        updateSheetVisibility();
        updateMiniCatButtonsState();
        updateSortButtonsUI();
      }

      // ===== NEW: Featured Destinations Section (Swiper) =====
      let featuredAnimationObserverSetup = false;
      let featuredSwiperInstance = null;

// ==========================================
// RENDER DESTINASI POPULER (REVISI: HAPUS INFO & BINTANG BIRU)
// ==========================================
function renderFeaturedDestinations() {
  const featuredContainer = document.getElementById('featured-destinations');
  if (!featuredContainer) return;

  let featuredData = DATA.filter(d => d.is_featured);
  if (!featuredData.length) {
    // Fallback: ambil top rating jika tidak ada yang featured
    featuredData = [...DATA]
      .sort((a, b) => (b.rating - a.rating) || (b.review_count - a.review_count))
      .slice(0, 8); 
  } else {
    featuredData = featuredData.slice(0, 10);
  }

  featuredContainer.innerHTML = featuredData.map(d => `
    <div class="swiper-slide relative w-[300px] h-[400px] rounded-3xl overflow-hidden border border-stone-200 bg-white dark:border-stone-700 dark:bg-stone-900 shadow-lg group">
        <div class="absolute inset-0 ${d.images?.[0] ? '' : 'jtm-img-fallback'}">
            ${d.images?.[0] ? `<img src="${d.images[0]}" alt="${d.name}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" onerror="this.classList.add('hidden'); this.parentElement.classList.add('jtm-img-fallback');">` : ''}
            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
        </div>
        
        <div class="absolute bottom-0 left-0 w-full p-5 space-y-3 z-10">
            <div class="flex items-center gap-2 text-xs text-white/90">
              <span class="px-2.5 py-0.5 rounded-full bg-blue-600 text-white font-semibold shadow-sm">
                ${d.rating || '4.5'} ★
              </span>
              <span class="font-medium tracking-wide drop-shadow-md">${d.district || 'Jakarta'}</span>
            </div>
            
            <h3 class="text-xl font-bold text-white leading-tight drop-shadow-md">${d.name}</h3>
            <p class="text-sm text-stone-300 line-clamp-2 leading-relaxed">${d.short_desc || 'Eksplor destinasi ini via peta JTM.'}</p>
            
            <div class="pt-3">
                 <button class="w-full py-3 rounded-xl bg-white text-stone-900 text-sm font-bold hover:bg-stone-200 active:scale-[0.98] transition shadow-lg" onclick="window.handleFeaturedClick(${d.id})">
                    Lihat Peta
                 </button>
            </div>
        </div>
    </div>
  `).join('');

  // Re-init Swiper jika belum ada
  if (!featuredSwiperInstance) {
       featuredSwiperInstance = new Swiper(".featuredSwiper", {
        effect: "coverflow",
        grabCursor: true,
        centeredSlides: true,
        slidesPerView: "auto",
        slideToClickedSlide: true,
        coverflowEffect: {
          rotate: 0,
          stretch: 0,
          depth: 200,
          modifier: 1.5,
          slideShadows: false, // Matikan shadow bawaan swiper agar lebih bersih
        },
        pagination: {
          el: ".swiper-pagination",
          clickable: true
        },
        autoplay: {
          delay: 3000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true
        },
        loop: true
      });
  } else {
      featuredSwiperInstance.update();
  }
}

      function renderVibesSection() {
        const section = document.getElementById('jtm-vibes');
        if (!section) return;
        const list = dataList();

        const generateCard = (vibe) => {
          const matches = list.filter(d => vibe.destinationIds.some(id => id === d.id || id === d.slug || id === d.name));
          const primary = matches[0] || list.find(d => Array.isArray(d.images) && d.images.length);
          const image = primary?.images?.[0] || '';
          const district = primary?.district || primary?.address || 'Jakarta';
          const idsValue = vibe.destinationIds.join(',');

          return `
            <button type="button" data-vibe-ids="${idsValue}" class="relative overflow-hidden rounded-3xl w-[280px] flex-shrink-0 h-[360px] bg-black text-left group shadow-lg shadow-black/30 border border-white/10 transition-transform hover:scale-105">
              <div class="absolute inset-0 ${image ? '' : 'jtm-img-fallback'}">
                ${image ? `<img src="${image}" alt="${vibe.title}" class="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" onerror="this.classList.add('hidden'); this.parentElement.classList.add('jtm-img-fallback');">` : ''}
                <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
              </div>
              <div class="relative p-6 flex flex-col justify-end h-full gap-3 z-10">
                <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-sm font-semibold w-fit border border-white/25 shadow-sm">
                  <span>${vibe.emoji}</span>
                  <span>${vibe.title}</span>
                </div>
                <p class="text-sm text-stone-200 drop-shadow-md leading-relaxed">${vibe.description}</p>
                <div class="pt-2 border-t border-white/10 mt-1">
                  <div class="flex items-center gap-2 text-[11px] text-white/80">
                     <span>📍 ${district}</span>
                  </div>
                </div>
              </div>
            </button>
          `;
        };

        const cardsHTML = VIBES_CONFIG.map(generateCard).join('');
        
        // Inject HTML with Duplication for Infinite Loop
        section.innerHTML = `
          <div class="absolute inset-0 pointer-events-none -z-10">
            <div class="absolute top-0 left-0 w-96 h-96 bg-purple-500/12 dark:bg-purple-500/20 blur-[140px] rounded-full"></div>
            <div class="absolute bottom-0 right-0 w-96 h-96 bg-sky-500/10 dark:bg-sky-500/20 blur-[140px] rounded-full"></div>
          </div>
          
          <div class="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8 text-center mb-10">
             <h2 class="text-3xl md:text-4xl font-bold category-font text-stone-900 dark:text-white mb-3">
               Jelajahi Sesuai <span class="bg-gradient-to-r from-purple-500 to-sky-500 text-transparent bg-clip-text">Vibes Kamu</span>
             </h2>
             <p class="text-lg text-stone-600 dark:text-stone-300 max-w-2xl mx-auto">
              Pilih suasana perjalananmu, biar JTM bantu carikan spot yang pas.
            </p>
          </div>
          
          <div class="marquee-container py-4">
             <div class="marquee-track">
                ${cardsHTML} ${cardsHTML}
             </div>
          </div>
        `;

        section.querySelectorAll('[data-vibe-ids]').forEach((card) => {
          card.addEventListener('click', () => {
            const ids = (card.dataset.vibeIds || '')
              .split(',')
              .map(val => {
                const num = Number(val.trim());
                return Number.isNaN(num) ? val.trim() : num;
              })
              .filter(Boolean);
            scrollToMap();
            setTimeout(() => focusDestinationsByIds(ids, { openSidebar: true, openRoute: true }), 120);
          });
        });
      }

      function renderEventsSection() {
        const section = document.getElementById('jtm-events');
        if (!section) return;
        const list = dataList();

        section.innerHTML = `
          <div class="jtm-event-hero">
            <!-- VIDEO BACKGROUND -->
            <video class="jtm-event-video-bg" src="video/sui1.mp4" autoplay muted loop playsinline></video>

            <div class="jtm-event-overlay"></div>

            <div class="jtm-event-content">
              <div class="jtm-event-header">
                <p class="jtm-event-pill">Event Spesial &amp; Musim Terbaik</p>
                <h2 class="jtm-event-title">Connect Event &amp; Seasonal</h2>
                <p class="jtm-event-desc">
                  Dari festival budaya sampai konser besar, temukan event yang
                  bikin perjalananmu ke Jakarta jauh lebih berkesan.
                </p>
              </div>

              <!-- GRID LAYOUT (No Scrollbar) -->
              <div class="jtm-event-cards" id="events-grid-container">
                 <!-- Cards injected here -->
              </div>
            </div>
          </div>
        `;

        const gridContainer = document.getElementById('events-grid-container');
        if (!gridContainer) return;

        const cardsHTML = EVENTS_CONFIG.map((evt) => {
          const linked = list.filter(d => evt.destinationIds.some(id => id === d.id || id === d.slug || id === d.name));
          const primary = linked[0] || list.find(d => Array.isArray(d.images) && d.images.length);
          const image = primary?.images?.[0] || '';
          const idsValue = evt.destinationIds.join(',');
          const dateChip = evt.dateText.split('|')[0].trim();
          const tagsText = (evt.tags || []).join(' • ');

          return `
            <article class="jtm-event-card group">
                <div class="jtm-event-thumb">
                   <div class="jtm-event-thumb-chip">${dateChip}</div>
                   <img src="${image}" alt="${evt.title}" onerror="this.src='https://placehold.co/400x300/1e293b/ffffff?text=Event';">
                </div>
                
                <div class="jtm-event-card-body">
                    <h4 class="jtm-event-card-title group-hover:text-blue-400 transition-colors">${evt.title}</h4>
                    <p class="jtm-event-card-meta">${tagsText}</p>
                    <p class="jtm-event-card-desc line-clamp-3">
                      ${evt.description}
                    </p>
                    <button data-event-ids="${idsValue}" class="jtm-event-cta">Lihat detail</button>
                </div>
            </article>
          `;
        }).join('');

        gridContainer.innerHTML = cardsHTML;

        gridContainer.querySelectorAll('[data-event-ids]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const ids = (btn.dataset.eventIds || '')
              .split(',')
              .map(val => {
                const num = Number(val.trim());
                return Number.isNaN(num) ? val.trim() : num;
              })
              .filter(Boolean);
            scrollToMap();
            setTimeout(() => focusDestinationsByIds(ids, { openSidebar: true, openRoute: true }), 120);
          });
        });
      }

      // NEW: Sort functionality
      const sortOptionsContainer = document.getElementById('sortOptions');

      function updateSortButtonsUI() {
        if (!sortOptionsContainer) return;
        const buttons = sortOptionsContainer.querySelectorAll('.sort-btn');
        buttons.forEach(btn => {
          const isActive = btn.dataset.sort === currentSort;
          btn.classList.toggle('active', isActive);
        });
      }

      if (sortOptionsContainer) {
        sortOptionsContainer.addEventListener('click', (e) => {
          if (e.target.matches('.sort-btn')) {
            const sortType = e.target.dataset.sort;
            if (sortType) {
              currentSort = sortType;
              update();
            }
          }
        });
      }

      // --- ETA UPDATE: Tambahkan fungsi jam real-time ---
      const clockElement = document.getElementById('currentTimeClock');
      function updateClock() {
        if (!clockElement) return;
        const now = new Date();
        const hours = String(now.getHours()).padStart(2, '0');
        const minutes = String(now.getMinutes()).padStart(2, '0');
        clockElement.textContent = `${hours}:${minutes}`;
      }
      setInterval(updateClock, 1000); // Update setiap detik
      updateClock(); // Panggil sekali saat load

      // --- NEW: Route Planner Mode Slider ---
      const rpModeSlider = document.getElementById('rp-mode-slider');
      const rpModeButtons = document.querySelectorAll('.rpModeBtn');

      function updateSliderPosition(activeButton) {
        if (!rpModeSlider || !activeButton) return;
        rpModeSlider.style.left = `${activeButton.offsetLeft}px`;
        rpModeSlider.style.width = `${activeButton.offsetWidth}px`;

        rpModeButtons.forEach(btn => btn.classList.remove('active'));
        activeButton.classList.add('active');
      }

      async function loadFavorites() {
        favoriteIds.clear();
        const token = localStorage.getItem("jtm_token");
        if (!token) return;

        try {
          const res = await fetch(`${API_BASE}/api/me/favorites`, {
            headers: { Authorization: `Bearer ${token}` }
          });

          if (!res.ok) {
            console.warn("loadFavorites gagal", res.status);
            return;
          }

          const rows = await res.json();

          (Array.isArray(rows) ? rows : []).forEach(r => {
            const id = Number(r.id ?? r.location_id ?? r.locationId);
            if (Number.isFinite(id)) favoriteIds.add(id);
          });
        } catch (err) {
          console.warn('Gagal memuat daftar favorit', err);
        }
      }

      const favoritesMenuBtn = document.getElementById("favoritesMenuBtn");
      const favoritesModal = document.getElementById("favoritesModal");
      const favoritesModalClose = document.getElementById("favoritesModalClose");
      const favoritesList = document.getElementById("favoritesList");

      function renderFavoritesList() {
        if (!favoritesList) return;
        const favs = DATA.filter(d => favoriteIds.has(Number(d.id)));

        if (!favs.length) {
          favoritesList.innerHTML = `<div class="text-sm opacity-70">Belum ada destinasi favorit.</div>`;
          return;
        }

        favoritesList.innerHTML = favs.map(d => `
      <div class="flex gap-3 p-3 rounded-xl ring-1 ring-stone-200 dark:ring-stone-700 bg-white dark:bg-stone-800">
        <img src="${d.images?.[0] || "https://placehold.co/160x160?text=No+Image"}"
             class="w-20 h-20 rounded-lg object-cover"
             onerror="this.onerror=null;this.src='https://placehold.co/160x160?text=No+Image';"/>
        <div class="flex-1">
          <div class="font-semibold">${d.name}</div>
          <div class="text-xs opacity-70">${d.category}${d.district ? "  " + d.district : ""}</div>
          <div class="text-xs opacity-70 mb-2"> ${d.rating ?? 0} (${d.review_count ?? 0})</div>
          <div class="flex gap-2">
            <button class="text-xs px-2 py-1 rounded-lg bg-stone-200 dark:bg-stone-700"
              onclick="closeFavoritesModal(); window.focusAndShowInfo(${d.id})">
              Lihat
            </button>
            <button class="text-xs px-2 py-1 rounded-lg bg-red-500 text-white"
              onclick="window.toggleFavoriteById(${d.id})">
              Hapus
            </button>
          </div>
        </div>
      </div>
    `).join("");
      }
      window.renderFavoritesList = renderFavoritesList;

      function openFavoritesModal() {
        if (!favoritesModal) return;
        favoritesModal.classList.remove("hidden");
        renderFavoritesList();
      }
      window.openFavoritesModal = openFavoritesModal;

      function closeFavoritesModal() {
        if (!favoritesModal) return;
        favoritesModal.classList.add("hidden");
      }
      window.closeFavoritesModal = closeFavoritesModal;

      favoritesMenuBtn?.addEventListener("click", openFavoritesModal);
      favoritesModalClose?.addEventListener("click", closeFavoritesModal);
      favoritesModal?.addEventListener("click", (e) => { if (e.target === favoritesModal) closeFavoritesModal(); });

      // ===== Admin Panel (in-page) =====
      const adminOverlay = document.getElementById('adminOverlay');
      const adminCloseBtn = document.getElementById('adminCloseBtn');
      const adminRefreshBtn = document.getElementById('adminRefreshBtn');
      const adminSearchInput = document.getElementById('adminSearchInput');
      const adminTableBody = document.getElementById('adminTableBody');
      const adminStatus = document.getElementById('adminStatus');
      const adminAddBtn = document.getElementById('adminAddBtn');
      const adminPanelBtn = document.getElementById('adminPanelBtn');
      const adminTabLocations = document.getElementById('adminTabLocations');
      const adminTabReviews = document.getElementById('adminTabReviews');
      const adminReviewsPlaceholder = document.getElementById('adminReviewsPlaceholder');

      const adminFormModal = document.getElementById('adminFormModal');
      const adminForm = document.getElementById('adminForm');
      const adminFormTitle = document.getElementById('adminFormTitle');
      const adminFormClose = document.getElementById('adminFormClose');
      const admCancel = document.getElementById('admCancel');
      const admSubmit = document.getElementById('admSubmit');
      const admFormStatus = document.getElementById('admFormStatus');

      const admName = document.getElementById('admName');
      const admCategory = document.getElementById('admCategory');
      const admAddress = document.getElementById('admAddress');
      const admShortDesc = document.getElementById('admShortDesc');
      const admDescription = document.getElementById('admDescription');
      const admMainPhoto = document.getElementById('admMainPhoto');
      const admPhotos = document.getElementById('admPhotos');
      const admLat = document.getElementById('admLat');
      const admLng = document.getElementById('admLng');
      const admFeatured = document.getElementById('admFeatured');
      const admMapEl = document.getElementById('admMap');

      let ADMIN_LOCATIONS = [];
      let adminEditingId = null;
      let adminMap = null;
      let adminMarker = null;

      function getAdminToken() {
        return localStorage.getItem('jtm_token');
      }
      function getAdminUser() {
        try { return JSON.parse(localStorage.getItem('jtm_user') || 'null'); }
        catch { return null; }
      }
      function ensureAdminAccess() {
        const token = getAdminToken();
        const user = getAdminUser();
        if (!token || !user || user.role !== 'admin') {
          showToast('Login sebagai admin dulu', 'warn');
          if (window.openAuthModal) window.openAuthModal('login');
          return false;
        }
        return true;
      }

      function openAdminPanel() {
        if (!ensureAdminAccess()) return;
        adminStatus.textContent = '';
        adminOverlay?.classList.remove('hidden');
        loadAdminList();
        setAdminTab('locations');
      }
      function closeAdminPanel() {
        adminOverlay?.classList.add('hidden');
        adminStatus.textContent = '';
      }

      async function loadAdminLocations() {
        const token = getAdminToken();
        if (!token) throw new Error("Unauthorized");
        const res = await fetch(`${API_BASE}/api/admin/locations`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error(await res.text());
        return await res.json();
      }

      async function loadAdminList() {
        if (!adminTableBody) return;
        adminTableBody.innerHTML = `<tr><td colspan="6" class="py-4 text-center text-stone-300">Memuat data...</td></tr>`;
        try {
          const rows = await loadAdminLocations();
          ADMIN_LOCATIONS = Array.isArray(rows) ? rows : [];
          renderAdminTable();
        } catch (err) {
          adminTableBody.innerHTML = `<tr><td colspan="6" class="py-4 text-center text-red-300">Gagal memuat data.</td></tr>`;
          adminStatus.textContent = err.message || "Gagal memuat data.";
        }
      }

      function renderAdminTable() {
        if (!adminTableBody) return;
        const q = (adminSearchInput?.value || "").toLowerCase();
        const filtered = ADMIN_LOCATIONS.filter(item => {
          const name = (item.name || "").toLowerCase();
          const cat = (item.category || "").toLowerCase();
          return !q || name.includes(q) || cat.includes(q);
        });
        if (!filtered.length) {
          adminTableBody.innerHTML = `<tr><td colspan="6" class="py-4 text-center text-stone-300">Tidak ada data.</td></tr>`;
          return;
        }
        adminTableBody.innerHTML = filtered.map(item => {
          const rating = item.avg_rating ?? item.rating ?? 0;
          const totalReviews = item.total_reviews ?? item.review_count ?? 0;
          return `
        <tr class="border-b border-white/5 last:border-0 odd:bg-white/0 even:bg-white/5 hover:bg-white/10">
          <td class="py-2 px-3 font-semibold text-white">${item.name || "-"}</td>
          <td class="py-2 px-3 text-stone-200">${item.category || "-"}</td>
          <td class="py-2 px-3">${Number(rating).toFixed(2)}</td>
          <td class="py-2 px-3">${totalReviews}</td>
          <td class="py-2 px-3">
            ${item.is_featured ? '<span class="px-2 py-1 text-xs rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/40">ON</span>' : '<span class="px-2 py-1 text-xs rounded-full bg-white/10 text-stone-200 border border-white/20">OFF</span>'}
          </td>
          <td class="py-2 px-3 text-right">
            <div class="flex justify-end gap-2">
              <button data-admin-edit="${item.id}" class="px-3 py-1.5 rounded-lg text-xs bg-white/10 border border-white/10 text-white hover:bg-white/20">Edit</button>
              <button data-admin-del="${item.id}" class="px-3 py-1.5 rounded-lg text-xs bg-red-500/20 border border-red-400/40 text-red-100 hover:bg-red-500/30">Hapus</button>
            </div>
          </td>
        </tr>
      `;
        }).join("");

        adminTableBody.querySelectorAll('[data-admin-edit]').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-admin-edit');
            const item = ADMIN_LOCATIONS.find(it => String(it.id) === String(id));
            openAdminForm('edit', item);
          });
        });
        adminTableBody.querySelectorAll('[data-admin-del]').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-admin-del');
            deleteAdminLocation(id);
          });
        });
      }

      function openAdminForm(mode = 'create', data = null) {
        if (!ensureAdminAccess()) return;
        adminEditingId = mode === 'edit' ? data?.id : null;
        if (adminFormTitle) adminFormTitle.textContent = mode === 'edit' ? 'Edit Lokasi' : 'Tambah Lokasi';
        admFormStatus.textContent = '';
        admName.value = data?.name || '';
        admCategory.value = data?.category || '';
        admAddress.value = data?.address || '';
        admShortDesc.value = data?.short_desc || '';
        admDescription.value = data?.description || '';
        admMainPhoto.value = data?.main_photo_url || '';
        const photosArr = Array.isArray(data?.photos)
          ? data.photos.map(p => p.photo_url || p.url || p.src).filter(Boolean)
          : [];
        admPhotos.value = photosArr.join('\n');
        admLat.value = data?.latitude ?? data?.lat ?? '';
        admLng.value = data?.longitude ?? data?.lng ?? '';
        admFeatured.checked = Boolean(data?.is_featured);
        adminFormModal?.classList.remove('hidden');
        initAdminMap();
        setTimeout(() => syncAdminMarker(), 100);
      }
      function closeAdminForm() {
        adminFormModal?.classList.add('hidden');
        admFormStatus.textContent = '';
      }

      function collectAdminPayload() {
        const payload = {
          name: admName.value.trim(),
          category: admCategory.value.trim(),
          address: admAddress.value.trim(),
          short_desc: admShortDesc.value.trim() || null,
          description: admDescription.value.trim() || null,
          main_photo_url: admMainPhoto.value.trim() || null,
          latitude: Number(admLat.value),
          longitude: Number(admLng.value),
          is_featured: admFeatured.checked ? 1 : 0,
          photos: (admPhotos.value || "").split(/\n/).map(s => s.trim()).filter(Boolean)
        };
        if (!payload.name || !payload.category || !payload.address || !Number.isFinite(payload.latitude) || !Number.isFinite(payload.longitude)) {
          return { error: "Nama, kategori, alamat, latitude, dan longitude wajib diisi." };
        }
        return { payload };
      }

      async function submitAdminForm(event) {
        event.preventDefault();
        if (!ensureAdminAccess()) return;
        admFormStatus.textContent = '';
        admSubmit.disabled = true;
        admSubmit.textContent = 'Menyimpan...';

        const { payload, error } = collectAdminPayload();
        if (error) {
          admFormStatus.textContent = error;
          showToast(error, 'warn');
          admSubmit.disabled = false;
          admSubmit.textContent = 'Simpan';
          return;
        }

        const token = getAdminToken();
        const method = adminEditingId ? 'PUT' : 'POST';
        const url = adminEditingId ? `${API_BASE}/api/admin/locations/${adminEditingId}` : `${API_BASE}/api/admin/locations`;

        try {
          const res = await fetch(url, {
            method,
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`
            },
            body: JSON.stringify(payload)
          });
          if (!res.ok) {
            const errData = await res.json();
            throw new Error(errData.message || 'Gagal menyimpan data');
          }
          showToast(adminEditingId ? 'Lokasi diperbarui' : 'Lokasi ditambahkan', 'success');
          closeAdminForm();
          await loadAdminList();
          await loadLocationsFromAPI();
        } catch (err) {
          admFormStatus.textContent = err.message || 'Gagal menyimpan data.';
        } finally {
          admSubmit.disabled = false;
          admSubmit.textContent = 'Simpan';
        }
      }

      async function deleteAdminLocation(id) {
        if (!id) return;
        if (!ensureAdminAccess()) return;
        if (!confirm('Yakin hapus lokasi ini?')) return;
        const token = getAdminToken();
        try {
          const res = await fetch(`${API_BASE}/api/admin/locations/${id}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
          });
          if (!res.ok) throw new Error(await res.text());
          showToast('Lokasi berhasil dihapus', 'success');
          await loadAdminList();
          await loadLocationsFromAPI();
        } catch (err) {
          showToast(err.message || 'Gagal menghapus lokasi', 'error');
        }
      }

      adminPanelBtn?.addEventListener('click', (e) => { e.preventDefault(); openAdminPanel(); });
      adminCloseBtn?.addEventListener('click', closeAdminPanel);
      adminRefreshBtn?.addEventListener('click', loadAdminList);
      adminSearchInput?.addEventListener('input', renderAdminTable);
      adminAddBtn?.addEventListener('click', () => openAdminForm('create'));

      adminForm?.addEventListener('submit', submitAdminForm);
      admCancel?.addEventListener('click', closeAdminForm);
      adminFormClose?.addEventListener('click', closeAdminForm);
      adminFormModal?.addEventListener('click', (e) => { if (e.target === adminFormModal) closeAdminForm(); });

      function setAdminTab(tab) {
        if (!adminOverlay) return;
        const isLocations = tab === 'locations';
        adminTabLocations?.classList.toggle('bg-white/15', isLocations);
        adminTabLocations?.classList.toggle('border-white/20', isLocations);
        adminTabReviews?.classList.toggle('bg-white/15', !isLocations);
        adminTabReviews?.classList.toggle('border-white/20', !isLocations);
        const locationSection = adminTableBody?.closest('div.rounded-xl');
        if (locationSection) locationSection.parentElement?.classList.toggle('hidden', !isLocations);
        adminReviewsPlaceholder?.classList.toggle('hidden', isLocations);
      }

      adminTabLocations?.addEventListener('click', () => setAdminTab('locations'));
      adminTabReviews?.addEventListener('click', () => setAdminTab('reviews'));

      function initAdminMap() {
        if (!admMapEl) return;
        if (!adminMap) {
          adminMap = L.map(admMapEl).setView([-6.2, 106.816], 12);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '&copy; OpenStreetMap'
          }).addTo(adminMap);
          adminMap.on('click', (e) => {
            const { lat, lng } = e.latlng;
            admLat.value = lat.toFixed(6);
            admLng.value = lng.toFixed(6);
            syncAdminMarker();
          });
        }
        setTimeout(() => adminMap?.invalidateSize(), 50);
        syncAdminMarker();
      }

      function syncAdminMarker() {
        if (!adminMap) return;
        const lat = parseFloat(admLat.value);
        const lng = parseFloat(admLng.value);
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;
        if (!adminMarker) {
          adminMarker = L.marker([lat, lng]).addTo(adminMap);
        } else {
          adminMarker.setLatLng([lat, lng]);
        }
        adminMap.setView([lat, lng], adminMap.getZoom() || 12);
      }

      // ===== Reviews / Ulasan =====
      function renderStars(n) {
        const value = Math.max(0, Math.min(5, Number(n) || 0));
        return Array.from({ length: 5 }, (_, i) => (i < value ? '★' : '☆')).join('');
      }

      async function loadReviews(locationId) {
        const listEl = document.getElementById('reviewsList');
        const formWrap = document.getElementById('reviewFormWrap');
        const countText = document.getElementById('reviewsCountText');
        if (!listEl || !formWrap) return;

        listEl.innerHTML = `<div class="text-xs text-stone-500">Memuat ulasan...</div>`;

        try {
          const res = await fetch(`${API_BASE}/api/locations/${locationId}/reviews`);
          const rows = await res.json();
          const reviews = Array.isArray(rows) ? rows : [];

          if (countText) {
            countText.textContent = `${reviews.length.toLocaleString('id-ID')} ulasan`;
          }

          if (!reviews.length) {
            listEl.innerHTML = `<div class="text-xs text-stone-500">Belum ada ulasan.</div>`;
          } else {
            listEl.innerHTML = reviews.map(r => {
              const name = (r.user_name || r.name || "Anonim").toString();
              const rating = Number(r.rating || 0);
              const comment = (r.comment || r.text || "").toString();
              const date = r.created_at ? new Date(r.created_at).toLocaleDateString('id-ID') : "";
              return `
          <div class="p-3 rounded-xl bg-white dark:bg-stone-900 ring-1 ring-stone-200 dark:ring-stone-700">
            <div class="flex items-center justify-between">
              <div class="font-semibold">${name}</div>
              <div class="text-xs text-stone-500">${date}</div>
            </div>
            <div class="text-yellow-500 text-sm">${renderStars(rating)}</div>
            ${comment ? `<div class="mt-1 text-stone-700 dark:text-stone-300">${comment}</div>` : ""}
          </div>
        `;
            }).join("");
          }

          renderReviewForm(locationId);
        } catch (e) {
          listEl.innerHTML = `<div class="text-xs text-red-500">Gagal memuat ulasan.</div>`;
          renderReviewForm(locationId);
        }
      }

      function renderReviewForm(locationId) {
        const formWrap = document.getElementById('reviewFormWrap');
        if (!formWrap) return;

        const token = localStorage.getItem('jtm_token');

        if (!token) {
          formWrap.innerHTML = `
        <button id="loginToReviewBtn"
          class="w-full mt-2 px-3 py-2 rounded-lg bg-stone-200 dark:bg-stone-700 text-sm">
          Login untuk menulis ulasan
        </button>
      `;
          document.getElementById('loginToReviewBtn')?.addEventListener('click', () => {
            if (window.openAuthModal) window.openAuthModal("login");
            else showToast("Silakan login dulu", "warn");
          });
          return;
        }

        formWrap.innerHTML = `
      <div class="mt-2 p-3 rounded-xl bg-stone-50 dark:bg-stone-800/60 ring-1 ring-stone-200 dark:ring-stone-700">
        <div class="text-sm font-semibold mb-1">Tulis Ulasan</div>
        <div id="starPicker" class="flex gap-1 text-2xl mb-2 cursor-pointer select-none"></div>
        <textarea id="reviewComment" rows="3"
          class="w-full text-sm p-2 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700"
          placeholder="Bagaimana pengalaman kamu?"></textarea>
        <button id="submitReviewBtn"
          class="mt-2 w-full px-3 py-2 rounded-lg bg-red-500 text-white text-sm">
          Kirim Ulasan
        </button>
        <div id="reviewStatus" class="text-xs mt-1 text-stone-500"></div>
      </div>
    `;

        let selectedRating = 0;
        const starPicker = document.getElementById('starPicker');
        const statusEl = document.getElementById('reviewStatus');

        starPicker.innerHTML = Array.from({ length: 5 }, (_, i) => `<span data-v="${i + 1}">☆</span>`).join("");

        function paintStars(v) {
          starPicker.querySelectorAll('span').forEach(sp => {
            sp.textContent = Number(sp.dataset.v) <= v ? '★' : '☆';
          });
        }

        starPicker.querySelectorAll('span').forEach(sp => {
          sp.addEventListener('mouseenter', () => paintStars(Number(sp.dataset.v)));
          sp.addEventListener('click', () => {
            selectedRating = Number(sp.dataset.v);
            paintStars(selectedRating);
          });
        });
        starPicker.addEventListener('mouseleave', () => paintStars(selectedRating));

        document.getElementById('submitReviewBtn').addEventListener('click', async () => {
          const comment = document.getElementById('reviewComment').value.trim();
          if (!selectedRating) {
            statusEl.textContent = "Pilih bintang dulu.";
            return;
          }

          statusEl.textContent = "Mengirim...";
          try {
            const res = await fetch(`${API_BASE}/api/locations/${locationId}/reviews`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${token}`
              },
              body: JSON.stringify({ rating: selectedRating, comment })
            });
            const json = await res.json().catch(() => ({}));

            if (!res.ok) {
              statusEl.textContent = json.message || "Gagal mengirim ulasan.";
              return;
            }

            showToast("Ulasan tersimpan", "success");
            await loadReviews(locationId); // refresh list after submit
          } catch (e) {
            statusEl.textContent = "Gagal mengirim ulasan.";
          }
        });

        paintStars(selectedRating);
      }

      async function toggleFavoriteById(locationId) {
        const locId = Number(locationId);
        const token = localStorage.getItem("jtm_token");

        if (!token) {
          if (window.openAuthModal) window.openAuthModal("login");
          return false;
        }

        const isFav = favoriteIds.has(locId);
        const url = `${API_BASE}/api/locations/${locId}/favorite`;

        const opts = {
          method: isFav ? "DELETE" : "POST",
          headers: {
            Authorization: `Bearer ${token}`
          }
        };

        try {
          const res = await fetch(url, opts);
          if (!res.ok) {
            let msg = "Gagal menyimpan favorit";
            try {
              const j = await res.json();
              msg = j.error || j.message || msg;
            } catch { }
            if (window.showToast) window.showToast(msg, "error");
            else alert(msg);
            return false;
          }

          if (isFav) favoriteIds.delete(locId);
          else favoriteIds.add(locId);

          if (window.showToast) {
            window.showToast(isFav ? "Favorit dihapus" : "Favorit disimpan", "success");
          }

          renderFavoritesList();
          return true;
        } catch (err) {
          console.warn('Gagal update favorit', err);
          if (window.showToast) window.showToast("Gagal menyimpan favorit.", "error");
          return false;
        }
      }
      window.toggleFavoriteById = toggleFavoriteById;

      rpModeButtons.forEach(btn => {
        btn.addEventListener('click', () => updateSliderPosition(btn));
      });

      // Initialize slider position
      const initialActiveMode = document.querySelector('.rpModeBtn[data-label="Mobil"]');
      if (initialActiveMode) {
        // Use timeout to ensure layout is calculated
        setTimeout(() => updateSliderPosition(initialActiveMode), 50);
      }

      // ===== API Loader (API-first, fallback hardcode) =====
      function normalizeImages(row) {
        const out = [];
        const push = (u) => {
          if (typeof u === "string" && u.trim()) out.push(u.trim());
        };
        const fromArray = (arr) => {
          (arr || []).forEach(p => {
            if (typeof p === "string") push(p);
            else if (p && typeof p === "object") {
              push(p.photo_url || p.url || p.src);
            }
          });
        };

        // kemungkinan field dari backend
        if (Array.isArray(row.images)) fromArray(row.images);
        if (Array.isArray(row.photos)) fromArray(row.photos);
        if (Array.isArray(row.location_photos)) fromArray(row.location_photos);

        // kalau backend ngirim string CSV
        if (typeof row.photo_urls === "string") {
          row.photo_urls.split(",").forEach(push);
        }
        if (Array.isArray(row.photo_urls)) fromArray(row.photo_urls);

        // fallback utama
        push(row.main_photo_url);

        const unique = [...new Set(out)];
        return unique.length ? unique : ["https://placehold.co/600x400?text=No+Image"];
      }

      function normalizeLocation(row) {
        const lat = Number(row.latitude ?? row.lat);
        const lng = Number(row.longitude ?? row.lng);

        // deskripsi lengkap
        const description = (row.description ?? row.desc ?? "").toString();

        // deskripsi singkat supaya Destinasi Populer tidak 'undefined'
        const derivedShort = description.trim().length
          ? (description.length > 140 ? description.slice(0, 140) + "..." : description)
          : "Deskripsi belum tersedia.";
        const short_desc = (row.short_desc ?? row.shortDescription ?? derivedShort).toString();

        // featured dari DB
        const is_featured = Boolean(row.is_featured ?? row.isFeatured ?? row.featured ?? 0);

        const images = normalizeImages(row);

        return {
          id: row.id,
          name: row.name || 'Tanpa Nama',
          category: row.category || 'Lainnya',

          // legacy JTM / Leaflet butuh lat & lng
          lat,
          lng,
          latitude: lat,
          longitude: lng,

          address: row.address || '',
          district: row.district || (row.address ? row.address.split(',').pop().trim() : ''),

          description,
          short_desc,
          is_featured,

          rating: Number(row.avg_rating ?? row.rating ?? 0),
          review_count: Number(row.total_reviews ?? row.review_count ?? 0),

          images,
          mainPhoto: images[0] || row.main_photo_url || ""
        };
      }

      async function loadLocationsFromAPI() {
        try {
          const res = await fetch(`${API_BASE}/api/locations`);
          if (!res.ok) throw new Error("HTTP " + res.status);
          const rows = await res.json();

          if (Array.isArray(rows) && rows.length) {
            DATA = rows.map(normalizeLocation)
              .filter(d => Number.isFinite(d.lat) && Number.isFinite(d.lng));
            console.log("JTM pakai data dari DB/API");
          } else {
            console.warn("API kosong, fallback hardcode");
          }
        } catch (err) {
          console.warn("Fetch API gagal, fallback hardcode:", err);
          DATA = Array.isArray(window.destinasiData) ? window.destinasiData : [];
        } finally {
          // render ulang setelah DATA siap
          window.DATA = DATA;
          bindSearch();
          renderCategoryGrid();
          update();
          renderFeaturedDestinations();
          renderVibesSection();
          renderEventsSection();
          await loadFavorites();
          renderFavoritesList();
        }
      }

      // Initial calls (via loader)
      loadLocationsFromAPI();
      if (localStorage.getItem("jtm_token")) {
        favoritesMenuBtn?.classList.remove("hidden");
      } else {
        favoritesMenuBtn?.classList.add("hidden");
      }
      updateAdminPanelButton();
      window.addEventListener('jtm-auth-changed', async () => {
        const token = localStorage.getItem("jtm_token");
        if (token) {
          favoritesMenuBtn?.classList.remove("hidden");
          await loadFavorites();
        } else {
          favoritesMenuBtn?.classList.add("hidden");
          favoriteIds.clear();
        }
        renderFavoritesList();
        if (currentSidebarLocationId) {
          await loadReviews(currentSidebarLocationId);
        }
        updateAdminPanelButton();
      });
      window.addEventListener('resize', updateActiveButtonUI);

    });

document.addEventListener('DOMContentLoaded', function () {
      const hero = document.querySelector('.jtm-intro-hero');
      if (hero && ('IntersectionObserver' in window)) {
        const observer = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              hero.classList.add('is-visible');
            } else {
              hero.classList.remove('is-visible');
            }
          });
        }, { threshold: 0.2 });
        observer.observe(hero);
      }

      const btn = document.getElementById('btn-mulai-perjalanan');
      if (btn) {
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          // Scroll to the map section
          // The map container is usually inside .jtm-dashboard-inner -> #map
          // We can scroll to the #app top or specifically the map wrapper area
          const target = document.getElementById('layout'); 
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      }

      var infoBtn = document.getElementById('btn-info-lainnya');
      if (infoBtn) {
        infoBtn.addEventListener('click', function (e) {
          e.preventDefault();
          var target = document.getElementById('jtm-intro-hero-section');
          if (target && target.scrollIntoView) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      }
    });

(function () {
      const section = document.getElementById('destinasi-populer');
      if (!section) return;

      let active = false, ticking = false;
      const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

      function update() {
        ticking = false;
        const r = section.getBoundingClientRect();
        const vh = window.innerHeight || 1;

        /* progress 0..1 sepanjang fase masuk hingga melewati bagian */
        const progress = clamp((vh - r.top) / (vh + r.height * 0.5), 0, 1);

        const opacity = Math.min(0.9, progress * 1.15);    // intensitas
        const shift = Math.round((1 - progress) * 240); // pergeseran jalur vertikal (px)

        section.style.setProperty('--grad-opacity', String(opacity));
        section.style.setProperty('--grad-shift', String(shift));
      }

      const io = new IntersectionObserver((entries) => {
        active = entries[0]?.isIntersecting === true;
        if (!active) {
          section.style.setProperty('--grad-opacity', 0);
          section.style.setProperty('--grad-shift', 0);
        } else {
          update();
        }
      }, { threshold: 0, rootMargin: '0px 0px -20% 0px' });

      io.observe(section);

      function onScroll() {
        if (!active) return;
        if (!ticking) { requestAnimationFrame(update); ticking = true; }
      }

      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      onScroll();
    })();

let activePopupData = null;

    // === Inisialisasi Slider di Info Sidebar ===
    function initImageSlider(images, data) {
      const sliderTrack = document.getElementById('sliderTrack');
      const sliderContainer = document.getElementById('infoImageSlider');
      if (!sliderTrack || !sliderContainer) return;

      // Hapus listener resize lama (jika ada) supaya tidak menumpuk
      if (sliderTrack._onResize) {
        window.removeEventListener('resize', sliderTrack._onResize);
      }

      const sources = Array.isArray(images) && images.length ? images : ['img/default.jpg'];

      // Kosongkan isi dulu
      sliderTrack.innerHTML = '';

      // Render gambar
      sources.forEach((src) => {
        const img = document.createElement('img');
        img.src = src;
        img.className = 'w-full flex-shrink-0 h-80 object-cover cursor-pointer pointer-events-auto';
        img.style.flex = '0 0 100%'; // Pastikan setiap slide seluas kontainer
        img.onerror = function () { this.onerror = null; this.src = 'img/default.jpg'; };
        sliderTrack.appendChild(img);
      });

      const totalSlides = sources.length;
      let index = 0;
      const showFullscreen = () => {
        if (typeof openFullscreenSlider === 'function') {
          openFullscreenSlider({ data, images: sources });
        }
      };

      const update = () => {
        sliderTrack.style.transform = `translateX(-${index * 100}%)`;
      };

      sliderTrack._onResize = () => update();
      window.addEventListener('resize', sliderTrack._onResize);

      // Replace tombol lama agar tidak double event
      const prevOld = document.getElementById('prevBtn');
      const nextOld = document.getElementById('nextBtn');
      if (prevOld) prevOld.replaceWith(prevOld.cloneNode(true));
      if (nextOld) nextOld.replaceWith(nextOld.cloneNode(true));

      const prev = document.getElementById('prevBtn');
      const next = document.getElementById('nextBtn');

      const goToPrev = () => {
        if (totalSlides <= 1) return;
        index = (index - 1 + totalSlides) % totalSlides;
        update();
      };

      const goToNext = () => {
        if (totalSlides <= 1) return;
        index = (index + 1) % totalSlides;
        update();
      };

      if (prev) {
        // Sembunyikan tombol jika slide <= 1
        prev.style.display = totalSlides > 1 ? 'block' : 'none';
        prev.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          goToPrev();
        });
      }
      
      if (next) {
        // Sembunyikan tombol jika slide <= 1
        next.style.display = totalSlides > 1 ? 'block' : 'none';
        next.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          goToNext();
        });
      }

      // Pasang tombol fullscreen (sekali saja)
      let fullscreenBtn = sliderContainer.querySelector('[data-fullscreen-btn]');
      if (!fullscreenBtn) {
        fullscreenBtn = document.createElement('button');
        fullscreenBtn.type = 'button';
        fullscreenBtn.dataset.fullscreenBtn = 'true';
        fullscreenBtn.className = 'absolute top-2 right-2 z-[45] bg-black/40 text-white text-xs font-semibold px-3 py-1 rounded-full hover:bg-black/60 transition';
        fullscreenBtn.textContent = 'Perbesar';
        sliderContainer.appendChild(fullscreenBtn);
      }
      fullscreenBtn.onclick = (event) => {
        event.stopPropagation();
        showFullscreen();
      };

      // Area slider bisa di-klik untuk navigasi
      if (sliderContainer._sliderClickHandler) {
        sliderContainer.removeEventListener('click', sliderContainer._sliderClickHandler);
      }
      if (sliderContainer._sliderDblClickHandler) {
        sliderContainer.removeEventListener('dblclick', sliderContainer._sliderDblClickHandler);
      }
      if (sliderContainer._sliderTouchStart) {
        sliderContainer.removeEventListener('touchstart', sliderContainer._sliderTouchStart);
      }
      if (sliderContainer._sliderTouchEnd) {
        sliderContainer.removeEventListener('touchend', sliderContainer._sliderTouchEnd);
      }

      let clickTimeout = null;
      const clickDelay = 200;

      const handleClick = (event) => {
        if (totalSlides <= 1) return;
        if (event.target.closest('#prevBtn') || event.target.closest('#nextBtn')) return;
        if (event.target.closest('[data-fullscreen-btn]')) return;

        const rect = sliderContainer.getBoundingClientRect();
        const clickX = event.clientX - rect.left;

        if (clickTimeout) clearTimeout(clickTimeout);
        clickTimeout = setTimeout(() => {
          if (clickX < rect.width / 2) {
            goToPrev();
          } else {
            goToNext();
          }
          clickTimeout = null;
        }, clickDelay);
      };

      const handleDoubleClick = (event) => {
        if (event.target.closest('#prevBtn') || event.target.closest('#nextBtn')) return;
        if (event.target.closest('[data-fullscreen-btn]')) return;
        if (clickTimeout) {
          clearTimeout(clickTimeout);
          clickTimeout = null;
        }
        showFullscreen();
      };

      let touchStartX = null;
      const swipeThreshold = 30;

      const handleTouchStart = (event) => {
        if (totalSlides <= 1) return;
        if (event.touches.length !== 1) return;
        touchStartX = event.touches[0].clientX;
      };

      const handleTouchEnd = (event) => {
        if (totalSlides <= 1) return;
        if (touchStartX === null) return;
        const endX = event.changedTouches[0]?.clientX ?? touchStartX;
        const deltaX = endX - touchStartX;
        touchStartX = null;
        if (Math.abs(deltaX) < swipeThreshold) return;
        if (deltaX > 0) {
          goToPrev();
        } else {
          goToNext();
        }
      };

      sliderContainer._sliderClickHandler = handleClick;
      sliderContainer._sliderDblClickHandler = handleDoubleClick;
      sliderContainer._sliderTouchStart = handleTouchStart;
      sliderContainer._sliderTouchEnd = handleTouchEnd;

      sliderContainer.addEventListener('click', handleClick);
      sliderContainer.addEventListener('dblclick', handleDoubleClick);
      sliderContainer.addEventListener('touchstart', handleTouchStart, { passive: true });
      sliderContainer.addEventListener('touchend', handleTouchEnd);

      // Posisi awal
      requestAnimationFrame(update);
    }



    // === Fullscreen Slider ===
    function openFullscreenSlider(input) {
      let data = null;
      let images = [];

      if (Array.isArray(input)) {
        images = input;
      } else if (input && typeof input === 'object') {
        if (Array.isArray(input.images)) images = input.images;
        if (input.data) data = input.data;
        if (!data && (typeof input.id === 'number' || typeof input.id === 'string')) {
          data = DATA.find(d => String(d.id) === String(input.id)) || null;
        }
      } else if (typeof input === 'number' || typeof input === 'string') {
        data = DATA.find(d => String(d.id) === String(input)) || null;
      }

      if (!images.length && data && Array.isArray(data.images)) {
        images = data.images;
      }

      if (!images.length) {
        images = ['img/default.jpg'];
      }

      if (!images.length) return;

      if (data) {
        activePopupData = data; // simpan data popup aktif
      } else if (input && typeof input === 'object' && input.data) {
        activePopupData = input.data;
      }

      // Buat overlay fullscreen
      const overlay = document.createElement('div');
      overlay.id = 'fullscreenSlider';
      overlay.className = 'fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center';
      overlay.innerHTML = `
    <button id="closeFullscreen" class="absolute top-5 right-5 text-white text-3xl font-bold">&times;</button>
    <div data-fullscreen-frame class="relative w-[90%] md:w-[70%] h-[80%] overflow-hidden rounded-xl">
      <div id="fullSliderTrack" class="flex transition-transform duration-500 ease-in-out">
        ${images.map(src => `<img src="${src}" class="w-full h-full object-contain flex-shrink-0" style="flex:0 0 100%;">`).join('')}
      </div>
      <button id="fullPrev" class="absolute top-1/2 left-3 -translate-y-1/2 bg-white/20 text-white p-2 rounded-full hover:bg-white/40">&#10094;</button>
      <button id="fullNext" class="absolute top-1/2 right-3 -translate-y-1/2 bg-white/20 text-white p-2 rounded-full hover:bg-white/40">&#10095;</button>
    </div>
  `;
      const sidebar = document.getElementById('infoSidebar');
      const sidebarWasOpen = sidebar?.classList.contains('open');
      if (sidebar) {
        sidebar.classList.remove('open');
      }

      document.body.appendChild(overlay);

      const track = document.getElementById('fullSliderTrack');
      const frame = overlay.querySelector('[data-fullscreen-frame]');
      if (!track || !frame) return;

      const totalSlides = images.length;
      let index = 0;

      const update = () => {
        track.style.transform = `translateX(-${index * 100}%)`;
      };

      const onResize = () => update();
      window.addEventListener('resize', onResize);

      document.getElementById('fullPrev').onclick = () => { index = (index - 1 + totalSlides) % totalSlides; update(); };
      document.getElementById('fullNext').onclick = () => { index = (index + 1) % totalSlides; update(); };

      document.getElementById('closeFullscreen').onclick = () => {
        window.removeEventListener('resize', onResize);
        document.body.removeChild(overlay);
        if (sidebarWasOpen && sidebar) {
          setTimeout(() => sidebar.classList.add('open'), 10);
        }
      };

      update();
    }

document.addEventListener('DOMContentLoaded', function () {
      const headerPanel = document.getElementById('headerPanel');
      const mobileHeaderToggle = document.getElementById('mobileHeaderToggle');

      if (!headerPanel || !mobileHeaderToggle) return;

      const label = mobileHeaderToggle.querySelector('[data-label]');

      const updateState = () => {
        const isHidden = headerPanel.classList.contains('hidden');
        mobileHeaderToggle.setAttribute('aria-expanded', String(!isHidden));
        if (label) {
          label.textContent = isHidden ? 'Buka Menu' : 'Tutup Menu';
        }
      };

      mobileHeaderToggle.addEventListener('click', () => {
        headerPanel.classList.toggle('hidden');
        updateState();
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !headerPanel.classList.contains('hidden')) {
          headerPanel.classList.add('hidden');
          updateState();
        }
      });

      updateState();
    });

/* === MAIN APP INITIALIZATION === */

// === SIDEBAR TOGGLE LOGIC ===
    function handleToggleSidebar() {
      const sidebar = document.getElementById('sidebar');
      const icon = document.getElementById('sidebar-toggler-icon');
      const fullContent = document.getElementById('sidebar-content-full');
      const miniContent = document.getElementById('sidebar-content-mini');
      const titleArea = document.getElementById('sidebar-title-area');

      if (!sidebar) return;

      if (sidebar.classList.contains('expanded')) {
        // Collapse
        sidebar.classList.replace('expanded', 'collapsed');
        if (icon) icon.style.transform = 'rotate(180deg)';
        
        // Fade out text, fade in icons
        if (fullContent) {
          fullContent.style.opacity = '0';
          fullContent.style.pointerEvents = 'none';
        }
        if (titleArea) titleArea.style.opacity = '0';
        
        setTimeout(() => {
           if (miniContent) {
             miniContent.style.opacity = '1';
             miniContent.style.pointerEvents = 'auto';
           }
        }, 200);

      } else {
        // Expand
        sidebar.classList.replace('collapsed', 'expanded');
        if (icon) icon.style.transform = 'rotate(0deg)';
        
        if (miniContent) {
          miniContent.style.opacity = '0';
          miniContent.style.pointerEvents = 'none';
        }
        
        setTimeout(() => {
           if (fullContent) {
             fullContent.style.opacity = '1';
             fullContent.style.pointerEvents = 'auto';
           }
           if (titleArea) titleArea.style.opacity = '1';
        }, 150);
      }
      
      // Resize map
      setTimeout(() => { 
        if(window.jtmMap) window.jtmMap.invalidateSize(); 
      }, 500);
    }

    // Attach global listener for toggler
    document.addEventListener('click', (e) => {
      if (e.target.closest('#sidebar-toggler')) {
        handleToggleSidebar();
      }
    });

    // Intersection Observer for Scroll Sections
    document.addEventListener('DOMContentLoaded', function () {
      const sections = document.querySelectorAll('.jtm-scroll-section');
      if (!sections.length) return;

      if (!('IntersectionObserver' in window)) {
        sections.forEach(el => el.classList.add('jtm-section-visible'));
        return;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('jtm-section-visible');
            } else {
              entry.target.classList.remove('jtm-section-visible');
            }
          });
        },
        { threshold: 0.2 }
      );

      sections.forEach((el) => observer.observe(el));
    });
