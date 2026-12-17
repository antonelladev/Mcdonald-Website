// Brasa — carrusel de platos. Ilustraciones SVG propias, sin dependencias.

const DISHES = [
  {
    name: "La Brasa doble",
    tag: "Hamburguesa de la casa",
    desc: "Dos medallones a la parrilla, queso fundido, llajua suave, cebolla caramelizada y pan de papa tostado.",
    price: "Bs 48",
    bg: "#1f3a2e",
    accent: "#f08a4b",
    svg: `
      <ellipse cx="100" cy="168" rx="70" ry="10" fill="#000" opacity=".12"/>
      <path d="M32 142h136a10 10 0 0 1-10 18H42a10 10 0 0 1-10-18z" fill="#d9944a"/>
      <rect x="30" y="126" width="140" height="18" rx="9" fill="#5b2f1d"/>
      <path d="M28 120l14 10 12-9 12 10 12-9 12 10 12-9 12 10 12-9 12 10 12-9 14 9v-4H28z" fill="#f6c443"/>
      <rect x="30" y="102" width="140" height="18" rx="9" fill="#6a3622"/>
      <path d="M30 98c20 8 40-6 60 2s40-6 60 2c8 3 14 2 20-2v6H30z" fill="#7fb24a"/>
      <ellipse cx="72" cy="94" rx="20" ry="6" fill="#d8573c"/>
      <ellipse cx="128" cy="94" rx="20" ry="6" fill="#d8573c"/>
      <path d="M30 92c0-40 30-56 70-56s70 16 70 56z" fill="#e3a052"/>
      <path d="M44 74c6-18 26-28 56-28" stroke="#f3c985" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>
      <g fill="#fbe7c2"><ellipse cx="80" cy="56" rx="3" ry="1.6"/><ellipse cx="104" cy="50" rx="3" ry="1.6"/><ellipse cx="124" cy="60" rx="3" ry="1.6"/><ellipse cx="94" cy="66" rx="3" ry="1.6"/><ellipse cx="140" cy="72" rx="3" ry="1.6"/><ellipse cx="64" cy="70" rx="3" ry="1.6"/></g>`,
  },
  {
    name: "Salteña jugosa",
    tag: "Clásico de media mañana",
    desc: "Masa dorada y dulce, relleno de carne, papa, arveja y huevo en su caldo. Se come de pie, como debe ser.",
    price: "Bs 12",
    bg: "#7a2e1f",
    accent: "#f6c443",
    svg: `
      <ellipse cx="100" cy="164" rx="66" ry="10" fill="#000" opacity=".12"/>
      <path d="M30 128c0-46 32-78 70-78s70 32 70 78c0 20-30 32-70 32s-70-12-70-32z" fill="#d9712f"/>
      <path d="M40 122c4-36 28-62 60-62s56 26 60 62" fill="none" stroke="#f0a557" stroke-width="8" opacity=".6" stroke-linecap="round"/>
      <path d="M100 46c-6 6 6 10 0 16s6 10 0 16 6 10 0 16 6 10 0 16 6 10 0 16" fill="none" stroke="#a9481c" stroke-width="7" stroke-linecap="round" transform="rotate(-90 100 100) translate(0 -4)"/>
      <path d="M38 96q62-26 124 0" fill="none" stroke="#a9481c" stroke-width="9" stroke-linecap="round" stroke-dasharray="2 12"/>
      <g fill="#7a2e1f" opacity=".35"><circle cx="70" cy="132" r="2.5"/><circle cx="120" cy="140" r="2"/><circle cx="140" cy="120" r="2.5"/><circle cx="88" cy="148" r="2"/></g>`,
  },
  {
    name: "Papas rústicas",
    tag: "Para compartir (o no)",
    desc: "Papa nativa en gajos con cáscara, sal de Uyuni y romero. Crocantes por fuera, suaves por dentro.",
    price: "Bs 18",
    bg: "#2d3b6b",
    accent: "#f6c443",
    svg: `
      <ellipse cx="100" cy="170" rx="60" ry="9" fill="#000" opacity=".12"/>
      <g stroke="#b8742c" stroke-width="2">
        <path d="M62 112l-8-62a7 7 0 0 1 14-2l8 64z" fill="#f2c25c"/>
        <path d="M82 110l-2-74a7 7 0 0 1 14 0l2 74z" fill="#f6cf6c"/>
        <path d="M104 110l6-68a7 7 0 0 1 14 2l-6 68z" fill="#f2c25c"/>
        <path d="M124 114l14-58a7 7 0 0 1 13 4l-13 58z" fill="#efb84e"/>
        <path d="M70 112l-22-46a7 7 0 0 1 12-6l22 48z" fill="#efb84e"/>
      </g>
      <path d="M46 104h108l-14 64H60z" fill="#2f6b4f"/>
      <path d="M46 104h108l-3 12H49z" fill="#23543e"/>
      <path d="M84 132c6-10 26-10 32 0-4 12-28 12-32 0z" fill="#f4ead5"/>
      <path d="M92 132c4-4 12-4 16 0" stroke="#2f6b4f" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  },
  {
    name: "Limonada de menta",
    tag: "Bien helada",
    desc: "Limón exprimido al momento, menta fresca, un toque de miel y mucho hielo. Refresca hasta el alma.",
    price: "Bs 14",
    bg: "#1d5a5a",
    accent: "#c8e86b",
    svg: `
      <ellipse cx="100" cy="174" rx="44" ry="7" fill="#000" opacity=".12"/>
      <path d="M118 20l-12 60" stroke="#f08a4b" stroke-width="7" stroke-linecap="round"/>
      <path d="M58 52h84l-10 116a8 8 0 0 1-8 7H76a8 8 0 0 1-8-7z" fill="#e9f7d2" opacity=".55" stroke="#fff" stroke-width="2"/>
      <path d="M64 80h72l-7 88a6 6 0 0 1-6 5H77a6 6 0 0 1-6-5z" fill="#d6ec7a"/>
      <g fill="#fff" opacity=".75"><rect x="76" y="88" width="18" height="18" rx="4" transform="rotate(-12 85 97)"/><rect x="104" y="100" width="18" height="18" rx="4" transform="rotate(14 113 109)"/><rect x="86" y="124" width="16" height="16" rx="4" transform="rotate(6 94 132)"/></g>
      <circle cx="142" cy="56" r="20" fill="#f6e15a" stroke="#e7c53a" stroke-width="3"/>
      <g stroke="#e7c53a" stroke-width="2"><path d="M142 40v32M126 56h32M131 45l22 22M153 45l-22 22"/></g>
      <path d="M70 78c-6-14 6-24 16-20-2 10-6 16-16 20z" fill="#3f9b57"/>
      <path d="M74 80c10-12 24-8 26 0-10 4-18 4-26 0z" fill="#56b56b"/>`,
  },
  {
    name: "Helado de canela",
    tag: "Postre",
    desc: "Helado cremoso de canela y clavo, con hilos de dulce de leche y galleta molida por encima.",
    price: "Bs 16",
    bg: "#5b3a6b",
    accent: "#f2a6c0",
    svg: `
      <ellipse cx="100" cy="172" rx="48" ry="8" fill="#000" opacity=".12"/>
      <path d="M58 100h84l-12 68a8 8 0 0 1-8 6H78a8 8 0 0 1-8-6z" fill="#f08a4b"/>
      <path d="M58 100h84l-2 12H60z" fill="#d36f33"/>
      <g fill="#fff" opacity=".35"><circle cx="80" cy="130" r="4"/><circle cx="112" cy="146" r="4"/><circle cx="98" cy="122" r="3"/></g>
      <circle cx="78" cy="88" r="26" fill="#f3dcc0"/>
      <circle cx="122" cy="88" r="26" fill="#f3dcc0"/>
      <circle cx="100" cy="64" r="30" fill="#f7e6cf"/>
      <path d="M72 76c10 10 18-6 28 4s18-8 30 2" fill="none" stroke="#a5652e" stroke-width="5" stroke-linecap="round"/>
      <path d="M80 56c8 6 14-4 22 2s14-2 18 2" fill="none" stroke="#a5652e" stroke-width="4" stroke-linecap="round"/>
      <g fill="#8a5a2b"><rect x="88" y="40" width="5" height="3" rx="1" transform="rotate(20 90 41)"/><rect x="108" y="46" width="5" height="3" rx="1"/><rect x="96" y="30" width="5" height="3" rx="1" transform="rotate(-30 98 31)"/><rect x="118" y="62" width="5" height="3" rx="1"/><rect x="74" y="64" width="5" height="3" rx="1" transform="rotate(40 76 65)"/></g>
      <path d="M128 36l10-16" stroke="#7a4a22" stroke-width="5" stroke-linecap="round"/>`,
  },
];

const DURATION = 6000;
const $ = (id) => document.getElementById(id);
const menu = $("menu");
let current = 0;
let timer;

DISHES.forEach((d, i) => {
  const li = document.createElement("li");
  const b = document.createElement("button");
  b.type = "button";
  b.innerHTML = `<small>${String(i + 1).padStart(2, "0")}</small> ${d.name}`;
  b.addEventListener("click", () => show(i));
  li.appendChild(b);
  menu.appendChild(li);
});

// chispas que suben desde el plato
const sparks = $("sparks");
for (let i = 0; i < 12; i++) {
  const s = document.createElement("i");
  s.style.left = `${20 + Math.random() * 60}%`;
  s.style.top = `${55 + Math.random() * 30}%`;
  s.style.animationDelay = `${Math.random() * 3.5}s`;
  s.style.width = s.style.height = `${4 + Math.random() * 6}px`;
  sparks.appendChild(s);
}

function render(d) {
  $("dish").innerHTML = `<svg viewBox="0 0 200 200" role="img" aria-label="${d.name}">${d.svg}</svg>`;
  $("tag").textContent = d.tag;
  $("name").textContent = d.name;
  $("desc").textContent = d.desc;
  $("price").textContent = d.price;
}

function show(i, first = false) {
  current = (i + DISHES.length) % DISHES.length;
  const d = DISHES[current];
  document.body.style.backgroundColor = d.bg;
  document.documentElement.style.setProperty("--accent", d.accent);
  [...menu.querySelectorAll("button")].forEach((b, k) =>
    b.setAttribute("aria-current", k === current ? "true" : "false")
  );
  $("plate").style.transform = `rotate(${current * 72}deg)`;
  $("dish").style.rotate = `${-current * 72}deg`;

  if (first) {
    render(d);
  } else {
    $("dish").classList.add("out");
    $("card").classList.add("swap");
    setTimeout(() => {
      render(d);
      $("dish").classList.remove("out");
      $("card").classList.remove("swap");
    }, 350);
  }

  const bar = $("bar");
  bar.classList.remove("run");
  void bar.offsetWidth;
  bar.style.setProperty("--dur", `${DURATION}ms`);
  bar.classList.add("run");
  clearTimeout(timer);
  timer = setTimeout(() => show(current + 1), DURATION);
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") show(current + 1);
  if (e.key === "ArrowLeft") show(current - 1);
});

show(0, true);
