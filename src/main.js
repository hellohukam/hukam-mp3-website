// Hukam MP3 Website — Interactive Preview, Copy Checksums & Download Toast

const menuBtn = document.getElementById("menu-btn");
const mainNav = document.getElementById("main-nav");

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", () => {
    const open = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  mainNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Interactive Hero App Preview Tabs
const tabBtns = document.querySelectorAll(".app-tab");
const dlView = document.getElementById("preview-download");
const setView = document.getElementById("preview-settings");

tabBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    tabBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.getAttribute("data-tab");
    if (dlView && setView) {
      dlView.classList.toggle("hidden", target !== "download");
      setView.classList.toggle("hidden", target !== "settings");
    }
  });
});

// Interactive Quality Selector
document.querySelectorAll("#preview-quality button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#preview-quality button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

// Live Progress Animation inside Preview
const liveBar = document.getElementById("preview-live-bar");
const liveTxt = document.getElementById("preview-live-txt");
if (liveBar && liveTxt) {
  let pct = 64;
  window.setInterval(() => {
    pct = pct >= 99 ? 16 : pct + 3;
    liveBar.style.width = `${pct}%`;
    const speed = (3.6 + (pct % 10) * 0.12).toFixed(1);
    liveTxt.textContent =
      pct >= 96 ? "Converting to MP3..." : `Downloading · ${pct}% · ${speed} MB/s`;
  }, 950);
}

// Toast Helper
const toast = document.getElementById("toast");
let toastTimer;
function showToast(text) {
  if (!toast) return;
  toast.textContent = text;
  toast.classList.remove("hidden");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.add("hidden"), 3800);
}

// Direct Download Feedback
document.querySelectorAll(".dl-trigger").forEach((el) => {
  el.addEventListener("click", () => {
    const label = el.getAttribute("data-label") || "v2.0.0";
    showToast(`Starting download: Hukam MP3 — ${label}`);
  });
});

// Copy SHA-256 Checksum
document.querySelectorAll(".hash-copy").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const hash = btn.getAttribute("data-hash");
    if (!hash) return;
    try {
      await navigator.clipboard.writeText(hash);
      showToast("Copied SHA-256 checksum to clipboard");
    } catch {
      showToast(hash);
    }
  });
});

// Supabase Email OTP Account (shared with Windows Desktop App)
const SUPABASE_FN_BASE = "https://qpmmuyvmpvicqmfimpnj.supabase.co/functions/v1";
const authModal = document.getElementById("auth-modal");
const openAuthBtn = document.getElementById("btn-open-auth");
const headerAuthBtn = document.getElementById("btn-header-auth");
const closeAuthBtn = document.getElementById("auth-close");
const stepEmail = document.getElementById("auth-step-email");
const stepCode = document.getElementById("auth-step-code");
const stepProfile = document.getElementById("auth-step-profile");
const emailInput = document.getElementById("auth-email");
const codeInput = document.getElementById("auth-code");
const sendBtn = document.getElementById("auth-send-btn");
const verifyBtn = document.getElementById("auth-verify-btn");
const backBtn = document.getElementById("auth-back-btn");
const logoutBtn = document.getElementById("auth-logout-btn");
const authMsg = document.getElementById("auth-msg");
const sentToEl = document.getElementById("auth-sent-to");

function openAuthModal() {
  if (!authModal) return;
  if (authMsg) authMsg.textContent = "";
  syncAuthModal();
  authModal.style.display = "flex";
}

function syncAuthModal() {
  const saved = localStorage.getItem("hukam_mp3_session");
  if (saved) {
    try {
      const s = JSON.parse(saved);
      if (s?.user?.email) {
        stepEmail.style.display = "none";
        stepCode.style.display = "none";
        stepProfile.style.display = "block";
        document.getElementById("auth-user-email").textContent = s.user.email;
        document.getElementById("auth-user-plan").textContent = (s.profile?.plan || "free").toUpperCase();
        document.getElementById("auth-user-count").textContent = String(s.profile?.downloads_count ?? 0);
        if (openAuthBtn) openAuthBtn.textContent = `Account (${s.user.email})`;
        if (headerAuthBtn) headerAuthBtn.textContent = s.user.email.split("@")[0];
        return;
      }
    } catch {}
  }
  stepEmail.style.display = "block";
  stepCode.style.display = "none";
  stepProfile.style.display = "none";
  if (openAuthBtn) openAuthBtn.textContent = "Sign In / Create Account";
  if (headerAuthBtn) headerAuthBtn.textContent = "Sign In";
}

if (openAuthBtn) openAuthBtn.addEventListener("click", openAuthModal);
if (headerAuthBtn) headerAuthBtn.addEventListener("click", openAuthModal);
if (closeAuthBtn && authModal) {
  closeAuthBtn.addEventListener("click", () => { authModal.style.display = "none"; });
  authModal.addEventListener("click", (e) => {
    if (e.target === authModal) authModal.style.display = "none";
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && authModal.style.display === "flex") authModal.style.display = "none";
  });
}
if (backBtn) {
  backBtn.addEventListener("click", () => {
    stepCode.style.display = "none";
    stepEmail.style.display = "block";
    authMsg.textContent = "";
  });
}
if (sendBtn) {
  sendBtn.addEventListener("click", async () => {
    const email = (emailInput?.value || "").trim();
    authMsg.textContent = "";
    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";
    try {
      const res = await fetch(`${SUPABASE_FN_BASE}/send-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to send code");
      sentToEl.textContent = `Code sent to ${email}`;
      stepEmail.style.display = "none";
      stepCode.style.display = "block";
    } catch (err) {
      authMsg.textContent = err.message || "Could not send code.";
    } finally {
      sendBtn.disabled = false;
      sendBtn.textContent = "Send 6-Digit Code";
    }
  });
}
if (verifyBtn) {
  verifyBtn.addEventListener("click", async () => {
    const email = (emailInput?.value || "").trim();
    const code = (codeInput?.value || "").trim();
    authMsg.textContent = "";
    verifyBtn.disabled = true;
    verifyBtn.textContent = "Verifying...";
    try {
      const res = await fetch(`${SUPABASE_FN_BASE}/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Invalid code");
      localStorage.setItem("hukam_mp3_session", JSON.stringify(data));
      syncAuthModal();
    } catch (err) {
      authMsg.textContent = err.message || "Verification failed.";
    } finally {
      verifyBtn.disabled = false;
      verifyBtn.textContent = "Verify & Sign In";
    }
  });
}
if (logoutBtn) {
  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("hukam_mp3_session");
    syncAuthModal();
  });
}
syncAuthModal();
