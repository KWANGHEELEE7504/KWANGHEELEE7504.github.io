const CONTENT_PATH = "data/content.json";
const STORAGE_KEY = "portfolio-language";

const state = {
  content: null,
  lang: "en",
};

const ui = {
  navList: document.getElementById("nav-list"),
  languageToggle: document.getElementById("language-toggle"),
  heroTagline: document.getElementById("hero-tagline"),
  heroName: document.getElementById("hero-name"),
  heroRole: document.getElementById("hero-role"),
  heroSummary: document.getElementById("hero-summary"),
  heroBadges: document.getElementById("hero-badges"),
  heroCta: document.getElementById("hero-cta"),
  aboutHeading: document.getElementById("about-heading"),
  aboutContent: document.getElementById("about-content"),
  skillsHeading: document.getElementById("skills-heading"),
  skillsGrid: document.getElementById("skills-grid"),
  projectsHeading: document.getElementById("projects-heading"),
  projectsGrid: document.getElementById("projects-grid"),
  contactHeading: document.getElementById("contact-heading"),
  contactIntro: document.getElementById("contact-intro"),
  contactLinks: document.getElementById("contact-links"),
  footerText: document.getElementById("footer-text"),
};

function pickLocalized(value) {
  if (typeof value === "string") {
    return value;
  }

  if (!value || typeof value !== "object") {
    return "";
  }

  return value[state.lang] || value.en || value.ko || "";
}

function resolveLanguage() {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (saved === "ko" || saved === "en") {
    return saved;
  }

  return navigator.language.toLowerCase().startsWith("ko") ? "ko" : "en";
}

function setLanguage(lang) {
  state.lang = lang === "ko" ? "ko" : "en";
  window.localStorage.setItem(STORAGE_KEY, state.lang);
  document.documentElement.lang = state.lang;
  render();
}

function createLink(href, label, className) {
  const link = document.createElement("a");
  link.href = href;
  link.textContent = label;
  link.className = className;

  if (href.startsWith("http") || href.startsWith("mailto:")) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }

  return link;
}

function renderMeta() {
  const { site } = state.content;
  const title = pickLocalized(site.title);
  const description = pickLocalized(site.description);
  document.title = title;

  const descriptionMeta = document.querySelector('meta[name="description"]');
  const ogTitleMeta = document.querySelector('meta[property="og:title"]');
  const ogDescMeta = document.querySelector('meta[property="og:description"]');
  const twTitleMeta = document.querySelector('meta[name="twitter:title"]');
  const twDescMeta = document.querySelector('meta[name="twitter:description"]');

  if (descriptionMeta) descriptionMeta.content = description;
  if (ogTitleMeta) ogTitleMeta.content = title;
  if (ogDescMeta) ogDescMeta.content = description;
  if (twTitleMeta) twTitleMeta.content = title;
  if (twDescMeta) twDescMeta.content = description;
}

function renderNavigation() {
  ui.navList.textContent = "";

  state.content.navigation.forEach((item) => {
    const li = document.createElement("li");
    const anchor = document.createElement("a");
    anchor.href = `#${item.id}`;
    anchor.className = "nav-link";
    anchor.textContent = pickLocalized(item.label);
    li.append(anchor);
    ui.navList.append(li);
  });
}

function renderLanguageToggle() {
  const nextLang = state.lang === "ko" ? "en" : "ko";
  const labels = state.content.languageToggle;
  const currentLabel = pickLocalized(labels.current);
  const switchLabel = nextLang === "ko"
    ? pickLocalized(labels.switchToKo)
    : pickLocalized(labels.switchToEn);

  ui.languageToggle.textContent = currentLabel;
  ui.languageToggle.setAttribute("aria-label", switchLabel);
  ui.languageToggle.setAttribute("aria-pressed", state.lang === "ko" ? "true" : "false");
}

function renderHero() {
  const { profile } = state.content;
  ui.heroTagline.textContent = pickLocalized(profile.tagline);
  ui.heroName.textContent = profile.name;
  ui.heroRole.textContent = pickLocalized(profile.role);
  ui.heroSummary.textContent = pickLocalized(profile.summary);

  ui.heroBadges.textContent = "";
  profile.badges.forEach((badge) => {
    const li = document.createElement("li");
    li.textContent = pickLocalized(badge);
    ui.heroBadges.append(li);
  });

  ui.heroCta.textContent = "";
  profile.ctas.forEach((cta) => {
    const buttonType =
      cta.type === "primary" ? "button button-primary" : "button button-secondary";
    const link = createLink(cta.href, pickLocalized(cta.label), buttonType);
    ui.heroCta.append(link);
  });
}

function renderAbout() {
  const { sections, about } = state.content;
  ui.aboutHeading.textContent = pickLocalized(sections.about);
  ui.aboutContent.textContent = "";

  about.paragraphs.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = pickLocalized(paragraph);
    ui.aboutContent.append(p);
  });
}

function renderSkills() {
  const { sections, skills } = state.content;
  ui.skillsHeading.textContent = pickLocalized(sections.skills);
  ui.skillsGrid.textContent = "";

  skills.forEach((group) => {
    const card = document.createElement("article");
    card.className = "skill-card";

    const title = document.createElement("h3");
    title.className = "skill-title";
    title.textContent = pickLocalized(group.category);

    const list = document.createElement("ul");
    list.className = "chip-list";

    group.items.forEach((item) => {
      const li = document.createElement("li");
      li.textContent = item;
      list.append(li);
    });

    card.append(title, list);
    ui.skillsGrid.append(card);
  });
}

function renderProjects() {
  const { sections, projects, projectFallback } = state.content;
  ui.projectsHeading.textContent = pickLocalized(sections.projects);
  ui.projectsGrid.textContent = "";

  projects.forEach((project) => {
    const card = document.createElement("article");
    card.className = "project-card";

    const thumb = document.createElement("img");
    thumb.className = "project-thumb";
    thumb.src = project.thumbnail;
    thumb.alt = pickLocalized(project.thumbnailAlt);
    thumb.loading = "lazy";

    const content = document.createElement("div");
    content.className = "project-content";

    const title = document.createElement("h3");
    title.className = "project-title";
    title.textContent = pickLocalized(project.title);

    const description = document.createElement("p");
    description.className = "project-desc";
    description.textContent = pickLocalized(project.description);

    const techList = document.createElement("ul");
    techList.className = "chip-list";
    project.tech.forEach((tech) => {
      const li = document.createElement("li");
      li.textContent = tech;
      techList.append(li);
    });

    content.append(title, description, techList);

    if (project.links && project.links.length > 0) {
      const linksWrap = document.createElement("div");
      linksWrap.className = "project-links";

      project.links.forEach((linkItem) => {
        linksWrap.append(
          createLink(linkItem.url, pickLocalized(linkItem.label), "button button-secondary")
        );
      });

      content.append(linksWrap);
    } else {
      const fallbackText = document.createElement("p");
      fallbackText.className = "project-empty-links";
      fallbackText.textContent = pickLocalized(projectFallback);
      content.append(fallbackText);
    }

    card.append(thumb, content);
    ui.projectsGrid.append(card);
  });
}

function renderContact() {
  const { sections, contact } = state.content;
  ui.contactHeading.textContent = pickLocalized(sections.contact);
  ui.contactIntro.textContent = pickLocalized(contact.intro);
  ui.contactLinks.textContent = "";

  contact.channels.forEach((item) => {
    const li = document.createElement("li");
    const label = `${pickLocalized(item.label)}: ${item.value}`;
    li.append(createLink(item.href, label, "contact-link"));
    ui.contactLinks.append(li);
  });
}

function renderFooter() {
  ui.footerText.textContent = pickLocalized(state.content.footer);
}

function render() {
  renderMeta();
  renderNavigation();
  renderLanguageToggle();
  renderHero();
  renderAbout();
  renderSkills();
  renderProjects();
  renderContact();
  renderFooter();
}

function setupReveals() {
  const elements = document.querySelectorAll("[data-reveal]");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      rootMargin: "0px 0px -8% 0px",
      threshold: 0.2,
    }
  );

  elements.forEach((element) => {
    if (!element.classList.contains("is-visible")) {
      observer.observe(element);
    }
  });
}

function setupEvents() {
  ui.languageToggle.addEventListener("click", () => {
    const next = state.lang === "ko" ? "en" : "ko";
    setLanguage(next);
  });
}

function renderError() {
  const main = document.getElementById("main-content");
  main.innerHTML = `
    <section class="panel is-visible">
      <h1 class="section-heading">Unable to load content</h1>
      <p>Please check <code>data/content.json</code> and try again.</p>
    </section>
  `;
}

async function init() {
  try {
    const response = await fetch(CONTENT_PATH, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Content fetch failed: ${response.status}`);
    }

    state.content = await response.json();
    state.lang = resolveLanguage();
    setupEvents();
    render();
    setupReveals();
  } catch (error) {
    console.error(error);
    renderError();
  }
}

init();
