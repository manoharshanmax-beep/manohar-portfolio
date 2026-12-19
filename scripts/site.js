// Site logic. All personal information and project entries live in content.js.
const find = selector => document.querySelector(selector);
const all = selector => document.querySelectorAll(selector);
const file = path => window.embeddedFiles?.[path] || path;
const number = n => String(n).padStart(2, "0");

function addText(parent, tag, value) {
  const element = document.createElement(tag);
  element.textContent = value;
  parent.append(element);
  return element;
}

// Profile, contact links and résumé
const jobTitle = [profile.role, profile.secondRole].filter(Boolean).join(" & ");
all("[data-name]").forEach(label => label.textContent = profile.name);
all("[data-file]").forEach(item => item.src = file(item.dataset.file));
all("[data-email]").forEach(link => link.href = "mailto:" + profile.email);
all(".social").forEach(link => link.href = profile.linkedin);
all("[data-resume]").forEach(link => link.href = file(profile.resume));

find('meta[name="description"]').content = profile.name + " — " + jobTitle + ". " + bio.summary;
find("[download]").download = profile.resume.split("/").pop();
find("#first-name").textContent = profile.name.split(" ")[0];
find("#role").textContent = profile.role;
find("#second-role").textContent = profile.secondRole ? "& " + profile.secondRole : "";
find(".identity br").hidden = !profile.secondRole;
find("#city").textContent = profile.city;
find(".job").textContent = jobTitle;
find("#summary").textContent = bio.summary;
find("#bio-heading").textContent = bio.heading;
find("#contact-intro").textContent = bio.contact;
find(".mail").textContent = profile.email;
find("#year").textContent = new Date().getFullYear();
find("#about-photo").src = file(profile.photo);
find("#about-photo").alt = profile.name;
bio.paragraphs.forEach(text => addText(find("#paragraphs"), "p", text));

const portrait = find("#portrait");
portrait.setAttribute("href", file(profile.photo));
if (!profile.useOriginalCutout) {
  portrait.removeAttribute("clip-path");
  portrait.setAttribute("y", 103);
  portrait.setAttribute("height", 364);
  portrait.setAttribute("preserveAspectRatio", "xMidYMax meet");
}

// The headline uses real letters. Scale the whole word to the available space.
const headline = find(".headline");
const letters = Array.from(profile.headline.trim().toUpperCase());
letters.forEach((letter, index) => {
  const span = addText(headline, "span", letter);
  span.style.animationDelay = (830 + 360 * index / Math.max(1, letters.length - 1)) + "ms";
});

function fitTitle() {
  const frame = headline.parentElement;
  if (!headline.offsetWidth) return;
  const horizontal = frame.clientWidth / headline.offsetWidth;
  const vertical = frame.clientHeight / headline.offsetHeight;
  headline.style.transform = "scale(" + horizontal + "," + vertical + ")";
}

fitTitle();
document.fonts.ready.then(fitTitle);
window.addEventListener("resize", fitTitle);
if (window.ResizeObserver) new ResizeObserver(fitTitle).observe(headline.parentElement);

// Text lists
function makeRows(id, entries) {
  const list = document.getElementById(id);
  entries.forEach((item, index) => {
    const row = document.createElement("article");
    const prefix = id === "skills" ? number(index + 1) + " / " : "";
    addText(row, "div", prefix + (item.label || "Certified")).className = "category";
    addText(row, "h3", item.title);
    if (item.description) addText(row, "p", item.description);
    list.append(row);
  });
}

makeRows("experience", experience);
makeRows("skills", skills);
makeRows("goals", goals);
makeRows("education", education);
makeRows("certifications", certifications);
makeRows("other-projects", otherProjects);

// Project cards and details
const detail = find(".detail");
let currentProject = 0;

function showProject(index) {
  currentProject = (index + projects.length) % projects.length;
  const project = projects[currentProject];
  detail.querySelector("img").src = file(project.image);
  detail.querySelector("img").alt = project.title + " website preview";
  detail.querySelector(".detail-count").textContent =
    "Project " + number(currentProject + 1) + " / " + number(projects.length);
  detail.querySelector("h2").textContent = project.title;
  detail.querySelector(".category").textContent = project.category;
  detail.querySelector("p").textContent = project.description;
  detail.querySelector("a").href = project.url;
  detail.querySelector(".next").hidden = projects.length < 2;
  if (!detail.open) detail.showModal();
  detail.scrollTop = 0;
}

function addCard(gallery, project, index) {
  const card = find("#project-card").content.firstElementChild.cloneNode(true);
  card.querySelector(".project").href = project.url;
  card.querySelector(".screen").classList.add("s" + index % 4);
  card.querySelector("img").src = file(project.image);
  card.querySelector("img").alt = project.title + " homepage";
  card.querySelector("h3").textContent = project.title;
  card.querySelector(".project span").textContent = project.category;
  const button = card.querySelector(".details");
  button.setAttribute("aria-label", "Project details for " + project.title);
  button.onclick = () => showProject(index);
  if (gallery.closest(".projects")) addText(card, "p", project.description);
  gallery.append(card);
}

projects.forEach((project, index) => {
  all(".gallery").forEach(gallery => addCard(gallery, project, index));
});

find(".watch").hidden = !profile.showReel || projects.length === 0;
if (projects.length) find(".thumb img").src = file((projects[1] || projects[0]).image);
find(".next").onclick = () => showProject(currentProject + 1);
detail.onkeydown = event => {
  if (event.key === "ArrowRight") showProject(currentProject + 1);
  if (event.key === "ArrowLeft") showProject(currentProject - 1);
};

all("dialog").forEach(dialog => {
  dialog.querySelector(".close").onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  };
});

// Navigation works offline. Each view has a link you can bookmark.
const menu = find("#menu");
const nav = find("#nav");
function openMenu(isOpen) {
  menu.setAttribute("aria-expanded", String(isOpen));
  menu.textContent = isOpen ? "Close" : "Menu";
  nav.classList.toggle("open", isOpen);
}

menu.onclick = () => openMenu(!nav.classList.contains("open"));
document.addEventListener("click", event => {
  if (event.target !== menu) openMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    openMenu(false);
    menu.focus();
  }
});

all(".sub").forEach(row => {
  addText(row, "a", "Experience").href = "#/about";
  addText(row, "a", "Skills").href = "#/skills";
  addText(row, "a", "Goals").href = "#/goals";
});

function showPage() {
  all("dialog[open]").forEach(dialog => dialog.close());
  const pages = Array.from(all("[data-page]"));
  const key = location.hash.slice(2);
  const page = pages.find(item => item.dataset.page === key) || pages[0];
  const name = page.dataset.page;
  pages.forEach(item => item.hidden = item !== page);
  document.body.className = name === "index" ? "home" : "interior";
  find(".invite").hidden = name === "contact";
  const tab = ["goals", "skills"].includes(name) ? "about" : name;
  all("nav a").forEach(link => {
    if (link.hash === "#/" + tab) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.title = profile.name + " — " + (name === "index" ? jobTitle : page.querySelector("h1").textContent);
  fitTitle();
  if (location.hash === "#work") find("#work").scrollIntoView();
  else window.scrollTo({top: 0, behavior: "instant"});
}

find('a[href="#top"]').onclick = event => {
  event.preventDefault();
  window.scrollTo(0, 0);
};
window.addEventListener("hashchange", showPage);
showPage();

find(".copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText(profile.email);
    find("#status").textContent = "Email copied";
  } catch {
    window.prompt("Copy my email address", profile.email);
  }
};
