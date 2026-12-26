// Central, easy-to-edit content and local photo assignments.
const CONFIG = {
  title: "Det første år",
  startAt: "2025-12-27T00:00:00+01:00", // Copenhagen time; update this if the exact time becomes known.
  storageKey: "det-foerste-aar-progress-v1",
  photoRoot: "assets/photos/",
  bowlingDurationMinutes: 120,
  welcomePhotos: [
    { image: "IMG_2903.jpg", alt: "Et billede af os sammen med en gave" },
    { image: "IMG_2164.jpg", alt: "Et tæt billede af os sammen" },
    { image: "IMG_2904.jpg", alt: "Et billede af os sammen" }
  ],
  chapters: [
    {
      title: "Hvor det hele begyndte",
      eyebrow: "Kapitel 01 · Begyndelsen",
      image: "02.jpg",
      caption: "Nogle historier begynder med et enkelt swipe.",
      intro: "En lille besked fra dengang. Hvert bogstav er rykket én plads frem i alfabetet.",
      prompt: "Hvad står der, når du flytter hvert bogstav én plads tilbage?",
      display: "U J O E F S",
      hint: "Prøv at flytte det første U tilbage til T. Resten følger samme mønster.",
      incorrect: "Ikke helt — prøv igen. Du skal nok finde sporet.",
      answer: ["tinder"],
      digit: "6",
      success: "Helt rigtigt. Vores historie begyndte dér. Dit første bonus-tal er A = 6.",
      placeholder: "Skriv ordet"
    },
    {
      title: "Datoen, der ændrede alt",
      eyebrow: "Kapitel 02 · Datoen",
      image: "06.jpg",
      caption: "En dato, der siden har fået sin helt egen betydning.",
      intro: "Vi blev kærester den 27. december 2025. Skriv dagen og måneden i DDMM-format, og læg cifrene sammen.",
      prompt: "Hvad bliver summen?",
      display: "27.12  →  2 + 7 + 1 + 2",
      hint: "Datoen er 27. december 2025. Tag kun dag og måned med i regnestykket.",
      incorrect: "Tæt på. Læg cifrene fra dag og måned sammen.",
      answer: ["12"],
      digit: "2",
      success: "Ja — 2 + 7 + 1 + 2 = 12. Dit bonus-tal B = 2.",
      placeholder: "Dit svar"
    },
    {
      title: "Endelig et ordentligt billede",
      eyebrow: "Kapitel 03 · Tålmodighed",
      image: "03.jpg",
      caption: "Det første ordentlige portræt. Ventetiden var det hele værd.",
      intro: "Du var ikke ligefrem nem at få foran kameraet. Men til sidst lykkedes det.",
      prompt: "Hvor mange dage havde vi været kærester, da jeg endelig fik lov til at tage et ordentligt billede af dig?",
      display: "",
      hint: "Det var den første dag i maj.",
      incorrect: "Ikke helt. Tæl dagene fra 27. december til den første maj.",
      answer: ["125", "125 dage"],
      digit: "7",
      success: "125 dage skulle der gå. Men det var ventetiden værd. Dit bonus-tal C = 7.",
      placeholder: "Antal dage"
    },
    {
      title: "Den vej, hun tog for mig",
      eyebrow: "Kapitel 04 · Omsorg",
      image: "04.jpg",
      caption: "Nogle gange viser kærlighed sig i, at man bare er der.",
      intro: "Da jeg ikke måtte køre på grund af epilepsi, var du klar til at tage mig med — og turde kæmpe dig igennem alt det, der fulgte med. Du har kørt mig mange steder hen og ventet med at køre hjem, så jeg kunne komme sikkert derfra.",
      prompt: "Hvilken læreplads hentede du mig fra, da du skulle køre mig hjem?",
      display: "",
      hint: "Tænk på min læreplads i Sønderjylland.",
      incorrect: "Ikke helt — tænk på min læreplads i Sønderjylland.",
      answer: ["fgu sønderjylland"],
      answerKeywords: ["fgu", "sønderjylland"],
      digit: "7",
      success: "Præcis — fra min læreplads på FGU Sønderjylland. Og du gjorde så meget mere end det. Du tog dig af mig, holdt af mig og var der, når jeg havde brug for det. Dit bonus-tal D = 7.",
      placeholder: "Stedet"
    },
    {
      title: "Den hemmelige besked",
      eyebrow: "Kapitel 05 · Mellem linjerne",
      image: "05.jpg",
      caption: "Et lille spor gemmer sig lige foran øjnene.",
      intro: "Læs begyndelsesbogstavet på hver linje. Hvilket ord gemmer sig?",
      prompt: "",
      display: "Fire øjne mødes.<br>Ingen ord behøves.<br>Ro i et øjeblik.<br>Et minde bliver til.",
      hint: "Se på det allerførste bogstav i hver linje.",
      incorrect: "Læs begyndelsesbogstaverne på de fire linjer.",
      answer: ["fire"],
      digit: "4",
      success: "FIRE — godt set. Dit bonus-tal E = 4.",
      placeholder: "Det skjulte ord"
    },
    {
      title: "Noget at bygge sammen",
      eyebrow: "Kapitel 06 · Vores ting",
      image: "12.jpg",
      caption: "Nogle ting bliver endnu sjovere, når de er vores.",
      intro: "Det første LEGO-sæt, du gav mig, mens vi var kærester, blev starten på noget, vi nu deler.",
      prompt: "Hvilket LEGO-sæt gav du mig som det første, efter vi blev kærester?",
      display: "",
      hint: "Tænk på Batmobilen fra The Batman (2022).",
      incorrect: "Ikke helt — tænk på LEGO-Batmobilen fra The Batman.",
      answer: ["batmobilen fra the batman kathrine", "lego batmobilen"],
      answerKeywords: ["batmobil", "batman"],
      digit: "",
      success: "Ja — LEGO Batmobilen fra The Batman (2022). Du gav den til mig, og sådan begyndte vores fælles byggeglæde.",
      placeholder: "Dit svar"
    }
  ],
  lockCode: "271225",
  collagePhotos: ["14.jpg", "05.jpg", "10.jpg"]
};

const app = document.querySelector("#app");
const themeStorageKey = "det-foerste-aar-theme-v1";
const initialState = () => ({ screen: "welcome", chapter: 0, digits: {}, completed: false, giftDate: "", giftTime: "" });
let state = loadState();
let feedbackText = "";
let feedbackCorrect = false;
let hintOpen = false;

function loadTheme() {
  try {
    const theme = localStorage.getItem(themeStorageKey);
    return theme === "light" || theme === "dark" ? theme : "";
  } catch (error) {
    console.warn("Kunne ikke indlæse temaindstillingen.", error);
    return "";
  }
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === "light" ? "#f7f2eb" : "#100d12";
}

function saveTheme(theme) {
  try {
    localStorage.setItem(themeStorageKey, theme);
  } catch (error) {
    console.warn("Kunne ikke gemme temaindstillingen i denne browser.", error);
  }
}

let selectedTheme = loadTheme();

function chooseTheme(theme) {
  selectedTheme = theme;
  applyTheme(theme);
  saveTheme(theme);
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(CONFIG.storageKey));
    if (!saved || typeof saved !== "object") return initialState();
    const chapter = Number.isInteger(saved.chapter) ? Math.min(Math.max(saved.chapter, 0), CONFIG.chapters.length) : 0;
    const digits = saved.digits && typeof saved.digits === "object" ? saved.digits : {};
    const wasCompleted = Boolean(saved.completed);
    const completed = wasCompleted && saved.lockCode === CONFIG.lockCode;
    const giftDate = readStoredGiftDate(saved.giftDate);
    const giftTime = readStoredGiftTime(saved.giftTime);
    if (completed) return { screen: "gift", chapter: CONFIG.chapters.length, digits, completed: true, giftDate, giftTime };
    if (wasCompleted) return { screen: "lock", chapter: CONFIG.chapters.length, digits, completed: false, giftDate, giftTime };
    const legacyLock = saved.screen === "lock" && chapter === 5;
    const screen = legacyLock ? "chapter" : ["welcome", "chapter", "lock"].includes(saved.screen) ? saved.screen : "welcome";
    return { screen, chapter, digits, completed: false, giftDate, giftTime };
  } catch (error) {
    console.warn("Kunne ikke indlæse gemt fremgang.", error);
    return initialState();
  }
}

function saveState() {
  try {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(state));
    return true;
  } catch (error) {
    console.warn("Kunne ikke gemme fremgang i denne browser.", error);
    return false;
  }
}

function readStoredGiftDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";
  const parsed = new Date(`${value}T12:00:00Z`);
  return Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== value ? "" : value;
}

function readStoredGiftTime(value) {
  return typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value) ? value : "";
}

function copenhagenDateString(date = new Date()) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Copenhagen",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(date).map(({ type, value }) => [type, value])
  );
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function formatGiftDate(value) {
  return new Intl.DateTimeFormat("da-DK", {
    dateStyle: "long",
    timeZone: "Europe/Copenhagen"
  }).format(new Date(`${value}T12:00:00Z`));
}

function calendarDateTime(value, time, additionalMinutes = 0) {
  const [year, month, day] = value.split("-").map(Number);
  const [hours, minutes] = time.split(":").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day, hours, minutes + additionalMinutes));
  const pad = (part) => String(part).padStart(2, "0");
  return `${date.getUTCFullYear()}${pad(date.getUTCMonth() + 1)}${pad(date.getUTCDate())}T${pad(date.getUTCHours())}${pad(date.getUTCMinutes())}00`;
}

function googleCalendarUrl(date, time) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: "Bowlingdate sammen",
    dates: `${calendarDateTime(date, time)}/${calendarDateTime(date, time, CONFIG.bowlingDurationMinutes)}`,
    details: "En bowlingoplevelse for os to.",
    ctz: "Europe/Copenhagen"
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

function safePhoto(name) {
  return `${CONFIG.photoRoot}${name}`;
}

function imageMarkup(name, className = "visual-image", alt = "Et personligt billede fra vores første år") {
  return `<img class="${className}" src="${safePhoto(name)}" alt="${alt}" data-photo>`;
}

function photoFallback() {
  return `<div class="photo-fallback" data-photo-fallback hidden>Her kommer et af vores egne billeder.<br><span style="font: 11px var(--sans); letter-spacing: .06em">Læg billederne i assets/photos — se README</span></div>`;
}

function welcomeGalleryMarkup() {
  const photos = CONFIG.welcomePhotos.map(({ image, alt }) => `
    <div class="collage-item">${imageMarkup(image, "", alt)}<span aria-hidden="true">✦</span></div>
  `).join("");
  return `<div class="collage welcome-gallery" role="group" aria-label="Billedgalleri fra vores første år">${photos}</div>`;
}

function digitsTrackerMarkup() {
  const slots = Array.from({ length: 5 }, (_, index) => {
    const label = String.fromCharCode(65 + index);
    const storedDigit = state.digits[label];
    const digit = typeof storedDigit === "string" && /^\d$/.test(storedDigit) ? storedDigit : "";
    return `<span class="digit-slot${digit ? " is-found" : ""}" aria-label="Bonus-tal ${label}: ${digit || "ikke fundet"}"><span class="digit-slot-label">${label}</span><strong class="digit-slot-value">${digit || "—"}</strong></span>`;
  }).join("");
  return `<section class="digits-tracker" aria-label="Bonus-tal fra kapitlerne"><p class="digits-tracker-title">Bonus-tal fra kapitlerne</p><div class="digit-slots">${slots}</div></section>`;
}

function viewFrame({ image, gallery, caption, eyebrow, progress, content, footer = true, showDigits = false }) {
  return `
    <section class="experience">
      <aside class="visual-side">
        ${gallery || (image ? imageMarkup(image) : "")}
        ${gallery ? "" : photoFallback()}
        <div class="visual-caption">
          <p class="eyebrow">${eyebrow}</p>
          <p>${caption}</p>
        </div>
      </aside>
      <section class="content-side">
        <header class="topbar">
          <span class="brand">${CONFIG.title}</span>
          <span class="chapter-label">${progress.label}</span>
        </header>
        <div class="progress-track" role="progressbar" aria-label="Spillets fremgang" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progress.value}">
          <span class="progress-value" style="width:${progress.value}%"></span>
        </div>
        <div class="chapter-content">${content}</div>
        ${showDigits ? digitsTrackerMarkup() : ""}
        ${footer ? `<footer class="chapter-footer"><span>Ingen tidspres. Tag dig god tid.</span><div class="footer-actions"><button class="text-button reset-button" type="button" data-action="reset">Nulstil spillet</button></div></footer>` : ""}
      </section>
    </section>
  `;
}

function renderWelcome() {
  const gallery = welcomeGalleryMarkup();
  const content = `
    <p class="eyebrow">Til Kathrine · 27. december 2026</p>
    <h1>Det første år</h1>
    <p class="lead">For et år siden begyndte vores historie. Siden da har vi skabt minder, grinet sammen og oplevet en masse.<br><br>Men hvor godt husker du egentlig vores første år?</p>
    <fieldset class="theme-choice">
      <legend>Vil du have light mode eller dark mode?</legend>
      <div class="theme-options">
        <label class="theme-option${selectedTheme === "light" ? " is-selected" : ""}">
          <input type="radio" name="theme-choice" value="light" ${selectedTheme === "light" ? "checked" : ""}>
          <span>Light mode</span>
        </label>
        <label class="theme-option${selectedTheme === "dark" ? " is-selected" : ""}">
          <input type="radio" name="theme-choice" value="dark" ${selectedTheme === "dark" ? "checked" : ""}>
          <span>Dark mode</span>
        </label>
      </div>
      <p class="theme-choice-hint">${selectedTheme ? "Temaet låses, når du starter spillet." : "Vælg et tema for at begynde."}</p>
    </fieldset>
    <section class="timer-block" aria-label="Tid sammen">
      <p class="timer-title">Så længe har vi været os.</p>
      <div class="timer" id="timer">
        <div class="timer-item"><span class="timer-number" data-time="days">—</span><span class="timer-unit">Dage</span></div>
        <div class="timer-item"><span class="timer-number" data-time="hours">—</span><span class="timer-unit">Timer</span></div>
        <div class="timer-item"><span class="timer-number" data-time="minutes">—</span><span class="timer-unit">Minutter</span></div>
        <div class="timer-item"><span class="timer-number" data-time="seconds">—</span><span class="timer-unit">Sekunder</span></div>
      </div>
    </section>
    <div class="action-row"><button class="button" type="button" data-action="begin" ${selectedTheme ? "" : "disabled"}>${state.chapter > 0 ? "Fortsæt rejsen" : "Begynd rejsen"}</button></div>
  `;
  app.innerHTML = viewFrame({
    gallery,
    caption: "Et år siden begyndelsen.<br>Hele historien er stadig vores.",
    eyebrow: "Et lille eventyr for os to",
    progress: { label: state.chapter > 0 ? "Rejsen venter" : "Puggi + Basse", value: 0 },
    content,
    footer: true
  });
  updateTimer();
  window.clearInterval(window.timerInterval);
  window.timerInterval = window.setInterval(updateTimer, 1000);
  bindCommon();
}

function updateTimer() {
  const timer = document.querySelector("#timer");
  if (!timer) return;
  const elapsed = Math.max(0, Date.now() - new Date(CONFIG.startAt).getTime());
  const totalSeconds = Math.floor(elapsed / 1000);
  const values = {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60
  };
  Object.entries(values).forEach(([unit, value]) => {
    const node = timer.querySelector(`[data-time="${unit}"]`);
    if (node) node.textContent = unit === "days" ? String(value) : String(value).padStart(2, "0");
  });
}

function renderChapter() {
  const chapter = CONFIG.chapters[state.chapter];
  if (!chapter) {
    state.screen = "lock";
    saveState();
    renderLock();
    return;
  }
  const content = `
    <p class="eyebrow">${chapter.eyebrow}</p>
    <h2>${chapter.title}</h2>
    <p class="body-copy">${chapter.intro}</p>
    ${chapter.display ? `<div class="${state.chapter === 4 ? "poem-box" : "cipher-box"}">${chapter.display}</div>` : ""}
    ${chapter.prompt ? `<p class="prompt">${chapter.prompt}</p>` : ""}
    <form class="answer-form" id="answer-form">
      <label class="answer-label" for="answer">${state.chapter === 1 ? "Skriv summen" : "Dit svar"}</label>
      <div class="answer-row">
        <input class="answer-input" id="answer" name="answer" type="text" autocomplete="off" placeholder="${feedbackCorrect ? "Svar godkendt" : chapter.placeholder}" aria-describedby="answer-feedback" ${feedbackCorrect ? "disabled" : "required"}>
        <button class="button answer-submit" type="${feedbackCorrect ? "button" : "submit"}" ${feedbackCorrect ? "disabled" : ""}>${feedbackCorrect ? "Godkendt ✓" : "Svar"}</button>
      </div>
      <p class="feedback${feedbackCorrect ? " is-correct" : ""}" id="answer-feedback" role="status" aria-live="polite">${feedbackCorrect ? `<span class="correct-mark" aria-hidden="true">✓</span><span class="feedback-copy"><strong>Rigtigt svar!</strong>${feedbackText}</span>` : feedbackText}</p>
    </form>
    <div class="action-row">
      <button class="text-button" type="button" data-action="hint">${hintOpen ? "Skjul ledetråd" : "Åbn ledetråd"}</button>
      ${feedbackCorrect ? `<button class="button" type="button" data-action="next">Fortsæt</button>` : ""}
    </div>
    <div class="hint-box" ${hintOpen ? "" : "hidden"}>${chapter.hint}</div>
  `;
  app.innerHTML = viewFrame({
    image: chapter.image,
    caption: chapter.caption,
    eyebrow: "Et minde ad gangen",
    showDigits: true,
    progress: {
      label: `${String(state.chapter + 1).padStart(2, "0")} / ${String(CONFIG.chapters.length + 1).padStart(2, "0")}`,
      value: Math.round((state.chapter / (CONFIG.chapters.length + 1)) * 100)
    },
    content
  });
  bindCommon();
  document.querySelector("#answer-form").addEventListener("submit", (event) => {
    event.preventDefault();
    checkAnswer(document.querySelector("#answer").value);
  });
  if (feedbackCorrect) document.querySelector('[data-action="next"]')?.focus({ preventScroll: true });
  else document.querySelector("#answer").focus({ preventScroll: true });
}

function normalizeAnswer(value) {
  return value.trim().toLocaleLowerCase("da").replace(/[.!?,\s]/g, "");
}

function checkAnswer(value) {
  const chapter = CONFIG.chapters[state.chapter];
  const normalized = normalizeAnswer(value);
  const correct = chapter.answer.some((answer) => normalizeAnswer(answer) === normalized)
    || (chapter.answerKeywords && chapter.answerKeywords.every((keyword) => normalized.includes(normalizeAnswer(keyword))));
  if (correct) {
    feedbackText = chapter.success;
    feedbackCorrect = true;
    if (chapter.digit) state.digits[String.fromCharCode(65 + state.chapter)] = chapter.digit;
    saveState();
  } else {
    feedbackText = chapter.incorrect;
    feedbackCorrect = false;
  }
  renderChapter();
}

function renderLock() {
  const content = `
    <p class="eyebrow">Kapitel 07 · Den sidste lås</p>
    <h2>En dato, der<br>blev vores.</h2>
    <p class="body-copy">Hvornår blev vi kærester? Skriv dag, måned og år i DDMMÅÅ-format — datoen har du mødt tidligere i spillet.</p>
    <form class="answer-form" id="lock-form">
      <label class="answer-label" for="lock-0">Vores årsdag · DDMMÅÅ</label>
      <div class="lock-fields" role="group" aria-label="${CONFIG.lockCode.length} cifre til datoen">
        ${Array.from({ length: CONFIG.lockCode.length }, (_, i) => `<input class="lock-input" id="lock-${i}" type="text" inputmode="numeric" pattern="[0-9]*" maxlength="1" aria-label="Ciffer ${i + 1}" autocomplete="off" required>`).join("")}
      </div>
      <p class="feedback" id="lock-feedback" aria-live="polite"></p>
      <p class="lock-note">Husk datoen, der startede vores historie. Du kan prøve så mange gange, du vil.</p>
      <div class="action-row"><button class="button" type="submit">Lås op</button></div>
    </form>
  `;
  app.innerHTML = viewFrame({
    image: "11.jpg",
    caption: "En særlig dato. Én sidste lås.",
    eyebrow: "Nu samles historien",
    progress: {
      label: `${String(CONFIG.chapters.length + 1).padStart(2, "0")} / ${String(CONFIG.chapters.length + 1).padStart(2, "0")}`,
      value: Math.round((CONFIG.chapters.length / (CONFIG.chapters.length + 1)) * 100)
    },
    content
  });
  bindCommon();
  const fields = [...document.querySelectorAll(".lock-input")];
  fields.forEach((field, index) => {
    field.value = "";
    field.addEventListener("input", () => {
      field.value = field.value.replace(/\D/g, "").slice(0, 1);
      if (field.value && index < fields.length - 1) fields[index + 1].focus();
    });
    field.addEventListener("keydown", (event) => {
      if (event.key === "Backspace" && !field.value && index > 0) fields[index - 1].focus();
      if (event.key === "ArrowLeft" && index > 0) fields[index - 1].focus();
      if (event.key === "ArrowRight" && index < fields.length - 1) fields[index + 1].focus();
    });
    field.addEventListener("paste", (event) => {
      const pasted = event.clipboardData?.getData("text").replace(/\D/g, "").slice(0, fields.length);
      if (!pasted) return;
      event.preventDefault();
      [...pasted].forEach((digit, i) => { if (fields[i]) fields[i].value = digit; });
      fields[Math.min(pasted.length, fields.length - 1)].focus();
    });
  });
  document.querySelector("#lock-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const code = fields.map((field) => field.value).join("");
    if (code === CONFIG.lockCode) {
      state = {
        screen: "gift",
        chapter: CONFIG.chapters.length,
        digits: state.digits,
        completed: true,
        lockCode: CONFIG.lockCode,
        giftDate: state.giftDate || "",
        giftTime: state.giftTime || ""
      };
      saveState();
      renderGift();
    } else {
      const message = document.querySelector("#lock-feedback");
      message.textContent = "Den dato passer ikke endnu. Tænk på vores årsdag tidligere i spillet.";
      fields.forEach((field) => { field.classList.remove("shake"); void field.offsetWidth; field.classList.add("shake"); });
      fields[0].focus();
    }
  });
  fields[0].focus({ preventScroll: true });
}

function renderGift() {
  window.clearInterval(window.timerInterval);
  const chosenMoment = state.giftDate && state.giftTime
    ? `Valgt: ${formatGiftDate(state.giftDate)} kl. ${state.giftTime}.`
    : state.giftDate
      ? `Datoen ${formatGiftDate(state.giftDate)} er gemt. Vælg også et tidspunkt.`
      : "Dit valg gemmes i denne browser, så vi kan aftale detaljerne sammen.";
  const collage = CONFIG.collagePhotos.map((name, i) => `
    <div class="collage-item">${imageMarkup(name, "", name === "14.jpg" ? "Kathrine med et hvidt tøjdyr" : `Et personligt minde ${i + 1}`)}<span aria-hidden="true">✦</span></div>
  `).join("");
  const content = `
    <p class="eyebrow">Til Kathrine · 27. december 2026</p>
    <h1 style="font-size:clamp(38px,4vw,55px)">Et år fyldt<br>med minder.</h1>
    <p class="body-copy gift-intro">Og selvom vi allerede har oplevet en masse sammen, er der stadig mange minder, vi mangler at skabe.<br><br>Derfor er din gave ikke bare en ting.<br><br>Det er endnu en oplevelse sammen med mig.</p>
    <section class="closing-letter" aria-label="Et brev til Puggi">
      <p class="closing-greeting"><strong>Kære Puggi ❤️</strong></p>
      <p>Tak for et helt år, hvor du har været min fantastiske kæreste, både på godt og ondt.</p>
      <p>Vi har oplevet så meget sammen, og det er helt vildt at tænke på, hvor mange minder vi allerede har skabt på bare ét år.</p>
      <p>Jeg sætter virkelig pris på alt det, du gør for mig. Du giver mig lyst til at være den bedste version af mig selv, samtidig med at jeg ved, at jeg aldrig behøver at være andet end mig selv sammen med dig.</p>
      <p>Jeg glæder mig til alle de oplevelser, grin, hyggelige stunder og små øjeblikke, vi stadig har til gode. For det her er forhåbentlig kun begyndelsen på mange fantastiske år sammen.</p>
      <p>Tak, fordi du er dig. Tak, fordi du er min, og tak for vores første år sammen.</p>
      <p>Jeg elsker dig rigtig højt.</p>
      <p class="closing-emphasis"><strong>(Og ja, jeg elsker dig MEST!) ❤️</strong></p>
      <p class="closing-signature">Kærlig hilsen<br>Din Basse</p>
    </section>
    <div class="action-row"><button class="button" id="reveal-gift" type="button" aria-controls="gift-details">Se din gave</button></div>
    <div id="gift-details" hidden>
      <section class="gift-reveal">
        <p class="eyebrow">Vores næste lille eventyr</p>
        <h2 id="gift-reveal-title" tabindex="-1">Vi skal på<br>bowlingdate!</h2>
        <p class="gift-value">En bowlingoplevelse for os to · værdi 300 kr.</p>
      </section>
      <div class="collage" aria-label="Billeder fra vores første år">${collage}</div>
      <section class="date-choice">
        <p class="eyebrow">Vores næste minde</p>
        <h3>Hvornår passer det dig?</h3>
        <p class="body-copy">Vælg en dag og et tidspunkt, der passer dig til vores bowlingdate.</p>
        <form class="date-form" id="gift-date-form">
          <div class="date-time-fields">
            <label class="appointment-field" for="gift-date">Dato
              <input class="answer-input" id="gift-date" name="gift-date" type="date" min="${copenhagenDateString()}" value="${state.giftDate}" required>
            </label>
            <label class="appointment-field" for="gift-time">Tidspunkt
              <input class="answer-input" id="gift-time" name="gift-time" type="time" value="${state.giftTime}" required>
            </label>
          </div>
          <div class="action-row"><button class="button" type="submit">${state.giftDate && state.giftTime ? "Opdatér og åbn Kalender" : "Gem og åbn Kalender"}</button></div>
          <p class="feedback${state.giftDate && state.giftTime ? " is-correct" : ""}" id="gift-date-feedback" aria-live="polite">${chosenMoment}</p>
          <p class="calendar-note">Google Kalender åbner med aftalen udfyldt. Tryk <strong>Gem</strong> derinde for at tilføje den.</p>
          <a class="calendar-link" id="calendar-link" href="${state.giftDate && state.giftTime ? googleCalendarUrl(state.giftDate, state.giftTime) : ""}" target="_blank" rel="noopener" ${state.giftDate && state.giftTime ? "" : "hidden"}>Åbn aftalen i Google Kalender →</a>
        </form>
      </section>
    </div>
  `;
  app.innerHTML = viewFrame({
    image: "13.jpg",
    caption: "Et år fyldt med øjeblikke, jeg gemmer i hjertet.",
    eyebrow: "Et nyt kapitel begynder",
    progress: { label: "Historien fortsætter", value: 100 },
    content,
    footer: true
  });
  document.querySelector("#reveal-gift").addEventListener("click", (event) => {
    document.querySelector("#gift-details").hidden = false;
    event.currentTarget.remove();
    document.querySelector("#gift-reveal-title").focus();
  });
  document.querySelector("#gift-date-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const chosen = readStoredGiftDate(document.querySelector("#gift-date").value);
    const chosenTime = readStoredGiftTime(document.querySelector("#gift-time").value);
    if (!chosen || !chosenTime) {
      document.querySelector("#gift-date-feedback").textContent = "Vælg både en gyldig dato og et tidspunkt.";
      return;
    }
    state.giftDate = chosen;
    state.giftTime = chosenTime;
    const savedLocally = saveState();
    const feedback = document.querySelector("#gift-date-feedback");
    const calendarUrl = googleCalendarUrl(chosen, chosenTime);
    const calendarLink = document.querySelector("#calendar-link");
    calendarLink.href = calendarUrl;
    calendarLink.hidden = false;
    window.open(calendarUrl, "_blank", "noopener,noreferrer");
    feedback.textContent = savedLocally
      ? `Valgt: ${formatGiftDate(chosen)} kl. ${chosenTime}. Gem aftalen i Google Kalender; hvis fanen ikke åbner, brug linket nedenunder.`
      : `Valget kunne ikke gemmes i browseren. Gem aftalen i Google Kalender, eller brug linket nedenunder.`;
    feedback.classList.add("is-correct");
    document.querySelector("#gift-date-form button[type='submit']").textContent = "Opdatér og åbn Kalender";
  });
  bindPhotoFallbacks();
  bindCommon();
}

function bindPhotoFallbacks() {
  document.querySelectorAll("img[data-photo]").forEach((image) => {
    image.addEventListener("error", () => {
      image.classList.add("is-hidden");
      const fallback = image.closest(".visual-side")?.querySelector("[data-photo-fallback]");
      if (fallback) fallback.hidden = false;
    }, { once: true });
  });
}

function bindCommon() {
  bindPhotoFallbacks();
  document.querySelectorAll('input[name="theme-choice"]').forEach((input) => input.addEventListener("change", (event) => {
    chooseTheme(event.currentTarget.value);
    document.querySelectorAll(".theme-option").forEach((option) => {
      option.classList.toggle("is-selected", option.querySelector("input").checked);
    });
    document.querySelector(".theme-choice-hint").textContent = "Temaet låses, når du starter spillet.";
    document.querySelector('[data-action="begin"]').disabled = false;
  }));
  document.querySelectorAll('[data-action="begin"]').forEach((button) => button.addEventListener("click", () => {
    window.clearInterval(window.timerInterval);
    state.screen = "chapter";
    feedbackText = "";
    feedbackCorrect = false;
    saveState();
    renderChapter();
  }));
  document.querySelectorAll('[data-action="hint"]').forEach((button) => button.addEventListener("click", () => {
    hintOpen = !hintOpen;
    renderChapter();
    document.querySelector('[data-action="hint"]')?.focus({ preventScroll: true });
  }));
  document.querySelectorAll('[data-action="next"]').forEach((button) => button.addEventListener("click", () => {
    state.chapter += 1;
    feedbackText = "";
    feedbackCorrect = false;
    hintOpen = false;
    if (state.chapter >= CONFIG.chapters.length) {
      state.screen = "lock";
      saveState();
      renderLock();
    } else {
      saveState();
      renderChapter();
    }
  }));
  document.querySelectorAll('[data-action="reset"]').forEach((button) => button.addEventListener("click", showResetDialog));
}

function showResetDialog() {
  if (document.querySelector(".restart-confirm")) return;
  const dialog = document.createElement("div");
  dialog.className = "restart-confirm";
  dialog.innerHTML = `
    <section class="confirm-panel" role="dialog" aria-modal="true" aria-labelledby="reset-title">
      <p class="eyebrow">Begynd forfra</p>
      <h3 id="reset-title">Nulstil rejsen?</h3>
      <p>Din gemte fremgang og de fundne cifre bliver slettet fra denne browser.</p>
      <div class="action-row">
        <button class="button" type="button" data-confirm-reset>Ja, nulstil</button>
        <button class="button button-secondary" type="button" data-cancel-reset>Behold fremgang</button>
      </div>
    </section>`;
  document.body.append(dialog);
  dialog.querySelector("[data-confirm-reset]").addEventListener("click", () => {
    localStorage.removeItem(CONFIG.storageKey);
    state = initialState();
    feedbackText = "";
    feedbackCorrect = false;
    hintOpen = false;
    dialog.remove();
    renderWelcome();
  });
  dialog.querySelector("[data-cancel-reset]").addEventListener("click", () => dialog.remove());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") dialog.remove();
  });
  dialog.querySelector("[data-cancel-reset]").focus();
}

function render() {
  if (state.completed || state.screen === "gift") renderGift();
  else if (state.screen === "lock" || state.chapter >= CONFIG.chapters.length) renderLock();
  else if (state.screen === "chapter") renderChapter();
  else renderWelcome();
}

applyTheme(selectedTheme || "dark");
render();
