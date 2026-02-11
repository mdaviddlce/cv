// main.js
// Año footer
document.getElementById('y').textContent = new Date().getFullYear();

// Diccionario i18n
const i18n = {
  es: {
    "nav.features": "Features",
    "nav.projects": "Proyectos",
    "nav.about": "Acerca de",
    "nav.reviews": "Reseñas",
    "nav.contact": "Contacto",

    "hero.talk": "Hablemos",
    "hero.aboutMe": "Acerca de mí",
    "hero.footnote": "Enfocado en soluciones con datos (SQL, Python, Power BI) y desarrollo de software.",
    "hero.panel": "Ingeniero en Sistemas enfocado en Análisis e Ingeniería de Datos, con experiencia en Python, SQL y BI. Me especializo en transformar datos en información clara y útil para la toma de decisiones.",

    "stats.python": "Data + Apps",
    "stats.sql": "Modelado + ETL",
    "stats.bi": "Insights",

    "cards.growth.title": "Impulso y eficiencia",
    "cards.growth.desc": "Automatizo procesos y estructuro datos para acelerar decisiones con confianza.",
    "cards.privacy.title": "Buenas prácticas",
    "cards.privacy.desc": "Diseño con enfoque responsable: control de accesos, backups y manejo adecuado de datos.",

    "sections.projects": "Proyectos",
    "sections.projectsDesc": "Aquí van tus proyectos (GitHub, dashboards, apps, etc.).",
    "sections.about": "Acerca de",
    "sections.aboutDesc": "Breve historia profesional + stack + enfoque a datos.",
    "sections.reviews": "Reseñas",
    "sections.reviewsDesc": "Testimonios / resultados (pueden ser 2-3 cards).",
    "sections.contact": "Contacto",

    "contact.email": "Email"
  },

  en: {
    "nav.features": "Features",
    "nav.projects": "Projects",
    "nav.about": "About",
    "nav.reviews": "Reviews",
    "nav.contact": "Contact",

    "hero.talk": "Let’s talk",
    "hero.aboutMe": "About me",
    "hero.footnote": "Focused on data-driven solutions (SQL, Python, Power BI) and software development.",
    "hero.panel": "Systems Engineer focused on Data Analysis and Data Engineering, with experience in Python, SQL, and BI. I specialize in turning data into clear, actionable insights for decision-making.",

    "stats.python": "Data + Apps",
    "stats.sql": "Modeling + ETL",
    "stats.bi": "Insights",

    "cards.growth.title": "Accelerate growth",
    "cards.growth.desc": "I automate processes and structure data to enable faster, confident decisions.",
    "cards.privacy.title": "Best practices",
    "cards.privacy.desc": "I design with care: access control, backups, and responsible data handling.",

    "sections.projects": "Projects",
    "sections.projectsDesc": "Your projects go here (GitHub, dashboards, apps, etc.).",
    "sections.about": "About",
    "sections.aboutDesc": "Short professional story + stack + data focus.",
    "sections.reviews": "Reviews",
    "sections.reviewsDesc": "Testimonials / outcomes (2–3 cards).",
    "sections.contact": "Contact",

    "contact.email": "Email"
  }
};

function applyLanguage(lang) {
  const dict = i18n[lang] || i18n.es;

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  // Actualiza etiqueta del botón
  const label = document.getElementById("langLabel");
  if (label) label.textContent = lang.toUpperCase();

  // Actualiza lang del documento
  document.documentElement.lang = (lang === "en") ? "en" : "es";

  // Persiste preferencia
  localStorage.setItem("lang", lang);
}

function initLanguage() {
  const saved = localStorage.getItem("lang");
  const initial = saved || "es";
  applyLanguage(initial);

  const btn = document.getElementById("langToggle");
  if (btn) {
    btn.addEventListener("click", () => {
      const current = localStorage.getItem("lang") || initial;
      const next = (current === "es") ? "en" : "es";
      applyLanguage(next);
    });
  }
}

initLanguage();

console.log("Portafolio cargado correctamente");