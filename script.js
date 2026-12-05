/* =====================================================================
   SUNRISE NURSERY & KG SCHOOL — INTERACTIONS
   Plain JavaScript + DOM manipulation. No libraries.

   Contents
   1. Editable content (contacts, programmes, notices, panels)
   2. Page elements
   3. Helpers
   4. Moving between the two scenes (exterior <-> reception)
   5. Information panel (open, fill, close)
   6. Building cards from the content lists
   7. WhatsApp enquiry form
   8. Little extras (clock, bunting, greeting)
   9. Event listeners
   ===================================================================== */

"use strict";


/* ---------------------------------------------------------------------
   1. EDITABLE CONTENT
   Change school details here and the whole website updates.
   --------------------------------------------------------------------- */

// The two enquiry numbers. "whatsapp" uses the international format (91 = India).
const CONTACTS = {
  early: {
    programmes: "Pre-Nursery & Nursery",
    phone: "9538270752",
    whatsapp: "919538270752",
    message: "Hello Sunrise Nursery & KG School! I would like to know more about admission to Pre-Nursery / Nursery for my child."
  },
  kg: {
    programmes: "LKG & UKG",
    phone: "9448823020",
    whatsapp: "919448823020",
    message: "Hello Sunrise Nursery & KG School! I would like to know more about admission to LKG / UKG for my child."
  }
};

// The four programmes. "contact" says which number above handles enquiries.
// NOTE: the fee period (monthly / termly / yearly) is not confirmed yet,
// so the fee is shown only as a neutral "Fee amount".
const PROGRAMMES = [
  {
    name: "Pre-Nursery",
    ageTag: "Age 2+",
    eligibility: "Children beyond 2 years, up to about 2 years and 10 months",
    duration: "1 academic year",
    fee: "₹10,000",
    contact: "early",
    colour: "pink"
  },
  {
    name: "Nursery",
    ageTag: "Age 3+",
    eligibility: "Children who are above 3 years",
    duration: "1 academic year",
    fee: "₹10,000",
    contact: "early",
    colour: "yellow"
  },
  {
    name: "Lower Kindergarten (LKG)",
    ageTag: "Age 4+",
    eligibility: "Children who have completed 4 years",
    duration: "1 academic year",
    fee: "₹12,000",
    contact: "kg",
    colour: "sage"
  },
  {
    name: "Upper Kindergarten (UKG)",
    ageTag: "Age 5+",
    eligibility: "Children who have completed 5 years",
    duration: "1 academic year",
    fee: "₹12,000",
    contact: "kg",
    colour: "blue"
  }
];

// Notes pinned on the notice board. No dates are invented: each shows "to be announced".
const NOTICES = [
  { title: "Colour Days", text: "Red Day, Yellow Day and more — mornings filled with one happy colour.", colour: "#F8C9C4", pin: "#C9524F" },
  { title: "Milk Day", text: "A special day all about milk and good habits.", colour: "#EEF5FA", pin: "#6F98B6" },
  { title: "Festivals", text: "Celebrating festivals together, with all their colour and joy.", colour: "#FBE7A6", pin: "#E38C8C" },
  { title: "National Celebrations", text: "National days, and days remembering great national personalities and freedom fighters.", colour: "#D3E2C3", pin: "#E2A23B" },
  { title: "Annual Day", text: "A day for our children to shine, with their families cheering them on.", colour: "#E9E0F2", pin: "#8AA67C" },
  { title: "Sports Day", text: "Little races, big smiles and plenty of cheering.", colour: "#FBE3D1", pin: "#86AFCB" },
  { title: "Field Trips", text: "Small outings to see and understand the world beyond the classroom.", colour: "#D3E2C3", pin: "#C9B6DD" },
  { title: "Parent Meetings", text: "Time to talk together about how your child is learning and growing.", colour: "#DCEAF3", pin: "#E38C8C" },
  { title: "Monthly Calendar", text: "Each month's themes, activities and special days.", colour: "#FFF8E6", pin: "#8AA67C" },
  { title: "Holiday List", text: "School holidays for the academic year (June to March).", colour: "#F6DAD7", pin: "#E2A23B" }
];

// Every panel: which <template> it uses, its small heading, title and colour.
const PANELS = {
  welcome:    { template: "tpl-welcome",    kicker: "The welcome desk",        title: "Welcome to Sunrise",                         accent: "yellow" },
  notices:    { template: "tpl-notices",    kicker: "The notice board",        title: "Notices & Happenings",                       accent: "sage" },
  story:      { template: "tpl-story",      kicker: "From the bookshelf",      title: "Our Story: A Little Dream That Grew With Love", accent: "pink" },
  activities: { template: "tpl-activities", kicker: "The children's artwork wall", title: "Learning Through Play",                  accent: "lavender" },
  admissions: { template: "tpl-admissions", kicker: "Ding! The reception bell", title: "Admissions",                                accent: "yellow" },
  programmes: { template: "tpl-programmes", kicker: "Learn · Play · Grow",     title: "Our Programmes",                             accent: "blue" },
  facilities: { template: "tpl-facilities", kicker: "Around the school",       title: "Our Facilities",                             accent: "sage" },
  team:       { template: "tpl-team",       kicker: "The people at Sunrise",   title: "Our Team",                                   accent: "peach" },
  faq:        { template: "tpl-faq",        kicker: "Parent corner",           title: "Parent FAQ",                                 accent: "lavender" },
  contact:    { template: "tpl-contact",    kicker: "We'd love to hear from you", title: "Contact Us",                              accent: "sage" }
};


/* ---------------------------------------------------------------------
   2. PAGE ELEMENTS
   --------------------------------------------------------------------- */
const exterior = document.getElementById("exterior");
const reception = document.getElementById("reception");
const exteriorWorld = document.querySelector(".exterior-world");
const schoolDoor = document.getElementById("school-door");
const schoolGate = document.getElementById("school-gate");
const veil = document.querySelector(".veil");
const receptionTitle = document.getElementById("reception-title");

const panel = document.getElementById("info-panel");
const panelKicker = document.getElementById("panel-kicker");
const panelTitle = document.getElementById("panel-title");
const panelBody = document.getElementById("panel-body");

const navToggle = document.querySelector(".quicknav__toggle");
const navList = document.getElementById("quicknav-list");

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let currentScene = "exterior";   // "exterior" or "reception"
let isMoving = false;            // true while a scene transition is playing
let lastOpener = null;           // the element that opened the panel (focus returns here)


/* ---------------------------------------------------------------------
   3. HELPERS
   --------------------------------------------------------------------- */

// Wait for a number of milliseconds (much shorter if the visitor prefers less motion).
function wait(ms) {
  const time = reduceMotion.matches ? Math.min(ms, 40) : ms;
  return new Promise(function (resolve) {
    setTimeout(resolve, time);
  });
}

// Build a WhatsApp link with a ready-written message.
function whatsappLink(contact, message) {
  return "https://wa.me/" + contact.whatsapp + "?text=" + encodeURIComponent(message);
}


/* ---------------------------------------------------------------------
   4. MOVING BETWEEN THE TWO SCENES
   --------------------------------------------------------------------- */

// Show one scene and hide the other (inert = hidden scene can't be tabbed into).
function setScene(name) {
  const inside = name === "reception";
  exterior.classList.toggle("is-active", !inside);
  reception.classList.toggle("is-active", inside);
  exterior.inert = inside;
  reception.inert = !inside;
  currentScene = name;
}

// Zoom the whole outdoor picture towards the front door.
function zoomTowardsDoor() {
  const box = schoolDoor.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  exteriorWorld.style.transformOrigin = x + "px " + y + "px";
  exteriorWorld.classList.add("is-zooming");
}

// Gate opens -> door opens -> we walk in -> the reception appears.
async function enterSchool() {
  if (isMoving || currentScene === "reception") return;
  isMoving = true;

  exterior.classList.add("is-gate-open");      // 1. both gate panels swing open
  await wait(700);
  exterior.classList.add("is-door-open");      // 2. the front door opens
  await wait(900);
  zoomTowardsDoor();                           // 3. step towards the door
  await wait(650);
  veil.classList.add("is-visible");            // 4. warm light fills the screen
  await wait(700);

  setScene("reception");                       // 5. arrive at the reception
  reception.classList.add("is-arriving");
  if (location.hash !== "#inside") {
    history.pushState({ scene: "reception" }, "", "#inside");
  }
  veil.classList.remove("is-visible");
  receptionTitle.focus({ preventScroll: true });

  // Quietly reset the outside picture while it is hidden.
  exteriorWorld.classList.remove("is-zooming");
  exterior.classList.add("is-instant");
  exterior.classList.remove("is-gate-open", "is-door-open");
  void exterior.offsetWidth;                   // apply the reset immediately
  exterior.classList.remove("is-instant");
  isMoving = false;

  await wait(1000);
  reception.classList.remove("is-arriving");
}

// Walk back outside. The gate and door close behind you.
async function leaveSchool() {
  if (isMoving || currentScene === "exterior") return;
  isMoving = true;
  closeNav();
  if (panel.open) panel.close();

  veil.classList.add("is-visible");
  await wait(500);

  // Start with the gate and door already open (no animation)...
  exterior.classList.add("is-instant", "is-gate-open", "is-door-open");
  setScene("exterior");
  void exterior.offsetWidth;
  exterior.classList.remove("is-instant");
  veil.classList.remove("is-visible");

  // ...then let them gently close.
  await wait(800);
  exterior.classList.remove("is-door-open");
  await wait(500);
  exterior.classList.remove("is-gate-open");

  schoolGate.focus({ preventScroll: true });
  isMoving = false;
}

// The "Back outside" button. If we came in through the gate, step back in history
// so the browser's own Back button stays in sync.
function goBackOutside() {
  if (history.state && history.state.scene === "reception") {
    history.back();                    // triggers the "popstate" listener below
  } else {
    history.replaceState(null, "", location.pathname + location.search);
    leaveSchool();
  }
}


/* ---------------------------------------------------------------------
   5. INFORMATION PANEL
   --------------------------------------------------------------------- */

function openPanel(key, opener) {
  const settings = PANELS[key];
  if (!settings) return;

  const template = document.getElementById(settings.template);

  // Fill in the header
  panelKicker.textContent = settings.kicker;
  panelTitle.textContent = settings.title;
  panel.dataset.accent = settings.accent;

  // Copy the template's content into the panel body
  panelBody.innerHTML = "";
  panelBody.appendChild(template.content.cloneNode(true));
  fillDynamicContent(panelBody);
  panelBody.scrollTop = 0;

  // Replay the little "content rises" animation
  panelBody.classList.remove("is-fresh");
  void panelBody.offsetWidth;
  panelBody.classList.add("is-fresh");

  closeNav();
  panel.classList.remove("is-closing");

  if (!panel.open) {
    lastOpener = opener || document.activeElement;
    panel.showModal();
  }
  panel.querySelector(".panel__close").focus();
}

function closePanel() {
  if (!panel.open || panel.classList.contains("is-closing")) return;

  panel.classList.add("is-closing");
  setTimeout(function () {
    panel.classList.remove("is-closing");
    panel.close();
    // Return focus to whatever opened the panel (if it is still visible)
    if (lastOpener && typeof lastOpener.focus === "function" && !lastOpener.closest("[inert]")) {
      lastOpener.focus({ preventScroll: true });
    }
  }, reduceMotion.matches ? 0 : 200);
}

// Some templates contain empty "slots" marked with data-render.
// Here we fill them using the lists from section 1.
function fillDynamicContent(container) {
  container.querySelectorAll("[data-render]").forEach(function (slot) {
    const type = slot.dataset.render;

    if (type === "programmes") {
      PROGRAMMES.forEach(function (programme) {
        slot.appendChild(createProgrammeCard(programme));
      });
    }
    if (type === "notices") {
      NOTICES.forEach(function (notice, index) {
        slot.appendChild(createNoticeNote(notice, index));
      });
    }
    if (type === "contacts") {
      Object.keys(CONTACTS).forEach(function (key) {
        slot.appendChild(createContactCard(key));
      });
    }
  });

  container.querySelectorAll(".enquiry-form").forEach(setUpEnquiryForm);
  container.querySelectorAll("[data-greeting]").forEach(function (el) {
    el.textContent = greeting();
  });
  container.querySelectorAll("[data-years]").forEach(function (el) {
    el.textContent = new Date().getFullYear() - 2013;
  });
}


/* ---------------------------------------------------------------------
   6. BUILDING CARDS FROM THE CONTENT LISTS
   --------------------------------------------------------------------- */

function createProgrammeCard(programme) {
  const contact = CONTACTS[programme.contact];
  const shortName = programme.name.includes("(") ? programme.name.split("(")[1].replace(")", "") : programme.name;
  const message = "Hello Sunrise Nursery & KG School! I would like to know more about admission to " + programme.name + " for my child.";

  const card = document.createElement("article");
  card.className = "programme-card programme-card--" + programme.colour;
  card.innerHTML = `
    <div class="programme-card__wash" aria-hidden="true"></div>
    <span class="programme-card__age-tag">${programme.ageTag}</span>
    <h4 class="programme-card__name">${programme.name}</h4>
    <dl class="programme-card__facts">
      <div><dt>Who it's for</dt><dd>${programme.eligibility}</dd></div>
      <div><dt>Duration</dt><dd>${programme.duration}</dd></div>
      <div><dt>Fee amount</dt><dd class="programme-card__fee">${programme.fee}<span class="tbc">Fee period to be confirmed</span></dd></div>
    </dl>
    <a class="btn btn--wa btn--small" href="${whatsappLink(contact, message)}" target="_blank" rel="noopener">
      <svg class="icon" aria-hidden="true"><use href="#i-chat"/></svg>Ask about ${shortName}
    </a>
    <p class="programme-card__contact">Enquiries: ${contact.phone} (WhatsApp)</p>`;
  return card;
}

function createNoticeNote(notice, index) {
  const tilts = [-2.5, 1.8, -1.2, 2.4, -1.8, 1.2];  // a slightly different angle for each note
  const note = document.createElement("article");
  note.className = "note";
  note.style.setProperty("--note-colour", notice.colour);
  note.style.setProperty("--pin-colour", notice.pin);
  note.style.setProperty("--tilt", tilts[index % tilts.length] + "deg");
  note.innerHTML = `
    <h4>${notice.title}</h4>
    <p>${notice.text}</p>
    <span class="note__date">Dates: to be announced</span>`;
  return note;
}

function createContactCard(key) {
  const contact = CONTACTS[key];
  const card = document.createElement("article");
  card.className = "contact-card contact-card--" + key;
  card.innerHTML = `
    <p class="contact-card__for">Enquiries for</p>
    <h4 class="contact-card__programmes">${contact.programmes}</h4>
    <p class="contact-card__number">${contact.phone}</p>
    <div class="contact-card__actions">
      <a class="btn btn--wa btn--small" href="${whatsappLink(contact, contact.message)}" target="_blank" rel="noopener">
        <svg class="icon" aria-hidden="true"><use href="#i-chat"/></svg>Chat on WhatsApp
      </a>
      <a class="btn btn--soft btn--small" href="tel:+91${contact.phone}">
        <svg class="icon" aria-hidden="true"><use href="#i-phone"/></svg>Call
      </a>
    </div>`;
  return card;
}


/* ---------------------------------------------------------------------
   7. WHATSAPP ENQUIRY FORM
   GitHub Pages is a static host, so nothing is sent to a server.
   The form simply writes a WhatsApp message and opens WhatsApp.
   --------------------------------------------------------------------- */

function setUpEnquiryForm(form) {
  const select = form.querySelector("select[name='programme']");
  const errorBox = form.querySelector(".form-error");

  // Add one <option> for each programme
  PROGRAMMES.forEach(function (programme) {
    const option = document.createElement("option");
    option.value = programme.name;
    option.textContent = programme.name + " — WhatsApp " + CONTACTS[programme.contact].phone;
    select.appendChild(option);
  });

  select.addEventListener("change", function () {
    errorBox.hidden = true;
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const data = new FormData(form);
    const programme = PROGRAMMES.find(function (p) {
      return p.name === data.get("programme");
    });

    if (!programme) {
      errorBox.hidden = false;
      select.focus();
      return;
    }

    // Put the message together line by line, skipping empty fields
    const lines = [
      "Hello Sunrise Nursery & KG School!",
      "I would like to enquire about admission to " + programme.name + "."
    ];
    const parent = data.get("parent").trim();
    const child = data.get("child").trim();
    const age = data.get("age").trim();
    const question = data.get("question").trim();

    if (child) lines.push("Child's name: " + child);
    if (age) lines.push("Child's age: " + age);
    if (question) lines.push("Question: " + question);
    if (parent) lines.push("— " + parent);

    const link = whatsappLink(CONTACTS[programme.contact], lines.join("\n"));
    window.open(link, "_blank", "noopener");
  });
}


/* ---------------------------------------------------------------------
   8. LITTLE EXTRAS
   --------------------------------------------------------------------- */

// The reception clock shows the real time.
function updateClock() {
  const now = new Date();
  const minutes = now.getMinutes();
  const hours = now.getHours() % 12;
  document.getElementById("clock-hour").setAttribute("transform", "rotate(" + (hours * 30 + minutes * 0.5) + " 650 100)");
  document.getElementById("clock-minute").setAttribute("transform", "rotate(" + (minutes * 6) + " 650 100)");
}

// Paper bunting flags along the reception wall, created with a loop.
function buildBunting() {
  const group = document.getElementById("bunting");
  const colours = ["#E3A9A9", "#F6D77A", "#A9BF96", "#B9D4E6", "#C9B6DD", "#F4C29F"];
  const svgNS = "http://www.w3.org/2000/svg";

  for (let i = 0; i < 22; i++) {
    const swag = i < 11 ? 0 : 1;                    // two dips of string
    const localX = 50 + (i % 11) * 50;
    const t = localX / 600;
    const x = swag * 600 + localX;
    const y = 26 + 120 * t * (1 - t);               // follows the curve of the string
    const slope = 0.2 * (1 - 2 * t);

    const flag = document.createElementNS(svgNS, "path");
    flag.setAttribute("d", `M${x - 17} ${y - 17 * slope} L${x + 17} ${y + 17 * slope} L${x} ${y + 34} Z`);
    flag.setAttribute("fill", colours[i % colours.length]);
    group.appendChild(flag);
  }
}

function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

// Mobile navigation menu
function setNav(open) {
  navToggle.setAttribute("aria-expanded", String(open));
  navList.classList.toggle("is-open", open);
}

function closeNav() {
  setNav(false);
}

// Pause the SVG flag animation when the visitor prefers reduced motion.
function applyMotionPreference() {
  document.querySelectorAll("svg").forEach(function (svg) {
    if (typeof svg.pauseAnimations !== "function") return;
    if (reduceMotion.matches) svg.pauseAnimations();
    else svg.unpauseAnimations();
  });
}


/* ---------------------------------------------------------------------
   9. EVENT LISTENERS
   --------------------------------------------------------------------- */

// One click listener for the whole page (called "event delegation").
document.addEventListener("click", function (event) {
  // Anything with data-panel="..." opens that panel
  const panelTrigger = event.target.closest("[data-panel]");
  if (panelTrigger) {
    event.preventDefault();
    openPanel(panelTrigger.dataset.panel, panelTrigger);
    return;
  }

  // Anything with data-action="..." runs an action
  const actionTrigger = event.target.closest("[data-action]");
  if (actionTrigger) {
    const action = actionTrigger.dataset.action;
    if (action === "enter") enterSchool();
    if (action === "leave") goBackOutside();
    if (action === "close-panel") closePanel();
    return;
  }

  // Clicking anywhere else closes the mobile menu
  if (!event.target.closest(".quicknav")) closeNav();
});

// Keyboard support for the illustrated objects (they are SVG shapes, not real buttons).
document.addEventListener("keydown", function (event) {
  const target = event.target;
  const isFakeButton = target.getAttribute && target.getAttribute("role") === "button" && target.tagName.toLowerCase() !== "button";

  if (isFakeButton && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    target.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  }

  if (event.key === "Escape") closeNav();
});

// Escape key on the panel: close it with our gentle animation.
panel.addEventListener("cancel", function (event) {
  event.preventDefault();
  closePanel();
});

// Clicking the dimmed background behind the panel closes it.
panel.addEventListener("click", function (event) {
  if (event.target === panel) closePanel();
});

navToggle.addEventListener("click", function () {
  setNav(navToggle.getAttribute("aria-expanded") !== "true");
});

// Browser Back / Forward buttons
window.addEventListener("popstate", function onHistoryChange() {
  // If an animation is still playing, try again a moment later.
  if (isMoving) {
    setTimeout(onHistoryChange, 300);
    return;
  }
  if (location.hash === "#inside") {
    if (currentScene !== "reception") setScene("reception");
  } else if (currentScene === "reception") {
    leaveSchool();
  }
});

if (typeof reduceMotion.addEventListener === "function") {
  reduceMotion.addEventListener("change", applyMotionPreference);
}


/* ---------------------------------------------------------------------
   START
   --------------------------------------------------------------------- */
buildBunting();
updateClock();
setInterval(updateClock, 20000);
applyMotionPreference();

// Opening the site with "#inside" at the end of the address goes straight to the reception.
if (location.hash === "#inside") {
  setScene("reception");
} else {
  setScene("exterior");
}
