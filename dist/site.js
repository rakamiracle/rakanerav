const about = document.querySelector("#tentang");
const closeLink = about.querySelector("[data-close]");
const backgroundContent = document.querySelectorAll(".skip, .topbar, main");
const navigation = document.querySelector("nav");
const projects = document.querySelector("#proyek");
let previousFocus;

function openAbout(opener) {
  previousFocus = opener;
  for (const element of backgroundContent) element.inert = true;
  about.classList.add("open");
  about.setAttribute("role", "dialog");
  about.setAttribute("aria-modal", "true");
  closeLink.focus({ preventScroll: true });
}

function closeAbout() {
  about.classList.remove("open");
  about.removeAttribute("role");
  about.removeAttribute("aria-modal");
  for (const element of backgroundContent) element.inert = false;
  if (location.hash === "#tentang") {
    history.replaceState(null, "", location.pathname + location.search);
  }
  (previousFocus || navigation.querySelector("[data-about]")).focus({ preventScroll: true });
}

for (const link of document.querySelectorAll("[data-about]")) {
  link.addEventListener("click", event => {
    event.preventDefault();
    openAbout(link);
  });
}
closeLink.addEventListener("click", event => {
  event.preventDefault();
  closeAbout();
});
about.addEventListener("click", event => {
  if (event.target === about) closeAbout();
});
about.addEventListener("keydown", event => {
  if (event.key === "Tab") {
    event.preventDefault();
    closeLink.focus();
  }
  if (event.key === "Escape") closeAbout();
});

function updateNavigation() {
  const atBottom = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const inProjects = projects.getBoundingClientRect().top <= 80 || atBottom;
  const current = inProjects ? "#proyek" : "#beranda";
  for (const link of navigation.querySelectorAll("a")) {
    if (link.hash === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
window.addEventListener("scroll", updateNavigation, { passive: true });
window.addEventListener("resize", updateNavigation);
window.addEventListener("hashchange", () => {
  if (location.hash === "#tentang") openAbout();
  else if (about.classList.contains("open")) closeAbout();
  updateNavigation();
});
if (location.hash === "#tentang") openAbout();
updateNavigation();
