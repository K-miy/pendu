// Ajouter une langue : créer langues/xx.json, puis l'ajouter ici (voir README).
const LANGUES = { fr: "Français", en: "English", es: "Español" };
const ESSAIS = 10;

const $ = (id) => document.getElementById(id);
const demandee = new URLSearchParams(location.search).get("langue");
const langue = Object.hasOwn(LANGUES, demandee) ? demandee : "fr";
const { alphabet, textes, mots } = await (await fetch(`langues/${langue}.json`)).json();

const dire = (cle, valeurs = {}) =>
  textes[cle].replace(/\{(\w+)\}/g, (_, nom) => valeurs[nom]);

// « é » devient « e », mais une lettre qui figure dans l'alphabet (ñ en espagnol) reste telle quelle.
const base = (c) => {
  c = c.toLowerCase();
  return alphabet.includes(c) ? c : c.normalize("NFD")[0];
};

/* ---------- Pendouille ---------- */

const calme = matchMedia("(prefers-reduced-motion: reduce)");
const SVG = "http://www.w3.org/2000/svg";
const CORDE = 70;
const PINCES_X = [110, 172, 234, 310, 370, 430, 490, 566, 628, 690];
const ORDRE = [0, 9, 1, 8, 2, 7, 3, 6, 4, 5]; // des mains vers le centre
const BOUCHES = {
  contente: "M372 160Q400 186 432 160",
  neutre: "M376 168H428",
  inquiete: "M374 176Q386 160 400 172T428 168",
  ouverte: "M388 171Q388 158 401 158T414 171Q414 183 401 183T388 171Z",
};

// Valeurs animées par ressort : corps (x, y, rotation), puis 3 points par bras.
const NOMS = ["x", "y", "r"];
for (const cote of "gd") for (const i of [0, 1, 2]) NOMS.push(cote + i + "x", cote + i + "y");
const pos = {}, vit = {};
let cible = {};
let image = 0;

function pose(erreurs) {
  const tenues = new Set(ORDRE.slice(erreurs));
  const p = { x: 0, y: 0, r: 0 };
  if (erreurs === ESSAIS - 1) p.r = 17; // une seule pince : il penche
  if (erreurs === ESSAIS) { p.x = 15; p.y = 82; p.r = -5; }

  for (const [cote, sens, pinces] of [["g", -1, [2, 1, 0]], ["d", 1, [7, 8, 9]]]) {
    let x = 400 + sens * 92 + p.x, y = CORDE + 20 + p.y;
    let angle = 25;
    pinces.forEach((n, i) => {
      if (tenues.has(n)) {
        x = PINCES_X[n];
        y = CORDE + 20;
      } else {
        // le bras pend en s'approchant de la verticale
        angle = Math.min(angle + 28, 84);
        const a = (angle * Math.PI) / 180;
        x += sens * 56 * Math.cos(a);
        y += 56 * Math.sin(a);
        if (erreurs === ESSAIS) y = Math.min(y, 372);
      }
      p[cote + i + "x"] = x;
      p[cote + i + "y"] = y;
    });
  }
  return p;
}

function dessiner() {
  // le corps pivote autour de la dernière pince
  $("corps").setAttribute("transform", `translate(${pos.x} ${pos.y}) rotate(${pos.r} ${PINCES_X[5]} ${CORDE})`);
  const a = (pos.r * Math.PI) / 180;
  for (const [cote, epauleX] of [["g", 325], ["d", 475]]) {
    const dx = epauleX - PINCES_X[5], dy = 24;
    const pts = [[
      PINCES_X[5] + dx * Math.cos(a) - dy * Math.sin(a) + pos.x,
      CORDE + dx * Math.sin(a) + dy * Math.cos(a) + pos.y,
    ]];
    for (const i of [0, 1, 2]) pts.push([pos[cote + i + "x"], pos[cote + i + "y"]]);
    const milieu = (m, n) => [(m[0] + n[0]) / 2, (m[1] + n[1]) / 2];
    const d = `M${pts[0]}Q${pts[1]} ${milieu(pts[1], pts[2])}T${pts[3]}`;
    $("bras-" + cote).setAttribute("d", d);
    $("rayures-" + cote).setAttribute("d", d);
  }
}

function animer() {
  let energie = 0;
  for (const n of NOMS) {
    vit[n] = (vit[n] + (cible[n] - pos[n]) * 0.07) * 0.86;
    pos[n] += vit[n];
    energie += Math.abs(vit[n]) + Math.abs(cible[n] - pos[n]);
  }
  dessiner();
  image = energie > 0.2 ? requestAnimationFrame(animer) : 0;
}

function bouger(erreurs, elan = 0) {
  cible = pose(erreurs);
  if (calme.matches || pos.x === undefined) {
    for (const n of NOMS) { pos[n] = cible[n]; vit[n] = 0; }
    dessiner();
    return;
  }
  if (elan) for (const cote of "gd") for (const i of [0, 1, 2]) vit[cote + i + "y"] += elan * (i + 1);
  if (!image) image = requestAnimationFrame(animer);
}

function visage(erreurs, gagne) {
  const humeur = gagne ? "contente" : erreurs >= 8 ? "ouverte" : erreurs >= 6 ? "inquiete" : erreurs >= 3 ? "neutre" : "contente";
  $("bouche").setAttribute("d", BOUCHES[humeur]);
  $("bouche").classList.toggle("ouverte", humeur === "ouverte");
  $("dent").style.display = humeur === "ouverte" ? "none" : "";
  $("pupille").setAttribute("r", humeur === "ouverte" ? 6 : 11);
}

function poserPinces() {
  $("pinces-svg").innerHTML = PINCES_X.map((x, i) =>
    `<g class="pince" id="pince${i}" style="--dx:${i < 5 ? -40 : 40}px">
      <rect x="${x - 8}" y="${CORDE - 32}" width="16" height="50" rx="4"/>
      <path d="M${x} ${CORDE - 32}v30"/></g>`).join("");
}

function eclabousser() {
  $("gouttes").replaceChildren(...Array.from({ length: 16 }, (_, i) => {
    const c = document.createElementNS(SVG, "circle");
    c.setAttribute("cx", 270 + i * 19);
    c.setAttribute("cy", 380);
    c.setAttribute("r", 5 + (i % 4) * 3);
    c.style.setProperty("--dx", `${(i - 7.5) * 14}px`);
    c.style.setProperty("--dy", `${-70 - (i % 3) * 45}px`);
    return c;
  }));
}

/* ---------- Partie ---------- */

let pioche = [];
let mot, essayees, erreurs, finie, serie = 0;

function piocher() {
  if (!pioche.length) {
    pioche = [...mots];
    for (let i = pioche.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pioche[i], pioche[j]] = [pioche[j], pioche[i]];
    }
  }
  return pioche.pop();
}

function afficherMot(derniere) {
  const lettres = [...mot];
  $("mot").style.setProperty("--n", lettres.length);
  $("mot").replaceChildren(...lettres.map((c) => {
    const s = document.createElement("span");
    const trouvee = essayees.has(base(c));
    if (trouvee || finie) s.textContent = c;
    if (trouvee && base(c) === derniere) s.className = "trouvee";
    if (!trouvee && finie) s.className = "ratee";
    return s;
  }));
  $("mot-lu").textContent = lettres
    .map((c) => (finie || essayees.has(base(c)) ? c : dire("manquante"))).join(", ");
}

function afficherCompteurs() {
  const n = ESSAIS - erreurs;
  $("pinces").textContent = dire(n > 1 ? "pinces" : "pince", { n });
  $("serie").textContent = dire("serie", { n: serie });
}

function nouvellePartie() {
  mot = piocher();
  essayees = new Set();
  erreurs = 0;
  finie = false;
  $("clavier").classList.remove("fini");
  for (const b of $("clavier").children) {
    b.className = "";
    b.removeAttribute("aria-disabled");
  }
  $("suivant").hidden = true;
  $("message").textContent = dire("regle");
  $("gouttes").replaceChildren();
  poserPinces();
  visage(0);
  bouger(0);
  afficherMot();
  afficherCompteurs();
}

function essayer(lettre) {
  if (finie || essayees.has(lettre)) return;
  essayees.add(lettre);
  const bonne = [...mot].some((c) => base(c) === lettre);
  const touche = $("touche-" + lettre);
  touche.className = bonne ? "bonne" : "mauvaise";
  touche.setAttribute("aria-disabled", "true");

  if (!bonne) $("pince" + ORDRE[erreurs++]).classList.add("sautee");
  const gagne = [...mot].every((c) => essayees.has(base(c)));
  finie = gagne || erreurs === ESSAIS;

  $("message").textContent = dire(bonne ? "oui" : "non", { lettre: lettre.toUpperCase() });
  visage(erreurs, gagne);
  bouger(erreurs, gagne ? -9 : 0);
  if (finie) terminer(gagne);
  afficherMot(lettre);
  afficherCompteurs();
}

function terminer(gagne) {
  serie = gagne ? serie + 1 : 0;
  $("message").textContent = dire(gagne ? "gagne" : "perdu", { mot });
  if (!gagne) eclabousser();
  $("clavier").classList.add("fini");
  $("suivant").hidden = false;
  $("suivant").focus({ preventScroll: true });
}

document.documentElement.lang = langue;
document.title = $("titre").textContent = dire("titre");
$("etiquette-mot").textContent = dire("mot");
$("accents").textContent = dire("accents");
$("suivant").textContent = dire("suivant");
$("suivant").addEventListener("click", nouvellePartie);
$("langues").append(...Object.entries(LANGUES).map(([code, nom]) => {
  const a = document.createElement("a");
  a.href = `?langue=${code}`;
  a.lang = a.hreflang = code;
  a.textContent = code.toUpperCase();
  a.title = nom;
  a.setAttribute("aria-label", nom);
  if (code === langue) a.setAttribute("aria-current", "true");
  return a;
}));
$("clavier").setAttribute("aria-label", dire("lettres"));
$("clavier").style.setProperty("--colonnes", Math.ceil(alphabet.length / 2));
$("clavier").append(...[...alphabet].map((lettre) => {
  const b = document.createElement("button");
  b.type = "button";
  b.id = "touche-" + lettre;
  b.textContent = lettre;
  b.addEventListener("click", () => essayer(lettre));
  return b;
}));
addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.key.length !== 1) return;
  const lettre = base(e.key);
  if (alphabet.includes(lettre)) essayer(lettre);
});

nouvellePartie();
