const API_BASE = "http://localhost:4000/api";
const TOKEN_KEY = "jtm_token";
const USER_KEY = "jtm_user";

function getStoredUser() {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY) || "null");
  } catch (_) {
    return null;
  }
}

function setAuthStatus(message, type = "error") {
  const el = document.getElementById("authStatus");
  if (!el) return;
  el.textContent = message || "";
  el.classList.remove("text-red-500", "text-green-600");
  if (message) {
    el.classList.add(type === "success" ? "text-green-600" : "text-red-500");
  }
}

async function requestJSON(path, options = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) headers.Authorization = `Bearer ${token}`;

  const fetchOptions = {
    method: "GET",
    ...options,
    headers,
  };

  if (fetchOptions.body && typeof fetchOptions.body !== "string") {
    fetchOptions.body = JSON.stringify(fetchOptions.body);
  }

  try {
    const res = await fetch(`${API_BASE}${path}`, fetchOptions);
    const data = await res.json().catch(() => null);
    if (!res.ok) {
      const msg = data?.message || data?.error || res.statusText || "Permintaan gagal";
      setAuthStatus(msg, "error");
      throw new Error(msg);
    }
    return data;
  } catch (err) {
    if (!options.silent) {
      setAuthStatus(err.message || "Permintaan gagal", "error");
    }
    throw err;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const authControls = document.getElementById("authControls");
  const authModal = document.getElementById("authModal");
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");
  const overlay = authModal?.querySelector("[data-auth-overlay]");
  const closeBtn = document.getElementById("closeAuthModal");
  const tabButtons = Array.from(document.querySelectorAll(".auth-tab-btn"));
  let activeTab = "login";

  setTab("login");

  function getAuthToken() {
    return localStorage.getItem(TOKEN_KEY);
  }

  function setTab(tab) {
    activeTab = tab;
    tabButtons.forEach((btn) => {
      const isActive = btn.dataset.authTab === tab;
      btn.classList.toggle("bg-stone-100", isActive);
      btn.classList.toggle("dark:bg-stone-800", isActive);
      btn.classList.toggle("text-stone-800", isActive);
      btn.classList.toggle("dark:text-stone-100", isActive);
    });
    if (loginForm) loginForm.classList.toggle("hidden", tab !== "login");
    if (registerForm) registerForm.classList.toggle("hidden", tab !== "register");
    setAuthStatus("");
  }

  function openAuthModal(tab = "login") {
    if (!authModal) return;
    setTab(tab);
    authModal.classList.remove("hidden");
    authModal.classList.add("flex");
  }

  function closeAuthModal() {
    if (!authModal) return;
    authModal.classList.add("hidden");
    authModal.classList.remove("flex");
    setAuthStatus("");
  }

  function logout(silent = false) {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    if (!silent) setAuthStatus("");
    renderAuthControls();
    emitAuthChanged(null);
  }

  function emitAuthChanged(user) {
    window.dispatchEvent(new CustomEvent("jtm-auth-changed", { detail: { user } }));
  }

  async function login(email, password) {
    const data = await requestJSON("/auth/login", {
      method: "POST",
      body: { email, password },
    });
    if (data?.token) {
      localStorage.setItem(TOKEN_KEY, data.token);
    }
    if (data?.user) {
      localStorage.setItem(USER_KEY, JSON.stringify(data.user));
    }
    renderAuthControls();
    emitAuthChanged(data?.user || null);
    closeAuthModal();
  }

  async function register(payload) {
    await requestJSON("/auth/register", {
      method: "POST",
      body: payload,
    });
    setAuthStatus("Registrasi berhasil. Silakan login.", "success");
    setTab("login");
  }

  async function hydrateUserFromToken() {
    const token = getAuthToken();
    if (!token) {
      logout(true);
      return;
    }
    try {
      const profile = await requestJSON("/auth/me", { silent: true });
      if (profile) {
        localStorage.setItem(USER_KEY, JSON.stringify(profile));
        renderAuthControls();
        emitAuthChanged(profile);
      }
    } catch (_) {
      logout(true);
    }
  }

  function renderAuthControls() {
    if (!authControls) return;
    const user = getStoredUser();
    if (!user) {
      authControls.innerHTML = `
        <button type="button" data-open-auth="login" class="px-3 py-2 rounded-lg bg-white/70 dark:bg-stone-800 text-sm font-semibold ring-1 ring-stone-200 dark:ring-stone-700 hover:bg-white">
          Login
        </button>
        <button type="button" data-open-auth="register" class="px-3 py-2 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700">
          Register
        </button>
      `;
    } else {
      authControls.innerHTML = `
        <span class="text-sm font-semibold">Hi, ${user.name || "User"}</span>
        ${user.role === "admin" ? `<a href="admin.html" class="text-xs underline text-blue-600 dark:text-blue-400">Admin Panel</a>` : ""}
        <button type="button" data-logout class="px-3 py-2 rounded-lg bg-stone-200 dark:bg-stone-800 text-sm font-semibold hover:bg-stone-300 dark:hover:bg-stone-700">
          Logout
        </button>
      `;
    }

    authControls.querySelectorAll("[data-open-auth]").forEach((btn) => {
      btn.addEventListener("click", () => openAuthModal(btn.dataset.openAuth));
    });
    const logoutBtn = authControls.querySelector("[data-logout]");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => logout());
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => setTab(btn.dataset.authTab));
  });

  if (overlay) {
    overlay.addEventListener("click", closeAuthModal);
  }
  if (closeBtn) {
    closeBtn.addEventListener("click", closeAuthModal);
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAuthModal();
  });

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(loginForm);
      const email = formData.get("email")?.toString().trim();
      const password = formData.get("password")?.toString();
      if (!email || !password) {
        setAuthStatus("Isi email dan password.");
        return;
      }
      try {
        await login(email, password);
      } catch (_) {
        // status already shown
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const formData = new FormData(registerForm);
      const name = formData.get("name")?.toString().trim();
      const email = formData.get("email")?.toString().trim();
      const password = formData.get("password")?.toString();
      if (!name || !email || !password) {
        setAuthStatus("Isi semua field.", "error");
        return;
      }
      try {
        await register({ name, email, password });
      } catch (_) {
        // status already shown
      }
    });
  }

  renderAuthControls();
  hydrateUserFromToken();

  window.getAuthToken = () => localStorage.getItem(TOKEN_KEY);
  window.getCurrentUser = () => getStoredUser();
  window.openAuthModal = openAuthModal;
  window.logout = logout;
});
