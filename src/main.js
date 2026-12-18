// Interactive preview, mobile menu, and direct download feedback

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// Interactive Hero App Preview Tabs
const winTabs = document.querySelectorAll(".win-tab");
const mockDownload = document.getElementById("mock-download");
const mockSettings = document.getElementById("mock-settings");

winTabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    winTabs.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.getAttribute("data-mock");
    if (mockDownload && mockSettings) {
      mockDownload.classList.toggle("hidden", target !== "download");
      mockSettings.classList.toggle("hidden", target !== "settings");
    }
  });
});

// Interactive Quality Selector inside Mockup
document.querySelectorAll("#mock-quality button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#mock-quality button").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
  });
});

// Gentle live progress animation in Hero Mockup
const liveBar = document.getElementById("mock-live-bar");
const liveText = document.getElementById("mock-live-text");
if (liveBar && liveText) {
  let pct = 64;
  window.setInterval(() => {
    pct = pct >= 99 ? 18 : pct + 3;
    liveBar.style.width = `${pct}%`;
    const speed = (3.4 + (pct % 12) * 0.14).toFixed(1);
    liveText.textContent =
      pct >= 96 ? "Converting to MP3..." : `Downloading · ${pct}% · ${speed} MiB/s`;
  }, 950);
}

// Download toast notification
const toast = document.getElementById("dl-toast");
let toastTimer;
document.querySelectorAll(".dl-trigger").forEach((el) => {
  el.addEventListener("click", () => {
    const label = el.getAttribute("data-label") || "Hukam MP3";
    if (!toast) return;
    toast.textContent = `Starting download: Hukam MP3 — ${label}`;
    toast.classList.remove("hidden");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.add("hidden"), 4000);
  });
});
