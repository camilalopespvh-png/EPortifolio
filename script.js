/* ==========================================================
   E-PORTFOLIO — TOUT LE CONTENU À MODIFIER SE TROUVE ICI
   Les textes entre [crochets] sont des PLACEHOLDERS à remplacer.
   ========================================================== */

const PROFILE = {
  name: "[Votre prénom et nom]",          // ← ÉDITER
  email: "",                              // ← ex : prenom.nom@etu.inp-n7.fr
  github: "",                             // ← ex : https://github.com/votre-pseudo
  linkedin: ""                            // ← ex : https://www.linkedin.com/in/votre-profil
};

const T = {
fr: {
  nav_about:"À propos de moi", nav_edu:"Parcours académique", nav_skills:"Compétences",
  nav_projects:"Projets académiques", nav_exp:"Expériences", nav_cv:"CV", nav_contact:"Contact",
  role:"Étudiante en Génie Électrique à l'INP-ENSEEIHT",
  hero_desc:"Formée à Toulouse, je me spécialise dans les systèmes électriques et leurs applications. [Ajoutez ici une phrase sur votre parcours ou votre spécialité.]",
  btn_projects:"Voir mes projets", btn_cv:"Accéder à mon CV",
  photo_hint:"Ajoutez votre photo : assets/images/photo.jpg",
  about:[
    ["Présentation","[Présentez-vous en quelques lignes : parcours, personnalité, ce qui vous distingue.]"],
    ["Intérêts académiques et professionnels","[Domaines qui vous intéressent : énergie, réseaux, mobilité électrique, systèmes embarqués…]"],
    ["Objectifs de formation","[Compétences à acquérir, spécialisation visée, projet professionnel.]"],
    ["Motivation pour le génie électrique","[Expliquez ce qui vous a menée vers l'ingénierie électrique.]"]
  ],
  skills_note:"Catégories proposées à titre de suggestion : ajoutez vos compétences réelles dans script.js.",
  todo:"[À compléter]",
  skills:[
    ["Électrotechnique",[]],["Électronique de puissance",[]],["Automatique et systèmes de commande",[]],
    ["Machines électriques",[]],["Programmation et simulation",[]],["Outils et logiciels techniques",[]]
  ],
  timeline:[
    {when:"[Années]",title:"INP-ENSEEIHT — Génie Électrique",place:"Toulouse, France",desc:"[Décrivez votre formation, options, spécialité.]"},
    {when:"[Années]",title:"[Autre établissement ou formation]",place:"[Lieu]",desc:"[Description]"}
  ],
  projects_note:"Les projets ci-dessous sont des EXEMPLES de mise en page, à remplacer par vos projets réels.",
  demo:"EXEMPLE",
  p_tech:"Technologies", p_res:"Résultats", p_doc:"Documents / dépôt", p_img:"Image à ajouter",
  projects:[
    {title:"[Titre du projet 1]",desc:"[Description du projet : contexte, objectif, votre rôle.]",tech:["[Techno 1]","[Techno 2]"],res:"[Résultats obtenus]",link:"",img:""},
    {title:"[Titre du projet 2]",desc:"[Description du projet.]",tech:["[Techno 1]"],res:"[Résultats obtenus]",link:"",img:""},
    {title:"[Titre du projet 3]",desc:"[Description du projet.]",tech:["[Techno 1]"],res:"[Résultats obtenus]",link:"",img:""}
  ],
  experiences:[
    ["Stages","[Entreprise, durée, missions.]"],
    ["Expériences académiques","[Projets de recherche, travaux encadrés…]"],
    ["Activités extracurriculaires","[Associations, clubs, bénévolat…]"],
    ["Travaux en équipe","[Projets collectifs, rôle, enseignements.]"]
  ],
  cv_desc:"Consultez ou téléchargez mon curriculum vitae au format PDF.",
  cv_view:"Voir le CV", cv_dl:"Télécharger le CV", cv_missing:"Le CV sera disponible prochainement.",
  contact_desc:"N'hésitez pas à me contacter.",
  c_email:"E-mail", c_none:"[à ajouter]",
  footer:"E-Portfolio — INP-ENSEEIHT, Toulouse"
},
en: {
  nav_about:"About me", nav_edu:"Academic background", nav_skills:"Skills",
  nav_projects:"Academic projects", nav_exp:"Experience", nav_cv:"CV", nav_contact:"Contact",
  role:"Electrical Engineering student at INP-ENSEEIHT",
  hero_desc:"Trained in Toulouse, I specialise in electrical systems and their applications. [Add a sentence about your background or specialty here.]",
  btn_projects:"View my projects", btn_cv:"Open my CV",
  photo_hint:"Add your photo: assets/images/photo.jpg",
  about:[
    ["Introduction","[Introduce yourself in a few lines: background, personality, what sets you apart.]"],
    ["Academic and professional interests","[Fields that interest you: energy, grids, electric mobility, embedded systems…]"],
    ["Training goals","[Skills to acquire, intended specialisation, career plans.]"],
    ["Motivation for electrical engineering","[Explain what led you to electrical engineering.]"]
  ],
  skills_note:"Suggested categories only: add your real skills in script.js.",
  todo:"[To be completed]",
  skills:[
    ["Electrical engineering",[]],["Power electronics",[]],["Control systems and automation",[]],
    ["Electrical machines",[]],["Programming and simulation",[]],["Technical tools and software",[]]
  ],
  timeline:[
    {when:"[Years]",title:"INP-ENSEEIHT — Electrical Engineering",place:"Toulouse, France",desc:"[Describe your programme, options, specialty.]"},
    {when:"[Years]",title:"[Other institution or programme]",place:"[Location]",desc:"[Description]"}
  ],
  projects_note:"The projects below are layout EXAMPLES, to be replaced with your real projects.",
  demo:"EXAMPLE",
  p_tech:"Technologies", p_res:"Results", p_doc:"Documents / repository", p_img:"Image to add",
  projects:[
    {title:"[Project 1 title]",desc:"[Project description: context, goal, your role.]",tech:["[Tech 1]","[Tech 2]"],res:"[Results achieved]",link:"",img:""},
    {title:"[Project 2 title]",desc:"[Project description.]",tech:["[Tech 1]"],res:"[Results achieved]",link:"",img:""},
    {title:"[Project 3 title]",desc:"[Project description.]",tech:["[Tech 1]"],res:"[Results achieved]",link:"",img:""}
  ],
  experiences:[
    ["Internships","[Company, duration, tasks.]"],
    ["Academic experience","[Research projects, supervised work…]"],
    ["Extracurricular activities","[Societies, clubs, volunteering…]"],
    ["Teamwork","[Group projects, your role, lessons learned.]"]
  ],
  cv_desc:"View or download my curriculum vitae as a PDF.",
  cv_view:"View CV", cv_dl:"Download CV", cv_missing:"My CV will be available soon.",
  contact_desc:"Feel free to get in touch.",
  c_email:"Email", c_none:"[to be added]",
  footer:"E-Portfolio — INP-ENSEEIHT, Toulouse"
}};

/* ================= Code (pas besoin de modifier) ================= */
const $ = s => document.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html !== undefined) e.innerHTML = html; return e; };
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let lang = "fr";
try { const s = localStorage.getItem("lang"); if (s === "fr" || s === "en") lang = s; } catch (e) {}

function render() {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(n => n.textContent = t[n.dataset.i18n]);
  document.querySelectorAll(".lang button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  $("#name").textContent = PROFILE.name;
  $("#brand").textContent = PROFILE.name.startsWith("[") ? "E-Portfolio" : PROFILE.name;
  $("#photo").alt = PROFILE.name;
  $("#about").innerHTML = t.about.map(([h, p]) => `<h3>${esc(h)}</h3><p>${esc(p)}</p>`).join("");
  $("#timeline").innerHTML = t.timeline.map(i => `<li><span class="when">${esc(i.when)}</span><h3>${esc(i.title)}</h3><span class="when">${esc(i.place)}</span><p>${esc(i.desc)}</p></li>`).join("");
  $("#skills").innerHTML = t.skills.map(([h, items]) => `<article class="card"><h3>${esc(h)}</h3>` +
    (items.length ? items.map(x => `<span class="tag">${esc(x)}</span>`).join("") : `<p class="todo">${esc(t.todo)}</p>`) + `</article>`).join("");
  $("#projects").innerHTML = t.projects.map(p => `<article class="card">
    <div class="pimg">${p.img ? `<img src="${esc(p.img)}" alt="${esc(p.title)}">` : esc(t.p_img)}</div>
    <span class="demo">${esc(t.demo)}</span><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
    <p><span class="lbl">${esc(t.p_tech)} :</span><br>${p.tech.map(x => `<span class="tag">${esc(x)}</span>`).join("")}</p>
    <p><span class="lbl">${esc(t.p_res)} :</span> ${esc(p.res)}</p>
    <p>${p.link ? `<a class="lnk" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(t.p_doc)}</a>` : `<span class="todo">${esc(t.p_doc)} : ${esc(t.c_none)}</span>`}</p></article>`).join("");
  $("#experiences").innerHTML = t.experiences.map(([h, p]) => `<article class="card"><h3>${esc(h)}</h3><p class="todo">${esc(p)}</p></article>`).join("");
  const c = [[t.c_email, PROFILE.email && "mailto:" + PROFILE.email, PROFILE.email], ["GitHub", PROFILE.github, "GitHub"], ["LinkedIn", PROFILE.linkedin, "LinkedIn"]];
  $("#contacts").innerHTML = c.map(([l, href, txt]) => `<li>${href ? `<a href="${esc(href)}" target="_blank" rel="noopener">${esc(txt)}</a>` : `<span class="todo">${esc(l)} : ${esc(t.c_none)}</span>`}</li>`).join("");
  $("#year").textContent = new Date().getFullYear();
  document.title = "E-Portfolio · " + t.role;
  checkCV();
}

/* CV : les boutons sont désactivés tant que assets/documents/cv.pdf n'existe pas */
let cvOk = null;
function checkCV() {
  const apply = ok => {
    ["#cvView", "#cvDl"].forEach(s => $(s).classList.toggle("off", !ok));
    $("#cvMsg").hidden = ok; $("#cvMsg").textContent = T[lang].cv_missing;
  };
  if (cvOk !== null) return apply(cvOk);
  fetch("assets/documents/cv.pdf", { method: "HEAD" }).then(r => { cvOk = r.ok; apply(cvOk); }).catch(() => { cvOk = true; apply(true); });
}

document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
  lang = b.dataset.lang; try { localStorage.setItem("lang", lang); } catch (e) {} render();
}));
$("#burger").addEventListener("click", () => { const o = $("#menu").classList.toggle("open"); $("#burger").setAttribute("aria-expanded", o); });
$("#menu").addEventListener("click", e => { if (e.target.tagName === "A") $("#menu").classList.remove("open"); });

/* Apparition douce des sections */
document.documentElement.classList.add("js");
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .08 }) : null;
document.querySelectorAll("section").forEach(s => io ? io.observe(s) : s.classList.add("in"));

/* Hero : onde triphasée (trois sinusoïdes déphasées de 120°) */
(function () {
  const cv = $("#wave"), ctx = cv.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h, t0 = 0;
  const size = () => { const r = devicePixelRatio || 1; w = cv.clientWidth; h = cv.clientHeight; cv.width = w * r; cv.height = h * r; ctx.setTransform(r, 0, 0, r, 0, 0); };
  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    const cols = ["rgba(94,194,255,.55)", "rgba(94,194,255,.3)", "rgba(255,255,255,.2)"];
    for (let k = 0; k < 3; k++) {
      ctx.beginPath(); ctx.lineWidth = 2; ctx.strokeStyle = cols[k];
      for (let x = 0; x <= w; x += 4) {
        const y = h * .72 + Math.sin(x / (w / 9) - t * .0007 + k * 2.094) * h * .12;
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
      }
      ctx.stroke();
    }
    if (!still) requestAnimationFrame(draw);
  }
  size(); addEventListener("resize", () => { size(); if (still) draw(0); });
  requestAnimationFrame(draw);
})();

render();
