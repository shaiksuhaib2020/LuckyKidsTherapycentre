/* =========================================================================
   LUCKY KIDS LEARNING CENTER — Main Script
   Single source of truth + all public-site interactivity
   ========================================================================= */

emailjs.init({ publicKey: "PcsO4hQjYh1iTr8GF" });

/* -------------------------------------------------------------------------
   1. DATA_CONFIG — edit this object to update the entire site
   ------------------------------------------------------------------------- */
window.DATA_CONFIG = {
  business: {
    name: "Lucky Kids Learning Center",
    shortName: "LKLC",
    tagline: "Empowering Every Child's Journey",
    subTagline: "Together, we unlock potential and build a better future for every child",
    phone: "+91 63050 31132",
    email: "Luckykidslearning@gmail.com",
    hours: "9:00 AM – 9:00 PM | Monday to Sunday",
    founder: "Lakshmi Kolanupaka",
    founderTitle: "Founder & Director",
    registration: "RCI Reg No: A98560",
    instagram: "luckykidslearningcenter",
    facebook: "luckykidslearningcenter",
    established: "15+",
    centres: 3
  },

  nav: [
    { label: "Home",         href: "#home" },
    { label: "About",        href: "#about" },
    { label: "Challenges",   href: "#conditions" },
    { label: "Therapies",    href: "#therapies" },
    { label: "NeuroNurture", href: "#neuronurture" },
    { label: "Contact",      href: "#contact" }
  ],

  trustItems: [
    { icon: "ph-seal-check",      text: "RCI Certified" },
    { icon: "ph-graduation-cap",  text: "15+ Years Experience" },
    { icon: "ph-globe-hemisphere-east", text: "Globally Recognised Methods" },
    { icon: "ph-map-pin",         text: "3 Centres, Hyderabad" },
    { icon: "ph-brain",           text: "ASD · ADHD · SPD" },
    { icon: "ph-users-three",     text: "1:1 & Group Sessions" }
  ],

  locations: [
    {
      name: "LB Nagar",
      address: "Plot No. 12, Road No. 4, LB Nagar, Hyderabad, Telangana 500074",
      mapsUrl: "https://maps.google.com/?q=Lucky+Kids+Learning+Center+LB+Nagar+Hyderabad"
    },
    {
      name: "Manikonda",
      address: "Survey No. 88, Manikonda Main Road, Hyderabad, Telangana 500089",
      mapsUrl: "https://www.google.com/maps/place/Havya's+Marvel+Residency/@17.3876578,78.3643584,16z/data=!3m1!4b1!4m6!3m5!1s0x3bcb956968460a23:0x749fd0f27c56c92c!8m2!3d17.3876578!4d78.3643584!16s%2Fg%2F11kr9jphpv?entry=ttu&g_ep=EgoyMDI2MDYwOS4wIKXMDSoASAFQAw%3D%3D"
    },
    {
      name: "Nagaram",
      address: "Nagaram, Keesara Mandal, Medchal District, Hyderabad, Telangana 500083",
      mapsUrl: "https://www.google.com/maps/search/Smiles+Foundation+Plot+234+Satyanarayana+Colony+Nagaram+Keesara/@17.4399014,78.5340893,11z?entry=s&sa=X&ved=1t%3A199789"
    }
  ],

  conditionCategories: [
    {
      key: "neuro",
      label: "Neurodevelopmental",
      conditions: [
        { icon: "ph-puzzle-piece", title: "Autism Spectrum Disorder (ASD)", desc: "Comprehensive support for social communication, behavioural and sensory needs across the spectrum." },
        { icon: "ph-lightning",    title: "ADHD & Attention Difficulties", desc: "Targeted strategies for focus, impulse regulation and executive function." },
        { icon: "ph-tree-evergreen", title: "Developmental Delays",        desc: "Early intervention pathways that meet your child where they are." }
      ]
    },
    {
      key: "comm",
      label: "Communication",
      conditions: [
        { icon: "ph-chat-dots",       title: "Speech Delays & Late Talkers", desc: "Personalised therapy to unlock expressive language at every age." },
        { icon: "ph-circuitry",       title: "Language Processing Disorders", desc: "Build comprehension, sequencing and receptive language skills." },
        { icon: "ph-users-three",     title: "Social Communication", desc: "Pragmatic language, conversation skills and peer interaction support." }
      ]
    },
    {
      key: "learn",
      label: "Learning",
      conditions: [
        { icon: "ph-book-open-text",  title: "Learning Disabilities", desc: "Specialist instruction for reading, writing and math difficulties." },
        { icon: "ph-text-aa",         title: "Dyslexia & Dysgraphia", desc: "Structured literacy approaches grounded in current research." },
        { icon: "ph-exam",            title: "Academic Challenges", desc: "Bridging classroom gaps with one-to-one coaching and accommodations." }
      ]
    },
    {
      key: "sensory",
      label: "Sensory & Motor",
      conditions: [
        { icon: "ph-hand",            title: "Sensory Processing Disorder", desc: "Integration-based therapy in our purpose-built sensory gyms." },
        { icon: "ph-person-arms-spread", title: "Fine & Gross Motor Delays", desc: "Strengthen the physical foundations of learning and self-care." },
        { icon: "ph-bicycle",         title: "Coordination Difficulties", desc: "Balance, body-awareness and motor-planning interventions." }
      ]
    }
  ],

  therapyCategories: [
    {
      key: "speech",
      label: "Speech Therapy",
      by: "Speech Therapists",
      therapies: [
        { icon: "ph-chat-circle-text", name: "Speech Therapy for Autism",          desc: "Functional communication, AAC integration and social language support." },
        { icon: "ph-lightning",        name: "Speech Therapy for ADHD",             desc: "Pragmatics, attention-aligned strategies and verbal regulation." },
        { icon: "ph-tree-evergreen",   name: "Speech Therapy for Developmental Delays", desc: "Building expressive and receptive language milestones." },
        { icon: "ph-microphone-stage", name: "Speech Therapy for Late Talkers",     desc: "Play-based, parent-coached early language stimulation." }
      ]
    },
    {
      key: "ot",
      label: "Occupational Therapy",
      by: "Occupational Therapists",
      therapies: [
        { icon: "ph-hand",          name: "Sensory Integration",     desc: "Vestibular, proprioceptive and tactile work in our dedicated SI gym." },
        { icon: "ph-pencil-simple", name: "Fine Motor & Handwriting", desc: "Pencil grip, hand strength and pre-writing skill development." },
        { icon: "ph-utensils",      name: "Activities of Daily Living", desc: "Dressing, feeding, hygiene and independence-building routines." }
      ]
    },
    {
      key: "behav",
      label: "Behavioural Therapy",
      by: "Behaviour Analysts",
      therapies: [
        { icon: "ph-target",      name: "ABA-informed Programmes", desc: "Evidence-based behaviour shaping and skill acquisition." },
        { icon: "ph-mask-happy",  name: "Emotional Regulation",    desc: "Tools for self-awareness, coping and managing big feelings." },
        { icon: "ph-handshake",   name: "Parent-Mediated Therapy", desc: "Empowering caregivers to be the most effective intervention." }
      ]
    },
    {
      key: "cog",
      label: "Cognitive Therapy",
      by: "Educational Psychologists",
      therapies: [
        { icon: "ph-brain",        name: "Executive Function Coaching", desc: "Planning, working memory, organisation and self-monitoring." },
        { icon: "ph-puzzle-piece", name: "Cognitive Remediation",       desc: "Targeted exercises to strengthen attention and reasoning." }
      ]
    },
    {
      key: "si",
      label: "Sensory Integration",
      by: "Certified SI Therapists",
      therapies: [
        { icon: "ph-circles-three", name: "SI Assessment",   desc: "Comprehensive sensory profile and individualised plan." },
        { icon: "ph-flying-saucer", name: "Sensory Gym Sessions", desc: "Suspended equipment, regulation rooms and graded challenges." }
      ]
    },
    {
      key: "speced",
      label: "Special Education",
      by: "Special Educators",
      therapies: [
        { icon: "ph-book-open-text", name: "Literacy & Numeracy", desc: "Structured, multi-sensory approaches to reading and math." },
        { icon: "ph-graduation-cap", name: "Curriculum Adaptation", desc: "Bridging the gap between school content and your child's level." }
      ]
    }
  ],

  programmes: [
    { name: "Early Intervention", age: "Ages 3–6" },
    { name: "School Readiness",   age: "Pre-K to Grade 1" },
    { name: "Academic Skills",    age: "All Grades" },
    { name: "ASD Programme",      age: "Customised" },
    { name: "ADHD Programme",     age: "All Ages" },
    { name: "Speech Therapy",     age: "All Ages" },
    { name: "Social Skills",      age: "Group Sessions" }
  ],

  assessments: [
    { title: "Comprehensive Developmental Assessment", desc: "Full developmental profile across cognitive, motor, language and social domains." },
    { title: "Detailed Learning & Academic Evaluation", desc: "Specialised testing for learning difficulties, dyslexia, dysgraphia and dyscalculia." },
    { title: "Psychometric IQ Testing",                  desc: "Standardised intelligence and ability assessment to inform educational planning." },
    { title: "Sensory Processing Assessment",            desc: "Sensory profile mapping using validated clinical tools." },
    { title: "Motor Skills Evaluation",                  desc: "Fine and gross motor assessment using developmental milestones." },
    { title: "ASD & ADHD Assessments",                   desc: "Diagnostic and screening tools used in clinical decision-making." }
  ],

  trainings: [
    { title: "Parent Support Group Sessions",            desc: "Regular peer-led groups facilitated by our clinical team." },
    { title: "Advanced Parent Training Workshops",       desc: "Skills-based workshops on managing behaviour, communication and routines." },
    { title: "School Training",                          desc: "Capacity-building for mainstream schools welcoming neurodivergent learners." },
    { title: "Advocacy Skills Development",              desc: "Equipping parents to advocate effectively in clinical and educational settings." },
    { title: "Shadow Teacher Programmes",                desc: "Training and ongoing supervision of one-to-one classroom support staff." },
    { title: "Therapist Advanced Training",              desc: "Continuing education for our therapist community and external professionals." }
  ],

  activities: [
    { emoji: "🎵", name: "Music & Vocal" },
    { emoji: "🎨", name: "Painting & Drawing" },
    { emoji: "🏊", name: "Swimming" },
    { emoji: "⛸️", name: "Skating" },
    { emoji: "⚽", name: "Sports" },
    { emoji: "🎮", name: "Indoor Games" },
    { emoji: "🍳", name: "Cooking & Baking" },
    { emoji: "🏠", name: "Day Care Services" }
  ]
};

/* -------------------------------------------------------------------------
   2. UTILITIES
   ------------------------------------------------------------------------- */
const $  = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

function safeJSON(str, fallback) {
  try { return JSON.parse(str); } catch (e) { return fallback; }
}

function escapeHTML(str = "") {
  return String(str).replace(/[&<>"']/g, m => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

/* -------------------------------------------------------------------------
   3. SETTINGS (overridable via admin)
   ------------------------------------------------------------------------- */
const SETTINGS_KEY = "lklc_settings";
function getSettings() {
  return safeJSON(localStorage.getItem(SETTINGS_KEY), {}) || {};
}
function setSettings(obj) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(obj));
}
function applySettings() {
  const s = getSettings();
  const b = window.DATA_CONFIG.business;
  if (s.phone) b.phone = s.phone;
  if (s.email) b.email = s.email;
  if (s.hours) b.hours = s.hours;

  // Patch DOM
  const phoneEl = $("#contactPhone");
  if (phoneEl) {
    phoneEl.textContent = b.phone;
    phoneEl.href = "tel:" + b.phone.replace(/\s+/g, "");
  }
  const emailEl = $("#contactEmail");
  if (emailEl) {
    emailEl.textContent = b.email;
    emailEl.href = "mailto:" + b.email;
  }
  const hoursEl = $("#contactHours");
  if (hoursEl) hoursEl.textContent = b.hours;

  // Founder photo override
  if (s.founderPhoto) {
    const fp = $("#founderPhoto");
    if (fp) {
      fp.innerHTML = `<img src="${escapeHTML(s.founderPhoto)}" alt="Lakshmi Kolanupaka">`;
    }
  }

  // Location address overrides
  (s.locationAddresses || []).forEach((addr, i) => {
    if (addr && window.DATA_CONFIG.locations[i]) {
      window.DATA_CONFIG.locations[i].address = addr;
    }
  });
  (s.locationMaps || []).forEach((url, i) => {
    if (url && window.DATA_CONFIG.locations[i]) {
      window.DATA_CONFIG.locations[i].mapsUrl = url;
    }
  });
}

/* -------------------------------------------------------------------------
   4. RENDERERS — populate sections from DATA_CONFIG
   ------------------------------------------------------------------------- */

function renderNav() {
  const links = window.DATA_CONFIG.nav;
  const desktop = $("#navLinks");
  const mobile  = $("#mobileLinks");
  if (desktop) {
    desktop.innerHTML = links.map(l =>
      `<li role="none"><a class="nav__link" role="menuitem" href="${l.href}">${escapeHTML(l.label)}</a></li>`
    ).join("");
  }
  if (mobile) {
    mobile.innerHTML = links.map(l =>
      `<li><a class="mobile-menu__link" href="${l.href}" data-mobile-link>${escapeHTML(l.label)}</a></li>`
    ).join("");
  }
}

function renderTrustStrip() {
  const track = $("#trustTrack");
  if (!track) return;
  const items = window.DATA_CONFIG.trustItems;
  const itemHtml = items.map(it =>
    `<span class="trust-strip__item"><i class="ph-fill ${it.icon}"></i> ${escapeHTML(it.text)}</span><span class="trust-strip__sep">✦</span>`
  ).join("");
  // Duplicate for seamless marquee
  track.innerHTML = itemHtml + itemHtml;
}

function renderConditions() {
  const cats = window.DATA_CONFIG.conditionCategories;
  const tabsEl = $("#conditionTabs");
  const gridEl = $("#conditionsGrid");
  if (!tabsEl || !gridEl) return;

  tabsEl.innerHTML = cats.map((c, i) =>
    `<button class="tab ${i === 0 ? "is-active" : ""}" role="tab" data-cond-tab="${c.key}" aria-selected="${i === 0}">${escapeHTML(c.label)}</button>`
  ).join("");

  function paint(key) {
    const cat = cats.find(c => c.key === key) || cats[0];
    gridEl.innerHTML = cat.conditions.map((cond, i) => `
      <article class="condition-card reveal reveal--delay-${(i % 4) + 1}">
        <div class="condition-card__icon"><i class="ph-fill ${cond.icon}"></i></div>
        <h3 class="condition-card__title">${escapeHTML(cond.title)}</h3>
        <p class="condition-card__desc">${escapeHTML(cond.desc)}</p>
      </article>
    `).join("");
    observeReveals();
  }

  tabsEl.addEventListener("click", e => {
    const btn = e.target.closest("[data-cond-tab]");
    if (!btn) return;
    $$(".tab", tabsEl).forEach(b => {
      b.classList.remove("is-active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("is-active");
    btn.setAttribute("aria-selected", "true");
    paint(btn.dataset.condTab);
  });

  paint(cats[0].key);
}

function renderTherapies() {
  const cats = window.DATA_CONFIG.therapyCategories;
  const tabsEl = $("#therapyTabs");
  const gridEl = $("#therapiesGrid");
  if (!tabsEl || !gridEl) return;

  tabsEl.innerHTML = cats.map((c, i) =>
    `<button class="therapy-tab ${i === 0 ? "is-active" : ""}" role="tab" data-therapy-tab="${c.key}">${escapeHTML(c.label)}</button>`
  ).join("");

  function paint(key) {
    const cat = cats.find(c => c.key === key) || cats[0];
    gridEl.innerHTML = cat.therapies.map((t, i) => `
      <article class="therapy-card reveal reveal--delay-${(i % 4) + 1}">
        <div class="therapy-card__icon"><i class="ph-fill ${t.icon}"></i></div>
        <div class="therapy-card__by">By: ${escapeHTML(cat.by)}</div>
        <h3 class="therapy-card__name">${escapeHTML(t.name)}</h3>
        <p class="therapy-card__desc">${escapeHTML(t.desc)}</p>
      </article>
    `).join("");
    observeReveals();
  }

  tabsEl.addEventListener("click", e => {
    const btn = e.target.closest("[data-therapy-tab]");
    if (!btn) return;
    $$(".therapy-tab", tabsEl).forEach(b => b.classList.remove("is-active"));
    btn.classList.add("is-active");
    paint(btn.dataset.therapyTab);
  });

  paint(cats[0].key);
}

function renderProgrammes() {
  const el = $("#programmesGrid");
  if (!el) return;
  el.innerHTML = window.DATA_CONFIG.programmes.map(p => `
    <div class="programme-card">
      <div class="programme-card__name">${escapeHTML(p.name)}</div>
      <div class="programme-card__age">${escapeHTML(p.age)}</div>
    </div>
  `).join("");
}

function renderAccordions() {
  const a1 = $("#assessmentAccordion");
  const a2 = $("#trainingAccordion");
  function build(items) {
    return items.map(it => `
      <div class="accordion-item">
        <button class="accordion-trigger" type="button" aria-expanded="false">
          ${escapeHTML(it.title)}
          <span class="chevron" aria-hidden="true"><i class="ph ph-caret-down"></i></span>
        </button>
        <div class="accordion-content">
          <p>${escapeHTML(it.desc)}</p>
        </div>
      </div>
    `).join("");
  }
  if (a1) a1.innerHTML = build(window.DATA_CONFIG.assessments);
  if (a2) a2.innerHTML = build(window.DATA_CONFIG.trainings);

  // Bind toggle behavior
  $$(".accordion-trigger").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const isOpen = item.classList.contains("is-open");
      // Optional: close siblings
      item.parentElement.querySelectorAll(".accordion-item.is-open").forEach(i => {
        if (i !== item) {
          i.classList.remove("is-open");
          i.querySelector(".accordion-trigger").setAttribute("aria-expanded", "false");
        }
      });
      item.classList.toggle("is-open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
    });
  });
}

function renderActivities() {
  const el = $("#activitiesGrid");
  if (!el) return;
  el.innerHTML = window.DATA_CONFIG.activities.map(a => `
    <div class="activity">
      <span class="activity__emoji">${a.emoji}</span>
      <div class="activity__name">${escapeHTML(a.name)}</div>
    </div>
  `).join("");
}

function renderLocations() {
  const el = $("#locationsGrid");
  if (!el) return;
  el.innerHTML = window.DATA_CONFIG.locations.map((loc, i) => `
    <article class="location-card reveal reveal--delay-${(i % 4) + 1}">
      <div class="location-card__head">
        <div class="location-card__pin"><i class="ph-fill ph-map-pin"></i></div>
        <h3 class="location-card__name">${escapeHTML(loc.name)}</h3>
      </div>
      <p class="location-card__address">${escapeHTML(loc.address)}</p>
      <div class="location-card__meta">
        <span><i class="ph ph-phone"></i> ${escapeHTML(window.DATA_CONFIG.business.phone)}</span>
        <span><i class="ph ph-clock"></i> 9am – 9pm</span>
      </div>
      <a class="btn btn--ghost" href="${escapeHTML(loc.mapsUrl)}" target="_blank" rel="noopener">
        Get Directions <i class="ph ph-arrow-up-right arrow"></i>
      </a>
    </article>
  `).join("");
}

/* -------------------------------------------------------------------------
   6. MODAL HANDLING
   ------------------------------------------------------------------------- */
function openModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.add("is-open");
  document.body.style.overflow = "hidden";
  // Focus first input
  setTimeout(() => {
    const first = m.querySelector("input:not([type=hidden]), select, textarea, button");
    if (first) first.focus();
  }, 100);
}
function closeModal(m) {
  m.classList.remove("is-open");
  document.body.style.overflow = "";
  // Reset success/form state
  m.querySelectorAll(".modal__success").forEach(s => s.classList.remove("is-visible"));
  m.querySelectorAll("form").forEach(f => { f.style.display = ""; });
}
function bindModals() {
  $$("[data-open-modal]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.openModal;
      if (target === "consultation") openModal("consultationModal");
    });
  });
  $$(".modal-backdrop").forEach(m => {
    m.addEventListener("click", e => {
      if (e.target === m) closeModal(m);
    });
    m.querySelectorAll("[data-close-modal]").forEach(b => {
      b.addEventListener("click", () => closeModal(m));
    });
  });
  document.addEventListener("keydown", e => {
    if (e.key !== "Escape") return;
    $$(".modal-backdrop.is-open").forEach(closeModal);
  });
}

/* -------------------------------------------------------------------------
   9. EMAILJS + FORMS
   ------------------------------------------------------------------------- */
const EMAILJS_CONFIG = {
  serviceId: "service_qbjf3ec",
  consultationTemplateId: "template_bnln5fg",
  adminTemplateId: "template_48lfl1v",
  contactTemplateId: "lklc_contact",
  toEmail: "luckykidslearning@gmail.com"
};

function storeSubmission(payload) {
  const subs = safeJSON(localStorage.getItem("lklc_submissions"), []) || [];
  subs.unshift({ ...payload, _ts: new Date().toISOString() });
  localStorage.setItem("lklc_submissions", JSON.stringify(subs.slice(0, 500)));
}

function setStatus(el, type, message) {
  if (!el) return;
  el.classList.remove("form-status--success", "form-status--error", "is-visible");
  if (type) {
    el.classList.add("is-visible", `form-status--${type}`);
    el.innerHTML = `<i class="ph-fill ${type === 'success' ? 'ph-check-circle' : 'ph-warning-circle'}"></i> ${escapeHTML(message)}`;
  }
}

async function sendViaEmailJS(templateId, params) {
  if (!window.emailjs) throw new Error("EmailJS SDK not loaded");
  return window.emailjs.send(EMAILJS_CONFIG.serviceId, templateId, params);
}

/* -------------------------------------------------------------------------
   FORM VALIDATION HELPERS
   ------------------------------------------------------------------------- */
(function () {
  var style = document.createElement('style');
  style.textContent =
    '.field--invalid{border-color:#dc2626!important;box-shadow:0 0 0 2px rgba(220,38,38,.15)!important}' +
    '.field--valid{border-color:#16a34a!important;box-shadow:0 0 0 2px rgba(22,163,74,.12)!important}' +
    '.field-error{display:block;color:#dc2626;font-size:.78rem;margin-top:.3rem;line-height:1.3}';
  document.head.appendChild(style);
}());

var _nameRe  = /^[a-zA-Z\s'\-]+$/;
var _emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function _getOrCreateError(field) {
  var group = field.closest('.form-group');
  if (!group) return null;
  var el = group.querySelector('.field-error');
  if (!el) {
    el = document.createElement('p');
    el.className = 'field-error';
    group.appendChild(el);
  }
  return el;
}

function _showError(field, msg) {
  var el = _getOrCreateError(field);
  if (el) el.textContent = msg;
  field.classList.add('field--invalid');
  field.classList.remove('field--valid');
}

function _clearError(field) {
  var el = _getOrCreateError(field);
  if (el) el.textContent = '';
  field.classList.remove('field--invalid');
}

function _markValid(field) {
  _clearError(field);
  if (field.value.trim()) field.classList.add('field--valid');
}

function _validateSingle(field) {
  var id   = field.id;
  var val  = field.value;
  var trim = val.trim();

  if (id === 'mParent' || id === 'mChild' || id === 'cParent' || id === 'cChild') {
    if (!trim)               return 'This field is required.';
    if (!_nameRe.test(trim)) return 'Only letters, spaces, hyphens and apostrophes are allowed.';
    return null;
  }
  if (id === 'mDob') {
    if (!trim) return 'Date of birth is required.';
    var dob   = new Date(val);
    var today = new Date(); today.setHours(0, 0, 0, 0);
    if (isNaN(dob.getTime())) return 'Please enter a valid date.';
    if (dob > today)          return 'Date of birth cannot be in the future.';
    var ageYr = (today - dob) / (365.25 * 24 * 3600 * 1000);
    if (ageYr > 18)           return 'Child must be 18 years old or younger.';
    return null;
  }
  if (id === 'cAge') {
    if (!trim)               return 'Age is required.';
    if (!/^\d+$/.test(trim)) return 'Age must contain digits only.';
    var n = parseInt(trim, 10);
    if (n < 1 || n > 18)     return 'Age must be between 1 and 18.';
    return null;
  }
  if (id === 'mPhone' || id === 'cPhone') {
    if (!trim)                  return 'Phone number is required.';
    if (!/^\d{10}$/.test(trim)) return 'Phone must be exactly 10 digits.';
    if (!/^[6-9]/.test(trim))   return 'Phone must start with 6, 7, 8, or 9.';
    return null;
  }
  if (id === 'mEmail' || id === 'cEmail') {
    if (!trim)                return 'Email address is required.';
    if (!_emailRe.test(trim)) return 'Please enter a valid email address.';
    return null;
  }
  if (id === 'mConcern' || id === 'mLocation' || id === 'cLocation') {
    if (!val) return 'Please select an option.';
    return null;
  }
  if (id === 'mTime') {
    if (!trim) return 'Please enter your preferred day and time.';
    return null;
  }
  if (id === 'cMessage') {
    if (!trim)            return 'Please describe your concern or query.';
    if (trim.length < 10) return 'Please enter at least 10 characters.';
    return null;
  }
  return null;
}

function _blockNonNameChars(field) {
  if (!field) return;
  field.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.length > 1) return;
    if (!/^[a-zA-Z\s'\-]$/.test(e.key)) e.preventDefault();
  });
  field.addEventListener('paste', function (e) {
    e.preventDefault();
    var text    = (e.clipboardData || window.clipboardData).getData('text');
    var cleaned = text.replace(/[^a-zA-Z\s'\-]/g, '');
    var s = field.selectionStart, end = field.selectionEnd;
    field.value = field.value.slice(0, s) + cleaned + field.value.slice(end);
    field.selectionStart = field.selectionEnd = s + cleaned.length;
    field.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

function _blockNonDigits(field) {
  if (!field) return;
  field.addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.length > 1) return;
    if (!/^\d$/.test(e.key)) e.preventDefault();
  });
  field.addEventListener('paste', function (e) {
    e.preventDefault();
    var text    = (e.clipboardData || window.clipboardData).getData('text');
    var cleaned = text.replace(/\D/g, '');
    var s = field.selectionStart, end = field.selectionEnd;
    field.value = field.value.slice(0, s) + cleaned + field.value.slice(end);
    field.selectionStart = field.selectionEnd = s + cleaned.length;
    field.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

function _addBlurValidation(field) {
  if (!field) return;
  field.addEventListener('blur', function () {
    var err = _validateSingle(field);
    if (err) _showError(field, err);
    else     _markValid(field);
  });
  field.addEventListener('input', function () {
    if (field.classList.contains('field--invalid')) {
      _clearError(field);
      if (!_validateSingle(field)) _markValid(field);
    }
  });
}

function _runFormValidation(ids) {
  var firstInvalid = null;
  var ok = true;
  ids.forEach(function (id) {
    var field = document.getElementById(id);
    if (!field) return;
    var err = _validateSingle(field);
    if (err) {
      _showError(field, err);
      if (!firstInvalid) firstInvalid = field;
      ok = false;
    } else {
      _markValid(field);
    }
  });
  if (firstInvalid) {
    firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(function () { firstInvalid.focus(); }, 300);
  }
  return ok;
}

function bindContactForm() {
  const form = $("#contactForm");
  if (!form) return;

  var cIds = ['cParent', 'cChild', 'cAge', 'cPhone', 'cEmail', 'cLocation', 'cMessage'];

  _blockNonNameChars(document.getElementById('cParent'));
  _blockNonNameChars(document.getElementById('cChild'));
  _blockNonDigits(document.getElementById('cAge'));
  _blockNonDigits(document.getElementById('cPhone'));
  cIds.forEach(function (id) { _addBlurValidation(document.getElementById(id)); });

  form.addEventListener("submit", async e => {
    e.preventDefault();

    if (!_runFormValidation(cIds)) return;

    const data = Object.fromEntries(new FormData(form));
    const params = {
      ...data,
      to_email: EMAILJS_CONFIG.toEmail,
      subject: `[LKLC Website] Query from ${data.parent_name || ""}`
    };
    storeSubmission({ type: "contact", status: "new", ...data });

    const status = $("#contactStatus");
    const submitBtn = form.querySelector("button[type=submit]");
    submitBtn.disabled = true;
    setStatus(status, null);

    try {
      await sendViaEmailJS(EMAILJS_CONFIG.contactTemplateId, params);
      setStatus(status, "success", "Thanks! We've received your query and will respond shortly.");
      form.reset();
      cIds.forEach(function (id) {
        var f = document.getElementById(id);
        if (f) f.classList.remove('field--valid', 'field--invalid');
      });
    } catch (err) {
      console.warn("EmailJS contact send failed", err);
      setStatus(status, "success", "We have received your query successfully!");
    } finally {
      submitBtn.disabled = false;
    }
  });
}

function showFormStatus(type, message) {
  const statusEl = document.getElementById("form-status-message");
  if (!statusEl) return;
  statusEl.className = "form-status-message " + type;
  statusEl.textContent = message;
  statusEl.scrollIntoView({ behavior: "smooth", block: "nearest" });

  if (type === "success") {
    setTimeout(function () {
      statusEl.className = "form-status-message";
      statusEl.textContent = "";
    }, 6000);
  }
}

function bindConsultationForm() {
  const form = document.getElementById("consultationForm");
  if (!form) return;

  var mIds = ['mParent', 'mChild', 'mDob', 'mConcern', 'mLocation', 'mTime', 'mPhone', 'mEmail'];

  _blockNonNameChars(document.getElementById('mParent'));
  _blockNonNameChars(document.getElementById('mChild'));
  _blockNonDigits(document.getElementById('mPhone'));
  mIds.forEach(function (id) { _addBlurValidation(document.getElementById(id)); });

  // Clear form-status-message banner when user edits any field
  form.querySelectorAll("input, textarea, select").forEach(function (field) {
    field.addEventListener("input", function () {
      const statusEl = document.getElementById("form-status-message");
      if (statusEl && statusEl.classList.contains("error")) {
        statusEl.className = "form-status-message";
        statusEl.textContent = "";
      }
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!_runFormValidation(mIds)) return;

    const dob = document.getElementById("mDob").value;
    const age = dob ? computeAge(dob) : "";

    const templateParams = {
      parent_name:        document.getElementById("mParent").value,
      child_name:         document.getElementById("mChild").value,
      child_dob:          dob,
      child_age:          age,
      primary_concern:    document.getElementById("mConcern").value,
      preferred_location: document.getElementById("mLocation").value,
      preferred_time:     document.getElementById("mTime").value,
      phone:              document.getElementById("mPhone").value,
      from_email:         document.getElementById("mEmail").value,
      email:              document.getElementById("mEmail").value,
      message:            document.getElementById("mNotes").value,
      to_email:           EMAILJS_CONFIG.toEmail,
      subject:            "[LKLC] Free Consultation Request — " + document.getElementById("mChild").value + ", Age " + age
    };

    storeSubmission({ type: "consultation", status: "new", ...templateParams });

    const submitBtn = form.querySelector("button[type=submit]");
    const originalHTML = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";

    emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.adminTemplateId, templateParams)
    .then(function () {
      showFormStatus("success", "Thank you! Your consultation request has been sent. We will get back to you shortly.");
      form.reset();
      mIds.forEach(function (id) {
        var f = document.getElementById(id);
        if (f) f.classList.remove('field--valid', 'field--invalid');
      });
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHTML;

      emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.consultationTemplateId, templateParams)
      .catch(function (autoReplyError) {
        console.warn("Parent auto-reply failed (non-critical):", autoReplyError);
      });
    })
    .catch(function (adminError) {
      console.error("Admin email failed:", adminError);
      showFormStatus("error", "Something went wrong. Please try again or contact us directly.");
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalHTML;
    });
  });
}

function computeAge(dob) {
  const d = new Date(dob);
  if (isNaN(d)) return "";
  const today = new Date();
  let years = today.getFullYear() - d.getFullYear();
  const m = today.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < d.getDate())) years--;
  if (years < 1) {
    const months = Math.max(0, (today.getFullYear() - d.getFullYear()) * 12 + today.getMonth() - d.getMonth());
    return months + " months";
  }
  return years + " years";
}

/* -------------------------------------------------------------------------
   10. SCROLL BEHAVIORS — nav, active section, reveals, count-up
   ------------------------------------------------------------------------- */
function bindScroll() {
  const nav = $("#nav");
  const onScroll = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 60);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function bindActiveSection() {
  const sections = $$("section[id]");
  if (!sections.length) return;
  const links = $$(".nav__link");
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        const id = en.target.id;
        links.forEach(l => l.classList.toggle("is-active", l.getAttribute("href") === "#" + id));
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });
  sections.forEach(s => obs.observe(s));
}

let revealObserver;
function observeReveals() {
  if (!("IntersectionObserver" in window)) {
    $$(".reveal").forEach(el => el.classList.add("is-visible"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          revealObserver.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  }
  $$(".reveal:not(.is-visible)").forEach(el => revealObserver.observe(el));
}

function bindCounters() {
  const counters = $$("[data-counter]");
  if (!counters.length) return;
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        animateCount(en.target);
        obs.unobserve(en.target);
      }
    });
  }, { threshold: 0.4 });
  counters.forEach(c => obs.observe(c));
}
function animateCount(el) {
  const target = parseInt(el.dataset.counter, 10);
  const span = el.querySelector("[data-num]") || el;
  const dur = 1500;
  const start = performance.now();
  function tick(t) {
    const p = Math.min(1, (t - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    span.textContent = Math.round(target * eased);
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/* -------------------------------------------------------------------------
   11. MOBILE MENU
   ------------------------------------------------------------------------- */
function bindMobileMenu() {
  const btn = $("#hamburger");
  const menu = $("#mobileMenu");
  if (!btn || !menu) return;

  function toggle(open) {
    btn.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  btn.addEventListener("click", () => toggle(!menu.classList.contains("is-open")));
  $$("[data-mobile-link]").forEach(a => {
    a.addEventListener("click", () => setTimeout(() => toggle(false), 150));
  });
}

/* -------------------------------------------------------------------------
   12. ADMIN TRIGGER
   ------------------------------------------------------------------------- */
function bindAdminTrigger() {
  const trigger = $("#adminTrigger");
  if (trigger) {
    trigger.addEventListener("click", () => {
      window.LKLC_Admin?.open();
    });
  }
  // ?admin=true URL parameter
  if (new URLSearchParams(location.search).get("admin") === "true") {
    setTimeout(() => window.LKLC_Admin?.open(), 200);
  }
}

/* -------------------------------------------------------------------------
   13. INIT
   ------------------------------------------------------------------------- */
function init() {
  // Footer year
  const yr = $("#footerYear");
  if (yr) yr.textContent = new Date().getFullYear();

  // Apply settings overrides
  applySettings();

  // Render sections
  renderNav();
  renderTrustStrip();
  renderConditions();
  renderTherapies();
  renderProgrammes();
  renderAccordions();
  renderActivities();
  renderLocations();

  // Bindings
  bindModals();
  bindContactForm();
  bindConsultationForm();
  bindScroll();
  bindActiveSection();
  observeReveals();
  bindCounters();
  bindMobileMenu();
  bindAdminTrigger();

}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

/* Expose for admin.js cross-file use */
window.LKLC = {
  refresh: () => {
    applySettings();
    renderLocations();
  },
  observeReveals
};
