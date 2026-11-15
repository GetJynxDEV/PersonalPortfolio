// Portfolio interactions: dark mode, active nav button, scroll reveal.

(function () {
  const root = document.documentElement;

  // ---------- Dark mode ----------
  const toggle = document.querySelector(".theme-toggle");
  function setTheme(theme) {
    root.dataset.theme = theme;
    toggle.setAttribute("aria-pressed", theme === "dark");
    try { localStorage.setItem("theme", theme); } catch (e) {}
  }
  toggle.setAttribute("aria-pressed", root.dataset.theme === "dark");
  toggle.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

  // ---------- Active nav button (uses the SELECTED images) ----------
  const navLinks = [...document.querySelectorAll(".nav-btn")];
  const sections = ["home", "about", "projects", "contact"].map((id) => document.getElementById(id)).filter(Boolean);

  function setActive(id) {
    // Contact has no nav button, so keep Projects selected there
    if (id === "contact") id = "projects";
    navLinks.forEach((a) => {
      const on = a.dataset.section === id;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
    });
  }

  function updateActive() {
    const line = window.innerHeight * 0.35;
    let current = sections[0].id;
    for (const s of sections) if (s.getBoundingClientRect().top <= line) current = s.id;
    // At the very bottom of the page, the last section wins
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = sections[sections.length - 1].id;
    setActive(current);
  }
  window.addEventListener("scroll", updateActive, { passive: true });
  window.addEventListener("resize", updateActive);
  updateActive();

  // ---------- Scroll reveal ----------
  const items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => io.observe(el));
  } else {
    items.forEach((el) => el.classList.add("visible"));
  }

  // ---------- Footer year ----------
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
})();

// ---------- Steam games row: arrow buttons + drag to scroll ----------
(function () {
  const track = document.querySelector(".steam-track");
  if (!track) return;
  document.querySelectorAll(".steam-arrow").forEach((btn) => {
    btn.addEventListener("click", () => track.scrollBy({ left: Number(btn.dataset.dir) * track.clientWidth * 0.8, behavior: "smooth" }));
  });
  let down = false, startX = 0, startLeft = 0;
  track.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; startX = e.clientX; startLeft = track.scrollLeft; track.classList.add("dragging"); });
  window.addEventListener("pointermove", (e) => { if (down) track.scrollLeft = startLeft - (e.clientX - startX); });
  window.addEventListener("pointerup", () => { if (down) { down = false; track.classList.remove("dragging"); } });
})();
