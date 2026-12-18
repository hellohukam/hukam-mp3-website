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
