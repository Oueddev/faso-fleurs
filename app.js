const PHONE = ""; // numéro WhatsApp de la boutique, ex. "22670000000"

const ITEMS = [
  {f:"b1.jpg", t:"Coffret de roses", c:"bouquet"},
  {f:"b2.jpg", t:"Composition de saison", c:"bouquet"},
  {f:"b3.jpg", t:"Bouquet champêtre", c:"bouquet"},
  {f:"b4.jpg", t:"Composition colorée", c:"bouquet"},
  {f:"b5.jpg", t:"Bouquet à offrir", c:"bouquet"},
  {f:"b6.jpg", t:"Tulipes printanières", c:"bouquet"},
  {f:"b7.jpg", t:"Roses rouges", c:"bouquet"},
  {f:"b8.jpg", t:"Rose de jardin", c:"bouquet"},
  {f:"b9.jpg", t:"Lis et fleurs blanches", c:"mariage"},
  {f:"b10.jpg", t:"Calla pour la mariée", c:"mariage"},
  {f:"b11.jpg", t:"Tulipes pour une cérémonie", c:"mariage"},
  {f:"b12.jpg", t:"Fleurs de saison", c:"evenement"},
  {f:"b13.jpg", t:"Ambiance champêtre", c:"evenement"},
  {f:"b14.jpg", t:"Tournesols d'accueil", c:"evenement"}
];

const gallery = document.getElementById("gallery");
ITEMS.forEach((it, i) => {
  const fig = document.createElement("figure");
  fig.className = "tile";
  fig.dataset.cat = it.c;
  fig.dataset.index = i;
  fig.innerHTML = '<img src="img/' + it.f + '" alt="' + it.t + '" loading="lazy"><figcaption>' + it.t + '</figcaption>';
  gallery.appendChild(fig);
});

/* menu */
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
burger.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", open ? "true" : "false");
});
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("is-open")));

/* filtres */
const filters = document.getElementById("filters");
filters.addEventListener("click", e => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  filters.querySelectorAll(".chip").forEach(c => c.classList.remove("is-active"));
  btn.classList.add("is-active");
  const f = btn.dataset.f;
  document.querySelectorAll(".tile").forEach(t => {
    t.classList.toggle("is-hidden", f !== "all" && t.dataset.cat !== f);
  });
});

/* lightbox */
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
let current = 0;
const visible = () => Array.from(document.querySelectorAll(".tile:not(.is-hidden)"));

function openLb(tile) {
  const list = visible();
  current = list.indexOf(tile);
  show(list[current]);
  lb.hidden = false;
  document.body.style.overflow = "hidden";
}
function show(tile) {
  if (!tile) return;
  const img = tile.querySelector("img");
  lbImg.src = img.src;
  lbImg.alt = img.alt;
}
function step(n) {
  const list = visible();
  if (!list.length) return;
  current = (current + n + list.length) % list.length;
  show(list[current]);
}
gallery.addEventListener("click", e => {
  const tile = e.target.closest(".tile");
  if (tile) openLb(tile);
});
document.getElementById("lbClose").addEventListener("click", () => {
  lb.hidden = true;
  document.body.style.overflow = "";
});
document.getElementById("lbPrev").addEventListener("click", () => step(-1));
document.getElementById("lbNext").addEventListener("click", () => step(1));
lb.addEventListener("click", e => {
  if (e.target === lb) { lb.hidden = true; document.body.style.overflow = ""; }
});
document.addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") { lb.hidden = true; document.body.style.overflow = ""; }
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

/* formulaire */
const form = document.getElementById("orderForm");
const result = document.getElementById("formResult");
const preview = document.getElementById("formPreview");
const waLink = document.getElementById("waLink");

form.addEventListener("submit", e => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  const d = new FormData(form);
  const nom = (d.get("nom") || "").trim();
  const tel = (d.get("tel") || "").trim();
  const occasion = d.get("occasion") || "";
  const date = d.get("date") || "";
  const message = (d.get("message") || "").trim();

  let txt = "Bonjour Faso Fleurs,\n\n";
  txt += "Je m'appelle " + nom + ".\n";
  txt += "Je souhaite commander pour : " + occasion + ".\n";
  if (date) {
    const [y, m, dd] = date.split("-");
    txt += "Date souhaitée : " + dd + "/" + m + "/" + y + ".\n";
  }
  if (message) txt += "Détails : " + message + "\n";
  txt += "Mon numéro : " + tel + ".\n\nMerci !";

  preview.textContent = txt;
  result.hidden = false;
  result.scrollIntoView({behavior: "smooth", block: "center"});

  if (PHONE) {
    waLink.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(txt);
    waLink.hidden = false;
  } else {
    waLink.hidden = true;
  }
});

document.getElementById("copyBtn").addEventListener("click", async () => {
  const btn = document.getElementById("copyBtn");
  try {
    await navigator.clipboard.writeText(preview.textContent);
    btn.textContent = "Message copié";
    setTimeout(() => { btn.textContent = "Copier le message"; }, 2200);
  } catch (err) {
    const range = document.createRange();
    range.selectNodeContents(preview);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }
});
