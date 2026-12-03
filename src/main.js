import "./style.css";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { services, projects, technologies } from "./portfolio-content.js";
import { translations } from "./translations.js";

gsap.registerPlugin(ScrollTrigger, SplitText);

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
let lenis;

if (!prefersReducedMotion) {
  lenis = new Lenis({ duration: 1.1, smoothWheel: true, syncTouch: false });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
  ScrollTrigger.defaults({ scroller: window });
}

const navLinks = [...document.querySelectorAll(".nav-link")];
document.querySelectorAll("[data-section]").forEach((section) => {
  ScrollTrigger.create({
    trigger: section,
    start: "top 45%",
    end: "bottom 45%",
    onToggle: ({ isActive }) => {
      if (!isActive) return;
      const id = section.dataset.section;
      navLinks.forEach((link) => {
        const active = link.dataset.nav === id;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    },
  });
});

const loader = document.querySelector("#intro-loader");
const startScreen = document.querySelector("#start-screen");
const startButton = document.querySelector("#start-button");
const startSoundButton = document.querySelector("#start-sound-button");
const loaderCount = document.querySelector(".loader-count");
const loaderBar = document.querySelector(".loader-progress span");
let introTimeline;
let heroCharacters = [];

if (!prefersReducedMotion) {
  heroCharacters = SplitText.create("#hero-title", {
    type: "chars",
    charsClass: "hero-char",
  }).chars;
  heroCharacters.forEach((character) =>
    character.setAttribute("aria-hidden", "true"),
  );
}

if (prefersReducedMotion) {
  document.body.classList.add("has-started");
  loader.remove();
} else {
  [
    document.querySelector(".topbar"),
    document.querySelector("main"),
    document.querySelector(".footer"),
    document.querySelector("#sound-toggle"),
    document.querySelector(".sound-credit"),
  ].forEach((element) => {
    element.inert = true;
  });
  lenis?.stop();
  document.documentElement.style.overflow = "hidden";
  document.body.classList.add("intro-active");
  gsap.set(startScreen, { display: "flex", autoAlpha: 0, y: 12 });
  introTimeline = gsap.timeline({ paused: true });
  introTimeline
    .set(loader, { display: "flex", autoAlpha: 1 })
    .to(
      { value: 0 },
      {
        value: 100,
        duration: 1.85,
        ease: "power2.inOut",
        onUpdate() {
          const value = Math.round(this.targets()[0].value);
          loaderCount.textContent = String(value).padStart(2, "0");
          gsap.set(loaderBar, { width: `${value}%` });
        },
      },
    )
    .to(loader, { autoAlpha: 0, duration: 0.42, ease: "power2.inOut" })
    .set(loader, { display: "none" })
    .to(startScreen, { autoAlpha: 1, y: 0, duration: 0.55, ease: "power3.out" })
    .addPause(undefined, () => startButton.focus());
  introTimeline.play(0);
}

function enterPortfolio(withSound = false) {
  if (withSound)
    window.dispatchEvent(new CustomEvent("portfolio:request-sound"));
  if (prefersReducedMotion) return;
  startButton.disabled = true;
  startSoundButton.disabled = true;
  introTimeline.to(startScreen, {
    autoAlpha: 0,
    scale: 0.985,
    duration: 0.48,
    ease: "power2.inOut",
    onComplete: () => {
      startScreen.style.display = "none";
      document.body.classList.remove("intro-active");
      document.body.classList.add("has-started");
      document.documentElement.style.overflow = "";
      lenis?.start();
      [
        document.querySelector(".topbar"),
        document.querySelector("main"),
        document.querySelector(".footer"),
        document.querySelector("#sound-toggle"),
        document.querySelector(".sound-credit"),
      ].forEach((element) => {
        element.inert = false;
      });
      document.querySelector(".hero-cta").focus({ preventScroll: true });
    },
  });
  introTimeline.fromTo(
    heroCharacters,
    { yPercent: 115, autoAlpha: 0, rotateX: -32 },
    {
      yPercent: 0,
      autoAlpha: 1,
      rotateX: 0,
      duration: 0.72,
      stagger: 0.035,
      ease: "power4.out",
      clearProps: "all",
    },
    ">-0.1",
  );
  introTimeline.fromTo(
    ".hero-kicker, .hero-bottom > *",
    { y: 20, autoAlpha: 0 },
    {
      y: 0,
      autoAlpha: 1,
      duration: 0.6,
      stagger: 0.075,
      ease: "power3.out",
      clearProps: "all",
    },
    "<0.08",
  );
  introTimeline.play();
}

startButton?.addEventListener("click", () => enterPortfolio(false));
startSoundButton?.addEventListener("click", () => enterPortfolio(true));

const serviceList = document.querySelector("#service-list");
const projectList = document.querySelector("#project-list");
const projectModal = document.querySelector("#project-modal");
let currentLanguage = "en";
let modalTrigger = null;

function localizedProject(index) {
  const localized = translations[currentLanguage].projects?.[index];
  return localized ? { ...projects[index], ...localized } : projects[index];
}

function renderServices() {
  const localeServices = translations[currentLanguage].services || services;
  serviceList.innerHTML = localeServices
    .map(
      (service, index) => `
    <article class="service-group${index === 0 ? " is-open" : ""}">
      <h3><button class="service-heading" type="button" aria-expanded="${index === 0}" aria-controls="service-body-${index}">
        <span class="service-index mono">0${index + 1}</span><span class="service-name">${service.title}</span><span class="service-plus" aria-hidden="true">+</span>
      </button></h3>
      <div class="service-body" id="service-body-${index}" aria-hidden="${index !== 0}"><div class="service-body-inner"><p class="service-description">${service.description}</p><div class="service-tags">${service.items.map((item) => `<span class="service-tag">${item}</span>`).join("")}</div></div></div>
    </article>`,
    )
    .join("");
  serviceList.querySelectorAll(".service-heading").forEach((button) => {
    let pointerHover = false;
    const setExpanded = (expanded) => {
      button.setAttribute("aria-expanded", String(expanded));
      button.closest(".service-group").classList.toggle("is-open", expanded);
      button
        .closest(".service-group")
        .querySelector(".service-body")
        .setAttribute("aria-hidden", String(!expanded));
    };
    button.addEventListener("click", () => {
      if (pointerHover) setExpanded(true);
      else setExpanded(button.getAttribute("aria-expanded") !== "true");
    });
    button.addEventListener("focus", () => setExpanded(true));
    button
      .closest(".service-group")
      .addEventListener("pointerenter", (event) => {
        if (event.pointerType === "mouse") {
          pointerHover = true;
          setExpanded(true);
        }
      });
    button
      .closest(".service-group")
      .addEventListener("pointerleave", (event) => {
        if (event.pointerType === "mouse") {
          pointerHover = false;
          if (document.activeElement !== button) setExpanded(false);
        }
      });
  });
}

function renderProjects() {
  const copy = translations[currentLanguage];
  projectList.innerHTML = projects
    .map((base, index) => {
      const project = localizedProject(index);
      return `<article class="project-card">
      <button class="project-art ${base.art}" type="button" data-project-open="${index}" aria-label="${copy.viewDetails}: ${base.title}"><span class="art-shape" aria-hidden="true"></span><span class="art-label">${copy.artPlaceholder}</span></button>
      <div class="project-info"><span class="project-count mono">0${index + 1} / 0${projects.length} · ${copy.projectSample}</span><h3 class="project-title">${base.title}</h3>
      <p class="project-summary">${project.summary}</p><dl class="project-meta"><div><dt>${copy.year}</dt><dd>${project.year}</dd></div><div><dt>${copy.role}</dt><dd>${project.role}</dd></div><div><dt>${copy.stack}</dt><dd>${project.stack}</dd></div></dl>
      <button class="project-open" type="button" data-project-open="${index}">${copy.viewDetails} <span aria-hidden="true">↗</span></button></div></article>`;
    })
    .join("");
  projectList
    .querySelectorAll("[data-project-open]")
    .forEach((trigger) =>
      trigger.addEventListener("click", () =>
        openProject(Number(trigger.dataset.projectOpen), trigger),
      ),
    );
}

function openProject(index, trigger) {
  const project = localizedProject(index);
  const copy = translations[currentLanguage];
  if (!project) return;
  modalTrigger = trigger;
  const liveLink =
    !project.liveUrl || project.liveUrl === "#"
      ? ""
      : `<a href="${project.liveUrl}" target="_blank" rel="noreferrer">${copy.visitProject} ↗</a>`;
  const sourceLink =
    project.sourceUrl === "#"
      ? ""
      : `<a href="${project.sourceUrl}" target="_blank" rel="noreferrer">${copy.viewSource} ↗</a>`;
  projectModal.querySelector(".modal-content").innerHTML =
    `<span class="mono section-number">${copy.projectSample} / 0${index + 1}</span><h2 id="modal-title">${projects[index].title}</h2><p>${project.description}</p>
    <div class="modal-meta"><div><strong>${copy.year.toUpperCase()}</strong>${project.year}</div><div><strong>${copy.role.toUpperCase()}</strong>${project.role}</div><div><strong>${copy.stack.toUpperCase()}</strong>${project.stack}</div></div>
    <div class="modal-links">${liveLink}${sourceLink}</div>`;
  [
    document.querySelector(".topbar"),
    document.querySelector("main"),
    document.querySelector(".footer"),
    document.querySelector(".sound-toggle"),
    document.querySelector(".sound-credit"),
  ].forEach((element) => {
    element.inert = true;
  });
  projectModal.showModal();
  projectModal.querySelector(".modal-close").focus();
}

function closeProject() {
  [
    document.querySelector(".topbar"),
    document.querySelector("main"),
    document.querySelector(".footer"),
    document.querySelector(".sound-toggle"),
    document.querySelector(".sound-credit"),
  ].forEach((element) => {
    element.inert = false;
  });
  modalTrigger?.focus();
  modalTrigger = null;
}
projectModal
  .querySelector(".modal-close")
  .addEventListener("click", () => projectModal.close());
projectModal.addEventListener("close", closeProject);
projectModal.addEventListener("click", (event) => {
  if (event.target === projectModal) projectModal.close();
});
projectModal.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  const focusable = [
    ...projectModal.querySelectorAll("button:not(:disabled),a[href]"),
  ];
  const first = focusable[0];
  const last = focusable.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

let soundEnabled = false;
let audioController;
let soundLoading = false;

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(
    () => toast.classList.remove("is-visible"),
    3800,
  );
}

function updateSoundControl() {
  const copy = translations[currentLanguage];
  const button = document.querySelector("#sound-toggle");
  button.setAttribute("aria-pressed", String(soundEnabled));
  button.setAttribute(
    "aria-label",
    soundEnabled ? copy.soundOn : copy.soundOff,
  );
  button.querySelector("span").textContent = soundEnabled
    ? copy.soundOn
    : copy.soundOff;
}

async function setSoundEnabled(enabled) {
  if (!enabled) {
    audioController?.disable();
    soundEnabled = false;
    updateSoundControl();
    return;
  }
  if (soundLoading) return;
  soundLoading = true;
  const button = document.querySelector("#sound-toggle");
  button.disabled = true;
  button.querySelector("span").textContent =
    translations[currentLanguage].soundLoading;
  button.setAttribute("aria-label", translations[currentLanguage].soundLoading);
  try {
    const { createAudio } = await import("./audio.js");
    if (!audioController)
      audioController = createAudio((state) => {
        soundEnabled = state === "on";
        updateSoundControl();
        if (state === "unavailable")
          showToast(translations[currentLanguage].soundUnavailable);
      });
    await audioController.enable();
  } finally {
    soundLoading = false;
    button.disabled = false;
  }
}

function applyLanguage(language) {
  const copy = translations[language];
  if (!copy) return;
  clearWordReveal();
  currentLanguage = language;
  document.documentElement.lang = {
    en: "en",
    ml: "ml-IN",
    es: "es",
    hi: "hi-IN",
    fr: "fr",
  }[language];
  document.body.classList.add("language-changing");
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const value = copy[element.dataset.i18n];
    if (value) element.textContent = value;
  });
  document
    .querySelector("#language-select")
    .setAttribute("aria-label", copy.languageLabel);
  const menuButton = document.querySelector(".menu-toggle");
  menuButton.setAttribute(
    "aria-label",
    menuButton.getAttribute("aria-expanded") === "true"
      ? copy.menuClose
      : copy.menuOpen,
  );
  document
    .querySelector("#start-screen")
    .setAttribute("aria-label", copy.welcome);
  projectModal
    .querySelector(".modal-close")
    .setAttribute("aria-label", copy.closeProject);
  document.body.classList.remove("lang-ml", "lang-hi");
  if (language === "ml" || language === "hi")
    document.body.classList.add(`lang-${language}`);
  renderServices();
  renderProjects();
  const errors = [
    ["#name-error", "nameError"],
    ["#email-error", "emailError"],
    ["#message-error", "messageError"],
  ];
  errors.forEach(([selector, key]) => {
    const error = document.querySelector(selector);
    if (error.textContent) error.textContent = copy[key];
  });
  const status = document.querySelector("#form-status");
  if (status.dataset.state)
    status.textContent = copy[status.dataset.state] || "";
  updateSoundControl();
  createWordReveal();
  window.setTimeout(
    () => document.body.classList.remove("language-changing"),
    150,
  );
}

document
  .querySelector("#language-select")
  .addEventListener("change", (event) => applyLanguage(event.target.value));
document
  .querySelector("#sound-toggle")
  .addEventListener("click", () => setSoundEnabled(!soundEnabled));
window.addEventListener("portfolio:request-sound", () => setSoundEnabled(true));

const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
const contactFields = [
  {
    input: document.querySelector("#name"),
    error: document.querySelector("#name-error"),
    message: "nameError",
    isValid: (input) => input.value.trim().length >= 2,
  },
  {
    input: document.querySelector("#email"),
    error: document.querySelector("#email-error"),
    message: "emailError",
    isValid: (input) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim()),
  },
  {
    input: document.querySelector("#message"),
    error: document.querySelector("#message-error"),
    message: "messageError",
    isValid: (input) => input.value.trim().length >= 10,
  },
];

function validateField(field) {
  const valid = field.isValid(field.input);
  field.input.setAttribute("aria-invalid", String(!valid));
  field.error.textContent = valid
    ? ""
    : translations[currentLanguage][field.message];
  return valid;
}

contactFields.forEach((field) => {
  field.input.addEventListener("blur", () => {
    if (field.input.value.trim()) validateField(field);
  });
  field.input.addEventListener("input", () => {
    if (field.input.getAttribute("aria-invalid") === "true")
      validateField(field);
  });
});

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  formStatus.textContent = "";
  delete formStatus.dataset.state;
  const validity = contactFields.map(validateField);
  if (validity.some((valid) => !valid)) {
    contactFields[validity.findIndex((valid) => !valid)].input.focus();
    return;
  }
  if (contactForm.action.includes("REPLACE_ME")) {
    formStatus.dataset.state = "formSetup";
    formStatus.textContent = translations[currentLanguage].formSetup;
    return;
  }

  const submitButton = contactForm.querySelector('[type="submit"]');
  const submitText = submitButton.querySelector('[data-i18n="sendMessage"]');
  submitButton.disabled = true;
  submitText.textContent = translations[currentLanguage].sending;
  formStatus.dataset.state = "sending";
  formStatus.textContent = translations[currentLanguage].sending;
  try {
    const response = await fetch(contactForm.action, {
      method: "POST",
      body: new FormData(contactForm),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error("Contact submission failed");
    formStatus.dataset.state = "success";
    formStatus.textContent = translations[currentLanguage].success;
    contactForm.reset();
    contactFields.forEach(({ input }) => input.removeAttribute("aria-invalid"));
  } catch {
    formStatus.dataset.state = "formError";
    formStatus.textContent = translations[currentLanguage].formError;
  } finally {
    submitButton.disabled = false;
    submitText.textContent = translations[currentLanguage].sendMessage;
  }
});

const marqueeTrack = document.querySelector("#marquee-track");
marqueeTrack.innerHTML = [...technologies, ...technologies]
  .map(
    (name, index) =>
      `${index % technologies.length === 0 ? "" : '<i aria-hidden="true"></i>'}<span${index >= technologies.length ? ' aria-hidden="true"' : ""}>${name}</span>`,
  )
  .join("");

let splitReveal;
let revealTween;
const revealCopy = document.querySelector(".reveal-copy");
function clearWordReveal() {
  revealTween?.scrollTrigger?.kill();
  revealTween?.kill();
  splitReveal?.revert();
  splitReveal = null;
  revealTween = null;
  revealCopy?.querySelector(".sr-only")?.remove();
}

function createWordReveal() {
  if (prefersReducedMotion || !revealCopy) return;
  const fullText = revealCopy.textContent.trim();
  splitReveal = SplitText.create(revealCopy, {
    type: "words",
    wordsClass: "reveal-word",
    onSplit(self) {
      self.words.forEach((word) => {
        word.setAttribute("aria-hidden", "true");
      });
      const accessibleText = document.createElement("span");
      accessibleText.className = "sr-only";
      accessibleText.textContent = fullText;
      revealCopy.prepend(accessibleText);
      gsap.set(self.words, { opacity: 0.16 });
      revealTween = gsap.to(self.words, {
        opacity: 1,
        stagger: 0.04,
        ease: "none",
        scrollTrigger: {
          trigger: revealCopy,
          start: "top 78%",
          end: "bottom 38%",
          scrub: 0.8,
        },
      });
    },
  });
}
applyLanguage("en");

if (!prefersReducedMotion) {
  const marqueeAnimation = gsap.to(marqueeTrack, {
    xPercent: -50,
    duration: 28,
    ease: "none",
    repeat: -1,
    paused: false,
  });
  ScrollTrigger.create({
    trigger: ".skills-section",
    start: "top bottom",
    end: "bottom top",
    onUpdate: (self) => {
      const velocity = Math.min(
        2.6,
        0.75 + Math.abs(self.getVelocity()) / 1600,
      );
      gsap.to(marqueeAnimation, {
        timeScale: velocity,
        duration: 0.4,
        overwrite: true,
      });
    },
  });
}

if (!prefersReducedMotion && "WebGLRenderingContext" in window) {
  const hero = document.querySelector("#home");
  let sceneLoaded = false;
  const loadScene = () => {
    if (sceneLoaded) return;
    sceneLoaded = true;
    import("./hero-scene.js")
      .then(({ initHeroScene }) =>
        initHeroScene(document.querySelector("#hero-canvas")),
      )
      .catch(() =>
        document
          .querySelector(".hero-scene")
          ?.classList.add("scene-fallback-only"),
      );
  };
  const sceneObserver = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      sceneObserver.disconnect();
      if ("requestIdleCallback" in window)
        window.requestIdleCallback(loadScene, { timeout: 1800 });
      else window.setTimeout(loadScene, 350);
    },
    { rootMargin: "120px" },
  );
  sceneObserver.observe(hero);
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target || !lenis) return;
    event.preventDefault();
    lenis.scrollTo(target, { offset: -66 });
    history.replaceState(null, "", link.getAttribute("href"));
  });
});

document.querySelector(".menu-toggle")?.addEventListener("click", (event) => {
  const button = event.currentTarget;
  const open = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", String(!open));
  button.setAttribute(
    "aria-label",
    open
      ? translations[currentLanguage].menuOpen
      : translations[currentLanguage].menuClose,
  );
  document.querySelector(".main-nav")?.classList.toggle("is-open", !open);
  if (!open) document.querySelector(".main-nav a")?.focus();
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    const target = document.querySelector(link.getAttribute("href"));
    document.querySelector(".main-nav")?.classList.remove("is-open");
    const menuButton = document.querySelector(".menu-toggle");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute(
      "aria-label",
      translations[currentLanguage].menuOpen,
    );
    const heading = target?.querySelector("h1, h2") || target;
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  });
});

document.addEventListener("keydown", (event) => {
  const menuButton = document.querySelector(".menu-toggle");
  if (
    event.key !== "Escape" ||
    menuButton?.getAttribute("aria-expanded") !== "true"
  )
    return;
  document.querySelector(".main-nav")?.classList.remove("is-open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", translations[currentLanguage].menuOpen);
  menuButton.focus();
});


