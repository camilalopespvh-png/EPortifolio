/* E-PORTFOLIO — contenu bilingue FR / EN.
   Modifier PROFILE et T pour actualiser les informations. */
const PROFILE = {
  name: "Camila Lopes Lima",
  email: "camilalopespvh@gmail.com",
  linkedin: "https://www.linkedin.com/in/camila-lopes-lima",
  github: ""
};

const T = {
  fr: {
    nav_about: "À propos", nav_edu: "Parcours", nav_skills: "Compétences",
    nav_projects: "Projets", nav_exp: "Expériences", nav_cv: "CV", nav_contact: "Contact",
    role: "Élève-ingénieure en génie électrique · Toulouse INP – ENSEEIHT",
    hero_desc: "Étudiante brésilienne en ingénierie du contrôle et de l’automatisation à l’UFSC, je poursuis ma formation en France grâce au programme BRAFITEC. Je m’intéresse à l’automatique, à l’électronique de puissance et à la conception de systèmes électriques, de la modélisation à la validation expérimentale.",
    btn_projects: "Découvrir mes projets", btn_cv: "Accéder à mon CV",
    photo_hint: "Toulouse, France · UFSC, Brésil",
    about: [
      ["Mon parcours", "Originaire du Brésil, je me forme à l’ingénierie du contrôle et de l’automatisation à l’Université fédérale de Santa Catarina (UFSC), à Blumenau. En 2026, j’ai rejoint la deuxième année du cycle ingénieur de Toulouse INP – ENSEEIHT, au département 3EA, en tant que boursière BRAFITEC."],
      ["Ce qui m’intéresse", "J’aime comprendre le comportement des systèmes physiques, construire leurs modèles, concevoir des lois de commande et confronter les résultats de simulation à la réalité expérimentale. Mes principaux centres d’intérêt sont l’automatique, l’électronique de puissance, les machines électriques et les systèmes embarqués."],
      ["Mon objectif", "Approfondir mes compétences en conception, simulation et commande de systèmes électriques et automatisés, afin de contribuer à des solutions techniques fiables et efficaces. Mon parcours franco-brésilien constitue aussi une occasion de développer mon autonomie et de travailler dans des environnements multiculturels."]
    ],
    timeline: [
      {when:"2026 – en cours",title:"Toulouse INP – ENSEEIHT",place:"Toulouse, France",desc:"Deuxième année du cycle ingénieur en génie électrique, département 3EA (Électronique, Énergie Électrique, Automatique). Mobilité internationale avec bourse BRAFITEC."},
      {when:"Mars 2023 – en cours",title:"Université fédérale de Santa Catarina (UFSC)",place:"Blumenau, Brésil",desc:"Formation en ingénierie du contrôle et de l’automatisation. Modélisation, identification, commande de systèmes dynamiques, programmation et projets intégrateurs."},
      {when:"2026",title:"Formation intensive en français",place:"Alliance Française · Curitiba, Brésil",desc:"Formation B1.1 ; certificat de français B2 obtenu en 2026."},
      {when:"2022",title:"Séjour linguistique en anglais",place:"Kings Los Angeles · États-Unis",desc:"Formation en anglais en immersion internationale."}
    ],
    skills_note:"Compétences développées à travers mes enseignements, simulations, travaux pratiques et projets.",
    skills: [
      ["Automatique et commande",["Modélisation dynamique","Identification de systèmes","Correcteurs P, PI, PD et PID","Systèmes échantillonnés","Analyse en boucle fermée"]],
      ["Électronique de puissance",["Convertisseurs DC–DC","Onduleurs MLI","Cellules de commutation","Filtrage LC","Pertes et thermique"]],
      ["Énergie et machines électriques",["Machines synchrones et asynchrones","Bilans de puissance","Réseaux électriques","Transformateurs"]],
      ["Programmation et systèmes embarqués",["C","Arduino","Microcontrôleurs","Timers","Détection de fronts"]],
      ["Simulation et expérimentation",["MATLAB","Simulink","PLECS","Oscilloscope","Analyse FFT","Mesures électriques"]],
      ["Communication et langues",["Portugais — langue maternelle","Français — certificat B2","Anglais — formation avancée","LaTeX","Typst","Travail en équipe"]]
    ],
    projects_note:"Une sélection de projets et travaux pratiques réalisés pendant mon parcours à l’UFSC et à l’ENSEEIHT.",
    p_tech:"Outils et notions", p_res:"Travail réalisé", p_doc:"Consulter le document",
    projects: [
      {title:"Commande d’un système de suivi solaire",context:"UFSC · Projet intégrateur",desc:"Étude et commande d’un système de suivi solaire, de l’identification de sa dynamique jusqu’à l’implémentation numérique.",tech:["MATLAB","Arduino","Identification","Commande numérique"],res:"Modélisation du système, conception de la commande et validation par des essais expérimentaux."},
      {title:"Convertisseurs statiques et onduleurs",context:"ENSEEIHT · Projet CAFE",desc:"Étude de convertisseurs DC–DC, de cellules de commutation, d’onduleurs MLI et du dimensionnement d’un onduleur de secours monophasé.",tech:["PLECS","MLI / PWM","Filtrage LC","FFT","Électrothermique"],res:"Comparaison des modèles instantané et moyen, analyse des ondulations et harmoniques, étude des pertes et vérification des contraintes de dimensionnement."},
      {title:"Commande de systèmes dynamiques",context:"ENSEEIHT · Travaux pratiques d’automatique",desc:"Conception et étude de correcteurs pour l’asservissement, avec analyse des réponses à un échelon et à une rampe.",tech:["MATLAB / Simulink","P / PI / PID","Asservissement","Banc expérimental"],res:"Comparaison des réponses simulées et mesurées, analyse de la précision, de la stabilité et des performances dynamiques."},
      {title:"Robot BOB is Back",context:"ENSEEIHT · Bureau d’études microprocesseur",desc:"Développement de la commande embarquée d’un robot, en étudiant plusieurs méthodes de gestion des entrées, des temporisations et des événements.",tech:["Langage C","Microcontrôleur","Scrutation","Timers","Événements"],res:"Mise en œuvre et analyse des mécanismes de scrutation, de temporisation et de détection de fronts ; documentation des solutions par des chronogrammes."},
      {title:"Modélisation des machines électriques",context:"ENSEEIHT · Travaux pratiques",desc:"Étude du comportement des machines synchrones et asynchrones en fonctionnement moteur et générateur.",tech:["Machines électriques","Simulink","Mesures","Bilans de puissance"],res:"Analyse des caractéristiques électriques et mécaniques, des échanges de puissance et comparaison avec les modèles théoriques."},
      {title:"Étude d’un réseau de transport électrique",context:"ENSEEIHT · Étude et simulation",desc:"Analyse du transit de puissance, des pertes et du comportement des transformateurs dans un réseau électrique.",tech:["PLECS","Puissance active et réactive","Transformateurs","Réseaux"],res:"Exploitation des courbes de simulation pour estimer les paramètres électriques et interpréter les écarts entre calcul et simulation."}
    ],
    experiences: [
      ["Stage PIBE — Secrétariat des études de troisième cycle","UFSC · Septembre 2025 – mai 2026","Participation aux activités administratives du secrétariat et à la communication des programmes de troisième cycle, notamment PPGNPMat, MPEF et PROFMAT."],
      ["Monitorat et collaboration académique","UFSC · Brésil","Expérience de monitorat et de travaux collectifs, favorisant l’entraide, la communication et la capacité à expliquer des notions techniques."],
      ["Immersion dans le milieu industriel","Brésil et France","Expérience en environnement de production industrielle et découverte du secteur industriel français lors d’une visite de Schaeffler à Toulouse."],
      ["Distinctions et mobilité internationale","BRAFITEC · 2026 | Kangourou · 2019","Boursière du programme BRAFITEC pour étudier en France ; médaille de bronze à l’Olympiade Kangourou des mathématiques au Brésil."]
    ],
    cv_desc:"Retrouvez ma formation, mes compétences et mes expériences dans mon curriculum vitæ (PDF en français).",
    cv_view:"Consulter le CV", cv_dl:"Télécharger le CV (PDF)",
    contact_desc:"Je serais ravie d’échanger sur des projets, des collaborations ou des opportunités en ingénierie.",
    c_email:"E-mail", footer:"Camila Lopes Lima · E-Portfolio"
  },
  en: {
    nav_about:"About", nav_edu:"Education", nav_skills:"Skills",
    nav_projects:"Projects", nav_exp:"Experience", nav_cv:"CV", nav_contact:"Contact",
    role:"Electrical Engineering student · Toulouse INP – ENSEEIHT",
    hero_desc:"A Brazilian Control and Automation Engineering student at UFSC, I am continuing my engineering education in France through the BRAFITEC programme. I am interested in control systems, power electronics and electrical system design, from modelling to experimental validation.",
    btn_projects:"Explore my projects", btn_cv:"View my CV",
    photo_hint:"Toulouse, France · UFSC, Brazil",
    about: [
      ["My background","Originally from Brazil, I study Control and Automation Engineering at the Federal University of Santa Catarina (UFSC) in Blumenau. In 2026, I joined the second year of the engineering programme at Toulouse INP – ENSEEIHT in the 3EA department as a BRAFITEC scholarship recipient."],
      ["My interests","I enjoy understanding how physical systems behave, building models, designing control strategies and comparing simulation results with experimental data. My main interests are control engineering, power electronics, electrical machines and embedded systems."],
      ["My goals","I aim to strengthen my expertise in the design, simulation and control of electrical and automated systems, contributing to reliable and efficient engineering solutions. My experience in Brazil and France also allows me to develop independence and work in multicultural environments."]
    ],
    timeline: [
      {when:"2026 – present",title:"Toulouse INP – ENSEEIHT",place:"Toulouse, France",desc:"Second year of the Electrical Engineering programme, 3EA department (Electronics, Electrical Energy and Automation). International mobility funded by a BRAFITEC scholarship."},
      {when:"March 2023 – present",title:"Federal University of Santa Catarina (UFSC)",place:"Blumenau, Brazil",desc:"Control and Automation Engineering degree programme. Dynamic system modelling, identification, control, programming and interdisciplinary engineering projects."},
      {when:"2026",title:"Intensive French course",place:"Alliance Française · Curitiba, Brazil",desc:"B1.1 course; French B2 certificate obtained in 2026."},
      {when:"2022",title:"English language study abroad",place:"Kings Los Angeles · United States",desc:"English language training in an international environment."}
    ],
    skills_note:"Skills developed through coursework, simulations, laboratory work and engineering projects.",
    skills: [
      ["Control systems and automation",["Dynamic modelling","System identification","P, PI, PD and PID controllers","Sampled-data systems","Closed-loop analysis"]],
      ["Power electronics",["DC–DC converters","PWM inverters","Switching cells","LC filtering","Losses and thermal analysis"]],
      ["Electrical energy and machines",["Synchronous and induction machines","Power balances","Power systems","Transformers"]],
      ["Programming and embedded systems",["C","Arduino","Microcontrollers","Timers","Edge detection"]],
      ["Simulation and experimentation",["MATLAB","Simulink","PLECS","Oscilloscope","FFT analysis","Electrical measurements"]],
      ["Communication and languages",["Portuguese — native","French — B2 certificate","English — advanced training","LaTeX","Typst","Teamwork"]]
    ],
    projects_note:"A selection of engineering projects and laboratory work carried out at UFSC and ENSEEIHT.",
    p_tech:"Tools and concepts", p_res:"Work completed", p_doc:"View document",
    projects: [
      {title:"Solar tracking system control",context:"UFSC · Interdisciplinary project",desc:"Study and control of a solar tracking system, from dynamic system identification to digital implementation.",tech:["MATLAB","Arduino","System identification","Digital control"],res:"System modelling, control design and validation through experimental testing."},
      {title:"Power converters and inverters",context:"ENSEEIHT · CAFE project",desc:"Study of DC–DC converters, switching cells, PWM inverters and the design of a single-phase backup inverter.",tech:["PLECS","PWM","LC filtering","FFT","Thermal analysis"],res:"Comparison of instantaneous and averaged models, ripple and harmonic analysis, loss analysis and verification of design constraints."},
      {title:"Dynamic system control",context:"ENSEEIHT · Control engineering laboratories",desc:"Design and study of feedback controllers, including analysis of step and ramp responses.",tech:["MATLAB / Simulink","P / PI / PID","Feedback control","Experimental test bench"],res:"Comparison of simulated and measured responses and analysis of accuracy, stability and dynamic performance."},
      {title:"BOB is Back robot",context:"ENSEEIHT · Microprocessor design project",desc:"Development of embedded robot control, exploring different methods for handling inputs, timing and events.",tech:["C programming","Microcontroller","Polling","Timers","Events"],res:"Implementation and analysis of polling, timing and edge-detection mechanisms; documentation using timing diagrams."},
      {title:"Electrical machine modelling",context:"ENSEEIHT · Electrical machines laboratories",desc:"Study of synchronous and induction machines in motor and generator operating modes.",tech:["Electrical machines","Simulink","Measurements","Power balances"],res:"Analysis of electrical and mechanical characteristics, power flows and comparison with theoretical models."},
      {title:"Electrical transmission network study",context:"ENSEEIHT · Study and simulation",desc:"Analysis of power flow, losses and transformer behaviour in an electrical network.",tech:["PLECS","Active and reactive power","Transformers","Power systems"],res:"Use of simulation curves to estimate electrical parameters and interpret differences between calculations and simulation."}
    ],
    experiences: [
      ["PIBE internship — Graduate studies office","UFSC · September 2025 – May 2026","Supported administrative activities and communications for graduate programmes, including PPGNPMat, MPEF and PROFMAT."],
      ["Peer tutoring and academic collaboration","UFSC · Brazil","Experience in peer tutoring and collaborative work, developing communication skills and the ability to explain technical concepts."],
      ["Industrial exposure","Brazil and France","Experience in a manufacturing environment and insight into French industry through a visit to Schaeffler in Toulouse."],
      ["Awards and international mobility","BRAFITEC · 2026 | Kangourou · 2019","BRAFITEC scholarship recipient for study in France; bronze medal in the Kangourou mathematics competition in Brazil."]
    ],
    cv_desc:"Discover my education, skills and experience in my curriculum vitae (PDF in French).",
    cv_view:"View CV", cv_dl:"Download CV (PDF)",
    contact_desc:"I would be happy to discuss engineering projects, collaborations or opportunities.",
    c_email:"Email", footer:"Camila Lopes Lima · E-Portfolio"
  }
};

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let lang = "fr";
try { const s = localStorage.getItem("lang"); if (s === "fr" || s === "en") lang = s; } catch (e) {}

function render() {
  const t = T[lang];
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(n => n.textContent = t[n.dataset.i18n] || "");
  document.querySelectorAll(".lang button").forEach(b => {
    const active = b.dataset.lang === lang;
    b.classList.toggle("on", active);
    b.setAttribute("aria-pressed", active);
  });
  $("#name").textContent = PROFILE.name;
  $("#brand").textContent = PROFILE.name;
  $("#photo").alt = PROFILE.name;
  $("#about").innerHTML = t.about.map(([h,p]) => `<h3>${esc(h)}</h3><p>${esc(p)}</p>`).join("");
  $("#timeline").innerHTML = t.timeline.map(i => `<li><span class="when">${esc(i.when)}</span><h3>${esc(i.title)}</h3><span class="when">${esc(i.place)}</span><p>${esc(i.desc)}</p></li>`).join("");
  $("#skills").innerHTML = t.skills.map(([h,items]) => `<article class="card"><h3>${esc(h)}</h3><div>${items.map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div></article>`).join("");
  $("#projects").innerHTML = t.projects.map(p => `<article class="card project">
    ${p.img ? `<div class="pimg"><img loading="lazy" src="${esc(p.img)}" alt="${esc(p.title)}"></div>` : ""}
    <p class="context">${esc(p.context)}</p><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
    <div class="project-tools"><span class="lbl">${esc(t.p_tech)}</span><div>${p.tech.map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div></div>
    <p class="project-result"><span class="lbl">${esc(t.p_res)} :</span> ${esc(p.res)}</p>
    ${p.link ? `<p><a class="lnk" href="${esc(p.link)}" target="_blank" rel="noopener">${esc(t.p_doc)}</a></p>` : ""}
    </article>`).join("");
  $("#experiences").innerHTML = t.experiences.map(([h,when,p]) => `<article class="card"><p class="context">${esc(when)}</p><h3>${esc(h)}</h3><p>${esc(p)}</p></article>`).join("");
  const c = [[PROFILE.email && "mailto:" + PROFILE.email, PROFILE.email], [PROFILE.linkedin, "LinkedIn"], [PROFILE.github, "GitHub"]];
  $("#contacts").innerHTML = c.filter(([href]) => href).map(([href,txt]) => `<li><a href="${esc(href)}" ${href.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener"'}>${esc(txt)}</a></li>`).join("");
  $("#year").textContent = new Date().getFullYear();
  document.title = PROFILE.name + " · " + (lang === "fr" ? "E-Portfolio | Génie électrique" : "E-Portfolio | Electrical Engineering");
}
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
  lang = b.dataset.lang;
  try { localStorage.setItem("lang", lang); } catch (e) {}
  render();
}));
const closeMenu = () => {
  $("#menu").classList.remove("open");
  $("#burger").setAttribute("aria-expanded", "false");
};
$("#burger").addEventListener("click", () => {
  const o = $("#menu").classList.toggle("open");
  $("#burger").setAttribute("aria-expanded", String(o));
});
$("#menu").addEventListener("click", e => { if (e.target.closest("a")) closeMenu(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

/* Hero : onde triphasée, trois sinusoïdes déphasées de 120°. */
(function () {
  const cv = $("#wave"), ctx = cv.getContext("2d");
  if (!ctx) return;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w, h;
  const size = () => {
    const r = Math.min(devicePixelRatio || 1, 2);
    w = cv.clientWidth; h = cv.clientHeight;
    cv.width = w * r; cv.height = h * r;
    ctx.setTransform(r,0,0,r,0,0);
  };
  function draw(t) {
    ctx.clearRect(0,0,w,h);
    const cols=["rgba(94,194,255,.55)","rgba(94,194,255,.3)","rgba(255,255,255,.2)"];
    for(let k=0;k<3;k++){
      ctx.beginPath(); ctx.lineWidth=2; ctx.strokeStyle=cols[k];
      for(let x=0;x<=w;x+=4){
        const y=h*.78+Math.sin(x/(w/9)-t*.0007+k*2.094)*h*.09;
        x ? ctx.lineTo(x,y) : ctx.moveTo(x,y);
      }
      ctx.stroke();
    }
    if(!still) requestAnimationFrame(draw);
  }
  size(); addEventListener("resize",()=>{size();if(still)draw(0);});
  requestAnimationFrame(draw);
})();
render();
