const $ = (id) => document.getElementById(id);

// Menu ponsel. Tombolnya baru tampil bila skrip berjalan; tanpa skrip, tautannya selalu terlihat.
const toggle = $("nav-toggle");
const links = $("nav-links");
const setMenu = (open) => {
  toggle.setAttribute("aria-expanded", String(open));
  links.classList.toggle("open", open);
};
document.documentElement.classList.add("js");
toggle.hidden = false;
toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
links.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && links.classList.contains("open")) {
    setMenu(false);
    toggle.focus();
  }
});

// Saringan tempat
const filters = $("filters");
const places = [...$("places").children];
filters.hidden = false;
filters.addEventListener("click", (e) => {
  const button = e.target.closest("button");
  if (!button) return;
  for (const b of filters.children) b.setAttribute("aria-pressed", String(b === button));
  const kind = button.dataset.filter;
  for (const li of places) li.hidden = kind !== "semua" && li.dataset.kind !== kind;
  $("places").classList.toggle("filtered", kind !== "semua");
  $("filter-status").textContent = `${places.filter((li) => !li.hidden).length} tempat ditampilkan`;
});

// Penampil foto. Tanpa skrip, tautannya membuka berkas foto.
const viewer = $("viewer");
const photos = [...$("photos").querySelectorAll("a")];
let index = 0;
const show = (n) => {
  index = (n + photos.length) % photos.length;
  const alt = photos[index].firstElementChild.alt;
  $("viewer-img").src = photos[index].href;
  $("viewer-img").alt = alt;
  $("viewer-text").textContent = `${alt} (${index + 1} dari ${photos.length})`;
};
photos.forEach((a, n) =>
  a.addEventListener("click", (e) => {
    if (e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    show(n);
    viewer.showModal();
  }),
);
$("viewer-prev").addEventListener("click", () => show(index - 1));
$("viewer-next").addEventListener("click", () => show(index + 1));
$("viewer-close").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", (e) => e.target === viewer && viewer.close());
viewer.addEventListener("close", () => photos[index].focus());
viewer.addEventListener("keydown", (e) => {
  if (e.key === "ArrowLeft") show(index - 1);
  if (e.key === "ArrowRight") show(index + 1);
});

// Daftar bawaan. localStorage bisa diblokir atau berisi data rusak, jadi keduanya dianggap kosong.
const KEY = "dolangan-bawaan";
const boxes = [...$("pack").querySelectorAll("input")];
const read = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};
const update = (save = true) => {
  const done = boxes.filter((b) => b.checked).map((b) => b.value);
  $("pack-status").textContent =
    done.length === boxes.length ? "Semua sudah masuk tas. Selamat dolan!" : `${done.length} dari ${boxes.length} siap`;
  $("pack-reset").hidden = done.length === 0;
  if (!save) return;
  try {
    localStorage.setItem(KEY, JSON.stringify(done));
  } catch {
    // tetap bisa dicentang, hanya tidak tersimpan
  }
};
const saved = read();
for (const b of boxes) b.checked = saved.includes(b.value);
$("pack").addEventListener("change", () => update());
$("pack-reset").addEventListener("click", () => {
  for (const b of boxes) b.checked = false;
  update();
  boxes[0].focus();
});
update(false);
