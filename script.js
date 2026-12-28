/* ==========================================================================
   SiteMorph AI — Website Builder & Exporter (Beginner-Friendly JS)
   Concepts used:
   - let and const
   - functions
   - if / else
   - arrays and objects
   - for loops
   - getElementById and querySelectorAll
   - addEventListener
   - classList
   - localStorage
   - FileReader (for user-selected images)
   - Blob & URL.createObjectURL (for downloading real HTML/CSS/JS files)
   ========================================================================== */

// --------------------------------------------------------------------------
// 1. Storage Keys, Templates & Default Design State
// --------------------------------------------------------------------------
const STORAGE_KEY = "sitemorph_ai_saved_design";
const MY_DESIGNS_KEY = "sitemorph_ai_my_designs";
const MAX_HISTORY_STEPS = 25;

// Template data: each business type has its own starting text, links, and cards.
const TEMPLATES = {
  restaurant: {
    name: "Restaurant — Saffron & Ember",
    brand: "Saffron & Ember",
    url: "https://saffron-ember.example",
    defaultAlign: "center",
    navLinks: ["Menu", "Highlights", "Contact"],
    navAction: "Reserve",
    kicker: "Wood-Fired Bistro",
    headline: "Seasonal flavors crafted over open flame.",
    description: "Placeholder dining website designed for modern restaurants, bakeries, and tasting-room concepts.",
    primaryBtn: "Book a Table",
    secondaryBtn: "View Menu",
    highlights: [
      { value: "Wood-Fired", label: "Signature Kitchen" },
      { value: "Seasonal", label: "Local Menu" },
      { value: "Tue - Sun", label: "Evening Dining" }
    ],
    sectionTitle: "Signature Dishes",
    sectionSub: "Placeholder sample menu",
    cards: [
      {
        tag: "Starter",
        title: "Roasted Heirloom Salad",
        text: "Charred seasonal greens with toasted pistachio and citrus dressing.",
        meta: "$14"
      },
      {
        tag: "Main",
        title: "Smoked Herb Pasta",
        text: "Fresh handmade ribbons tossed in roasted garlic butter and basil.",
        meta: "$24"
      },
      {
        tag: "Dessert",
        title: "Honey Fig Tart",
        text: "Crisp pastry layered with whipped cream and caramelized figs.",
        meta: "$12"
      }
    ],
    footerText: "Open Tue - Sun • 123 Sample Market St, Demo City"
  },

  gym: {
    name: "Gym — Apex Pulse Fitness",
    brand: "APEX PULSE",
    url: "https://apexpulse-fit.example",
    defaultAlign: "left",
    navLinks: ["Programs", "Highlights", "Contact"],
    navAction: "Join Now",
    kicker: "Strength & Conditioning",
    headline: "Train hard. Build consistency. Move better.",
    description: "Placeholder fitness website tailored for gyms, personal trainers, and high-energy athletic clubs.",
    primaryBtn: "Start Free Trial",
    secondaryBtn: "See Schedule",
    highlights: [
      { value: "24/7", label: "Gym Access" },
      { value: "18+", label: "Weekly Classes" },
      { value: "45 min", label: "Guided Sessions" }
    ],
    sectionTitle: "Featured Programs",
    sectionSub: "Placeholder sample classes",
    cards: [
      {
        tag: "Cardio",
        title: "HIIT Burn 45",
        text: "High-intensity interval rounds built to improve stamina and agility.",
        meta: "45 min • Daily"
      },
      {
        tag: "Strength",
        title: "Power Foundations",
        text: "Coached barbell and dumbbell sessions focused on safe form.",
        meta: "60 min • Mon / Wed / Fri"
      },
      {
        tag: "Recovery",
        title: "Mobility Reset",
        text: "Guided stretching and breathwork to keep joints feeling strong.",
        meta: "30 min • Tue / Thu"
      }
    ],
    footerText: "Demo Gym Hours: 6:00 AM - 10:00 PM • 456 Sample Ave"
  },

  agency: {
    name: "Agency — Studio Vektor",
    brand: "Studio Vektor",
    url: "https://studiovektor.example",
    defaultAlign: "left",
    navLinks: ["Work", "Highlights", "Contact"],
    navAction: "Start Project",
    kicker: "Digital Design Studio",
    headline: "Designing websites and brands that stand out.",
    description: "Placeholder agency portfolio created for designers, frontend developers, and creative teams.",
    primaryBtn: "View Case Studies",
    secondaryBtn: "Our Process",
    highlights: [
      { value: "UI Systems", label: "Brand Direction" },
      { value: "Responsive", label: "Web Layouts" },
      { value: "Prototype", label: "Fast Iteration" }
    ],
    sectionTitle: "Selected Projects",
    sectionSub: "Placeholder sample work",
    cards: [
      {
        tag: "Brand UI",
        title: "Nova Pay Concept",
        text: "Clean fintech landing page and design system exploration.",
        meta: "UI Design • 2026"
      },
      {
        tag: "Web Design",
        title: "Loom Audio",
        text: "Product showcase layout built for a modern headphones brand.",
        meta: "Responsive Web • 2026"
      },
      {
        tag: "Identity",
        title: "Northline Studio",
        text: "Minimal typography, grid rules, and interactive portfolio concept.",
        meta: "Visual System • 2026"
      }
    ],
    footerText: "hello@studio-vektor.example • Remote Creative Team"
  }
};

// Readable labels for the Design Summary and My Designs list
const THEME_LABELS = {
  light: "Light",
  dark: "Dark",
  luxury: "Luxury",
  minimal: "Minimal"
};

const FONT_LABELS = {
  sans: "Sans Serif",
  serif: "Serif",
  mono: "Monospace"
};

const FONT_STACKS = {
  sans: '"Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, Arial, sans-serif',
  serif: '"Iowan Old Style", Georgia, "Times New Roman", serif',
  mono: '"Cascadia Code", "Fira Code", Consolas, "Courier New", monospace'
};

const BUTTON_LABELS = {
  rounded: "Rounded",
  square: "Square",
  pill: "Pill"
};

const BUTTON_RADII = {
  rounded: "10px",
  square: "0px",
  pill: "999px"
};

const DEVICE_LABELS = {
  desktop: "Desktop",
  tablet: "Tablet",
  mobile: "Mobile"
};

// Color palettes used inside the exported style.css
const THEME_PALETTES = {
  light: {
    bg: "#f8fafc",
    surface: "#ffffff",
    text: "#0f172a",
    muted: "#475569",
    border: "rgba(15, 23, 42, 0.12)"
  },
  dark: {
    bg: "#0b1120",
    surface: "#131d33",
    text: "#f8fafc",
    muted: "#94a3b8",
    border: "rgba(148, 163, 184, 0.2)"
  },
  luxury: {
    bg: "#120d0a",
    surface: "#1e1611",
    text: "#fef3c7",
    muted: "#d6c3a5",
    border: "rgba(217, 179, 108, 0.34)"
  },
  minimal: {
    bg: "#ffffff",
    surface: "#f4f4f5",
    text: "#18181b",
    muted: "#52525b",
    border: "#e4e4e7"
  }
};

// Creates a fresh design object for any template key
function createDefaultDesign(templateKey) {
  const tpl = TEMPLATES[templateKey] || TEMPLATES.restaurant;

  return {
    template: templateKey,
    theme: "dark",
    primaryColor: "#8b5cf6",
    font: "sans",
    buttonStyle: "rounded",
    device: "desktop",
    heroAlign: tpl.defaultAlign,
    cardColumns: 3,
    showHighlights: true,
    showCards: true,
    showFooter: true,
    heroImage: "",
    customText: {
      brand: tpl.brand,
      kicker: tpl.kicker,
      headline: tpl.headline,
      description: tpl.description,
      primaryBtn: tpl.primaryBtn,
      secondaryBtn: tpl.secondaryBtn,
      sectionTitle: tpl.sectionTitle,
      footerText: tpl.footerText
    }
  };
}

// Makes a safe deep copy of a design object (used by Undo / Redo and Save)
function cloneDesign(design) {
  return JSON.parse(JSON.stringify(design));
}

// Current design state & history stacks for Undo / Redo
let currentDesign = createDefaultDesign("restaurant");
let undoStack = [];
let redoStack = [];
let activeExportTab = "html";

// --------------------------------------------------------------------------
// 2. Get References to HTML Elements
// --------------------------------------------------------------------------
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll(".nav-link");

const templateSelect = document.getElementById("templateSelect");
const templateGalleryBtns = document.querySelectorAll(".template-select-btn");
const themeButtons = document.querySelectorAll("[data-theme]");
const primaryColorInput = document.getElementById("primaryColorInput");
const colorHexValue = document.getElementById("colorHexValue");
const swatchButtons = document.querySelectorAll("[data-color]");
const fontSelect = document.getElementById("fontSelect");
const buttonStyleButtons = document.querySelectorAll("[data-btn-style]");
const deviceButtons = document.querySelectorAll("[data-device]");

// Undo / Redo
const undoBtn = document.getElementById("undoBtn");
const redoBtn = document.getElementById("redoBtn");

// Text Editing Inputs
const brandInput = document.getElementById("brandInput");
const kickerInput = document.getElementById("kickerInput");
const headlineInput = document.getElementById("headlineInput");
const descriptionInput = document.getElementById("descriptionInput");
const primaryBtnInput = document.getElementById("primaryBtnInput");
const secondaryBtnInput = document.getElementById("secondaryBtnInput");
const sectionTitleInput = document.getElementById("sectionTitleInput");
const footerInput = document.getElementById("footerInput");

// Image Upload Controls
const heroImageInput = document.getElementById("heroImageInput");
const heroImageStatus = document.getElementById("heroImageStatus");
const heroImageThumb = document.getElementById("heroImageThumb");
const removeImageBtn = document.getElementById("removeImageBtn");

// Layout & Visibility Controls
const heroAlignButtons = document.querySelectorAll("[data-hero-align]");
const cardColButtons = document.querySelectorAll("[data-card-cols]");
const toggleHighlights = document.getElementById("toggleHighlights");
const toggleCards = document.getElementById("toggleCards");
const toggleFooter = document.getElementById("toggleFooter");

// Save Project / My Designs
const projectNameInput = document.getElementById("projectNameInput");
const saveProjectBtn = document.getElementById("saveProjectBtn");
const myDesignsList = document.getElementById("myDesignsList");

// Actions & Summary
const saveDesignBtn = document.getElementById("saveDesignBtn");
const resetDesignBtn = document.getElementById("resetDesignBtn");
const generateSummaryBtn = document.getElementById("generateSummaryBtn");
const copySummaryBtn = document.getElementById("copySummaryBtn");
const savedStatus = document.getElementById("savedStatus");
const designSummaryOutput = document.getElementById("designSummaryOutput");

// Live Preview Elements
const previewUrl = document.getElementById("previewUrl");
const previewDeviceLabel = document.getElementById("previewDeviceLabel");
const previewFrame = document.getElementById("previewFrame");
const toastMessage = document.getElementById("toastMessage");

// Export / Download Modal Elements
const downloadWebsiteBtn = document.getElementById("downloadWebsiteBtn");
const toolbarDownloadBtn = document.getElementById("toolbarDownloadBtn");
const exportModal = document.getElementById("exportModal");
const closeExportModalBtn = document.getElementById("closeExportModalBtn");
const downloadAllBtn = document.getElementById("downloadAllBtn");
const downloadHtmlBtn = document.getElementById("downloadHtmlBtn");
const downloadCssBtn = document.getElementById("downloadCssBtn");
const downloadJsBtn = document.getElementById("downloadJsBtn");
const exportTabButtons = document.querySelectorAll("[data-export-tab]");
const exportCodePreview = document.getElementById("exportCodePreview");

let toastTimerId = null;

// --------------------------------------------------------------------------
// 3. Helper Functions
// --------------------------------------------------------------------------

// Escapes special HTML characters so user-typed text stays safe & valid
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Shows a temporary pop-up notification in the bottom-right corner
function showToast(message) {
  toastMessage.textContent = message;
  toastMessage.classList.add("show");

  if (toastTimerId !== null) {
    clearTimeout(toastTimerId);
  }

  toastTimerId = setTimeout(function () {
    toastMessage.classList.remove("show");
  }, 2600);
}

// Updates a group of option buttons so only the selected one looks active
function updateActiveButton(buttons, attributeName, selectedValue) {
  for (let i = 0; i < buttons.length; i++) {
    const button = buttons[i];
    const value = button.getAttribute(attributeName);

    if (value === String(selectedValue)) {
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
    } else {
      button.classList.remove("active");
      button.setAttribute("aria-pressed", "false");
    }
  }
}

// Updates the status badge next to "Design Studio"
function setSavedBadge(text, isSaved) {
  savedStatus.textContent = text;

  if (isSaved) {
    savedStatus.classList.add("is-saved");
  } else {
    savedStatus.classList.remove("is-saved");
  }
}

// Ensures a loaded/partial design object has all expected fields
function normalizeDesign(raw) {
  const base = createDefaultDesign(TEMPLATES[raw.template] ? raw.template : "restaurant");

  if (THEME_LABELS[raw.theme]) base.theme = raw.theme;
  if (typeof raw.primaryColor === "string" && raw.primaryColor.length === 7) base.primaryColor = raw.primaryColor;
  if (FONT_LABELS[raw.font]) base.font = raw.font;
  if (BUTTON_LABELS[raw.buttonStyle]) base.buttonStyle = raw.buttonStyle;
  if (DEVICE_LABELS[raw.device]) base.device = raw.device;
  if (raw.heroAlign === "left" || raw.heroAlign === "center") base.heroAlign = raw.heroAlign;
  if (raw.cardColumns === 2 || raw.cardColumns === 3) base.cardColumns = raw.cardColumns;
  if (typeof raw.showHighlights === "boolean") base.showHighlights = raw.showHighlights;
  if (typeof raw.showCards === "boolean") base.showCards = raw.showCards;
  if (typeof raw.showFooter === "boolean") base.showFooter = raw.showFooter;
  if (typeof raw.heroImage === "string") base.heroImage = raw.heroImage;

  if (raw.customText && typeof raw.customText === "object") {
    const keys = ["brand", "kicker", "headline", "description", "primaryBtn", "secondaryBtn", "sectionTitle", "footerText"];
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (typeof raw.customText[k] === "string") {
        base.customText[k] = raw.customText[k];
      }
    }
  }

  return base;
}

// --------------------------------------------------------------------------
// 4. Undo & Redo History Functions
// --------------------------------------------------------------------------
function updateHistoryButtons() {
  undoBtn.disabled = undoStack.length === 0;
  redoBtn.disabled = redoStack.length === 0;
}

function recordHistory() {
  undoStack.push(cloneDesign(currentDesign));
  if (undoStack.length > MAX_HISTORY_STEPS) {
    undoStack.shift();
  }
  redoStack = [];
  updateHistoryButtons();
}

function undoDesign() {
  if (undoStack.length === 0) return;

  redoStack.push(cloneDesign(currentDesign));
  currentDesign = undoStack.pop();
  updateHistoryButtons();
  setSavedBadge("Undone change", false);
  applyDesign();
  showToast("Undid last change.");
}

function redoDesign() {
  if (redoStack.length === 0) return;

  undoStack.push(cloneDesign(currentDesign));
  currentDesign = redoStack.pop();
  updateHistoryButtons();
  setSavedBadge("Redone change", false);
  applyDesign();
  showToast("Redid change.");
}

// --------------------------------------------------------------------------
// 5. Design Summary
// --------------------------------------------------------------------------
function buildSummaryText() {
  const tpl = TEMPLATES[currentDesign.template];
  const visible = [];
  if (currentDesign.showHighlights) visible.push("Highlights");
  if (currentDesign.showCards) visible.push("Cards");
  if (currentDesign.showFooter) visible.push("Footer");

  const lines = [
    "SiteMorph AI — Design Summary",
    "-----------------------------",
    "Template     : " + tpl.name,
    "Brand Name   : " + currentDesign.customText.brand,
    "Theme        : " + THEME_LABELS[currentDesign.theme],
    "Primary Color: " + currentDesign.primaryColor.toUpperCase(),
    "Font Style   : " + FONT_LABELS[currentDesign.font],
    "Button Style : " + BUTTON_LABELS[currentDesign.buttonStyle],
    "Layout       : " + currentDesign.heroAlign + " hero, " + currentDesign.cardColumns + " cols",
    "Visible      : " + (visible.length > 0 ? visible.join(", ") : "Hero only"),
    "Hero Image   : " + (currentDesign.heroImage ? "Custom image added" : "None"),
    "Device View  : " + DEVICE_LABELS[currentDesign.device]
  ];

  return lines.join("\n");
}

function updateSummary(highlight) {
  designSummaryOutput.textContent = buildSummaryText();

  if (highlight) {
    designSummaryOutput.classList.remove("is-updated");
    setTimeout(function () {
      designSummaryOutput.classList.add("is-updated");
    }, 20);
  }
}

// --------------------------------------------------------------------------
// 6. Render Live Website Preview & Sync Controls
// --------------------------------------------------------------------------
function renderPreview() {
  const data = TEMPLATES[currentDesign.template];
  const text = currentDesign.customText;

  // Build navigation links HTML
  let navLinksHtml = "";
  for (let i = 0; i < data.navLinks.length; i++) {
    navLinksHtml = navLinksHtml + "<span>" + escapeHtml(data.navLinks[i]) + "</span>";
  }

  // Build optional user-selected hero image
  let heroImageHtml = "";
  if (currentDesign.heroImage) {
    heroImageHtml =
      '<div class="pv-hero-image-wrap">' +
        '<img src="' + currentDesign.heroImage + '" alt="' + escapeHtml(text.brand) + ' preview image" class="pv-hero-image">' +
      "</div>";
  }

  // Build optional highlights strip
  let highlightsHtml = "";
  if (currentDesign.showHighlights) {
    let itemsHtml = "";
    for (let i = 0; i < data.highlights.length; i++) {
      const item = data.highlights[i];
      itemsHtml =
        itemsHtml +
        '<div class="pv-highlight-item">' +
          '<span class="pv-highlight-value">' + escapeHtml(item.value) + "</span>" +
          '<span class="pv-highlight-label">' + escapeHtml(item.label) + "</span>" +
        "</div>";
    }
    highlightsHtml = '<div class="pv-highlights">' + itemsHtml + "</div>";
  }

  // Build optional cards section
  let cardsSectionHtml = "";
  if (currentDesign.showCards) {
    let cardsHtml = "";
    for (let i = 0; i < data.cards.length; i++) {
      const card = data.cards[i];
      cardsHtml =
        cardsHtml +
        '<div class="pv-card">' +
          '<span class="pv-card-tag">' + escapeHtml(card.tag) + "</span>" +
          "<h3>" + escapeHtml(card.title) + "</h3>" +
          "<p>" + escapeHtml(card.text) + "</p>" +
          '<span class="pv-card-meta">' + escapeHtml(card.meta) + "</span>" +
        "</div>";
    }
    cardsSectionHtml =
      '<div class="pv-body">' +
        '<div class="pv-section-title">' +
          "<strong>" + escapeHtml(text.sectionTitle) + "</strong>" +
          '<span class="pv-section-sub">' + escapeHtml(data.sectionSub) + "</span>" +
        "</div>" +
        '<div class="pv-cards">' + cardsHtml + "</div>" +
      "</div>";
  }

  // Build optional footer
  let footerHtml = "";
  if (currentDesign.showFooter) {
    footerHtml =
      '<div class="pv-footer">' +
        "<span>" + escapeHtml(text.brand) + "</span>" +
        "<span>" + escapeHtml(text.footerText) + "</span>" +
      "</div>";
  }

  previewFrame.innerHTML =
    '<div class="pv-nav">' +
      '<span class="pv-brand">' + escapeHtml(text.brand) + "</span>" +
      '<div class="pv-nav-links">' + navLinksHtml + "</div>" +
      '<span class="pv-nav-btn">' + escapeHtml(data.navAction) + "</span>" +
    "</div>" +
    '<div class="pv-hero">' +
      '<span class="pv-kicker">' + escapeHtml(text.kicker) + "</span>" +
      "<h2>" + escapeHtml(text.headline) + "</h2>" +
      "<p>" + escapeHtml(text.description) + "</p>" +
      '<div class="pv-hero-actions">' +
        '<span class="pv-btn-primary">' + escapeHtml(text.primaryBtn) + "</span>" +
        '<span class="pv-btn-secondary">' + escapeHtml(text.secondaryBtn) + "</span>" +
      "</div>" +
      heroImageHtml +
    "</div>" +
    highlightsHtml +
    cardsSectionHtml +
    footerHtml;

  previewUrl.textContent = data.url;
  previewDeviceLabel.textContent = DEVICE_LABELS[currentDesign.device];

  previewFrame.className = "preview-frame";
  previewFrame.classList.add("template-" + currentDesign.template);
  previewFrame.classList.add("theme-" + currentDesign.theme);
  previewFrame.classList.add("font-" + currentDesign.font);
  previewFrame.classList.add("btn-style-" + currentDesign.buttonStyle);
  previewFrame.classList.add("device-" + currentDesign.device);
  previewFrame.classList.add("layout-" + currentDesign.heroAlign);
  previewFrame.classList.add("cols-" + currentDesign.cardColumns);

  previewFrame.style.setProperty("--p-primary", currentDesign.primaryColor);
}

function syncControls() {
  templateSelect.value = currentDesign.template;
  fontSelect.value = currentDesign.font;
  primaryColorInput.value = currentDesign.primaryColor;
  colorHexValue.textContent = currentDesign.primaryColor.toUpperCase();

  const currentColorLower = currentDesign.primaryColor.toLowerCase();
  for (let i = 0; i < swatchButtons.length; i++) {
    const swatch = swatchButtons[i];
    if (swatch.getAttribute("data-color").toLowerCase() === currentColorLower) {
      swatch.classList.add("is-selected");
    } else {
      swatch.classList.remove("is-selected");
    }
  }

  updateActiveButton(themeButtons, "data-theme", currentDesign.theme);
  updateActiveButton(buttonStyleButtons, "data-btn-style", currentDesign.buttonStyle);
  updateActiveButton(deviceButtons, "data-device", currentDesign.device);
  updateActiveButton(heroAlignButtons, "data-hero-align", currentDesign.heroAlign);
  updateActiveButton(cardColButtons, "data-card-cols", String(currentDesign.cardColumns));

  // Sync text editing inputs
  brandInput.value = currentDesign.customText.brand;
  kickerInput.value = currentDesign.customText.kicker;
  headlineInput.value = currentDesign.customText.headline;
  descriptionInput.value = currentDesign.customText.description;
  primaryBtnInput.value = currentDesign.customText.primaryBtn;
  secondaryBtnInput.value = currentDesign.customText.secondaryBtn;
  sectionTitleInput.value = currentDesign.customText.sectionTitle;
  footerInput.value = currentDesign.customText.footerText;

  // Sync visibility checkboxes
  toggleHighlights.checked = currentDesign.showHighlights;
  toggleCards.checked = currentDesign.showCards;
  toggleFooter.checked = currentDesign.showFooter;

  // Sync hero image preview thumbnail
  if (currentDesign.heroImage) {
    heroImageThumb.src = currentDesign.heroImage;
    heroImageStatus.classList.remove("hidden");
  } else {
    heroImageThumb.src = "";
    heroImageStatus.classList.add("hidden");
  }

  updateHistoryButtons();
}

function applyDesign() {
  syncControls();
  renderPreview();
  updateSummary(false);
}

function animatePreviewSwap() {
  previewFrame.classList.remove("is-swapping");
  setTimeout(function () {
    previewFrame.classList.add("is-swapping");
  }, 15);
}

// Switches template and loads that template's starter text
function selectTemplate(templateKey, shouldScroll) {
  if (!TEMPLATES[templateKey]) return;

  recordHistory();
  const tpl = TEMPLATES[templateKey];
  currentDesign.template = templateKey;
  currentDesign.heroAlign = tpl.defaultAlign;
  currentDesign.customText = {
    brand: tpl.brand,
    kicker: tpl.kicker,
    headline: tpl.headline,
    description: tpl.description,
    primaryBtn: tpl.primaryBtn,
    secondaryBtn: tpl.secondaryBtn,
    sectionTitle: tpl.sectionTitle,
    footerText: tpl.footerText
  };

  setSavedBadge("Unsaved changes", false);
  applyDesign();
  animatePreviewSwap();

  if (shouldScroll) {
    document.getElementById("studio").scrollIntoView({ behavior: "smooth" });
    showToast("Loaded " + tpl.name);
  }
}

// --------------------------------------------------------------------------
// 7. Quick Save, Reset & "My Designs" Library (localStorage)
// --------------------------------------------------------------------------
function saveDesign() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentDesign));
    setSavedBadge("Saved locally", true);
    showToast("Design saved to your browser!");
  } catch (error) {
    showToast("Could not save (image may be too large for browser storage).");
  }
}

function loadSavedDesign() {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (rawData === null) return;
    currentDesign = normalizeDesign(JSON.parse(rawData));
    setSavedBadge("Loaded saved design", true);
  } catch (error) {
    setSavedBadge("Default settings", false);
  }
}

function resetDesign() {
  recordHistory();
  currentDesign = createDefaultDesign("restaurant");
  heroImageInput.value = "";

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    // Ignore storage errors if blocked
  }

  designSummaryOutput.classList.remove("is-updated");
  setSavedBadge("Default settings", false);
  applyDesign();
  showToast("Design reset to default settings.");
}

// Reads the saved projects array from localStorage
function getMyDesigns() {
  try {
    const raw = localStorage.getItem(MY_DESIGNS_KEY);
    if (raw === null) return [];
    const list = JSON.parse(raw);
    return Array.isArray(list) ? list : [];
  } catch (error) {
    return [];
  }
}

function saveMyDesignsList(list) {
  localStorage.setItem(MY_DESIGNS_KEY, JSON.stringify(list));
}

function renderMyDesigns() {
  const list = getMyDesigns();

  if (list.length === 0) {
    myDesignsList.innerHTML = '<p class="my-designs-empty">No saved projects yet. Name your design and click Save Project.</p>';
    return;
  }

  let html = "";
  for (let i = 0; i < list.length; i++) {
    const item = list[i];
    const themeName = THEME_LABELS[item.design.theme] || "Dark";
    html =
      html +
      '<div class="saved-design-item">' +
        '<div class="saved-design-meta">' +
          "<strong>" + escapeHtml(item.name) + "</strong>" +
          "<span>" + escapeHtml(item.design.template) + " • " + escapeHtml(themeName) + "</span>" +
        "</div>" +
        '<div class="saved-design-actions">' +
          '<button type="button" class="btn btn-outline btn-xs" data-load-id="' + escapeHtml(item.id) + '">Load</button>' +
          '<button type="button" class="btn btn-secondary btn-xs" data-delete-id="' + escapeHtml(item.id) + '">Del</button>' +
        "</div>" +
      "</div>";
  }

  myDesignsList.innerHTML = html;

  // Wire up Load buttons
  const loadBtns = myDesignsList.querySelectorAll("[data-load-id]");
  for (let i = 0; i < loadBtns.length; i++) {
    loadBtns[i].addEventListener("click", function () {
      const targetId = this.getAttribute("data-load-id");
      const saved = getMyDesigns();
      for (let j = 0; j < saved.length; j++) {
        if (saved[j].id === targetId) {
          recordHistory();
          currentDesign = normalizeDesign(saved[j].design);
          setSavedBadge("Loaded: " + saved[j].name, true);
          applyDesign();
          animatePreviewSwap();
          showToast("Loaded project: " + saved[j].name);
          break;
        }
      }
    });
  }

  // Wire up Delete buttons
  const deleteBtns = myDesignsList.querySelectorAll("[data-delete-id]");
  for (let i = 0; i < deleteBtns.length; i++) {
    deleteBtns[i].addEventListener("click", function () {
      const targetId = this.getAttribute("data-delete-id");
      const saved = getMyDesigns();
      const updated = [];
      for (let j = 0; j < saved.length; j++) {
        if (saved[j].id !== targetId) {
          updated.push(saved[j]);
        }
      }
      saveMyDesignsList(updated);
      renderMyDesigns();
      showToast("Deleted saved project.");
    });
  }
}

function saveNamedProject() {
  let name = projectNameInput.value.trim();
  if (name === "") {
    name = currentDesign.customText.brand + " (" + THEME_LABELS[currentDesign.theme] + ")";
  }

  const list = getMyDesigns();
  const newProject = {
    id: "proj_" + Date.now(),
    name: name,
    design: cloneDesign(currentDesign)
  };
  list.unshift(newProject);

  try {
    saveMyDesignsList(list);
    projectNameInput.value = "";
    renderMyDesigns();
    setSavedBadge("Saved: " + name, true);
    showToast("Saved project to My Designs!");
  } catch (error) {
    showToast("Storage full — try removing a large image or old design.");
  }
}

// --------------------------------------------------------------------------
// 8. Export Engine (Generates Standalone index.html, style.css, script.js)
// --------------------------------------------------------------------------

// Generates the standalone index.html for the user's finished website
function buildExportHtml() {
  const tpl = TEMPLATES[currentDesign.template];
  const text = currentDesign.customText;

  // Build navigation links
  let navLinks = "";
  navLinks = navLinks + '        <a href="#home">Home</a>\n';
  if (currentDesign.showHighlights) {
    navLinks = navLinks + '        <a href="#highlights">Highlights</a>\n';
  }
  if (currentDesign.showCards) {
    navLinks = navLinks + '        <a href="#featured">' + escapeHtml(text.sectionTitle) + "</a>\n";
  }
  navLinks = navLinks + '        <a href="#contact" class="nav-cta">' + escapeHtml(tpl.navAction) + "</a>";

  // Optional uploaded hero image (embedded directly as a Data URL)
  let imageBlock = "";
  if (currentDesign.heroImage) {
    imageBlock =
      '\n      <div class="hero-image-wrap">\n' +
      '        <img src="' + currentDesign.heroImage + '" alt="' + escapeHtml(text.brand) + ' banner" class="hero-image">\n' +
      "      </div>";
  }

  // Optional highlights strip
  let highlightsSection = "";
  if (currentDesign.showHighlights) {
    let items = "";
    for (let i = 0; i < tpl.highlights.length; i++) {
      const h = tpl.highlights[i];
      items =
        items +
        '        <div class="highlight-item">\n' +
        '          <strong class="highlight-value">' + escapeHtml(h.value) + "</strong>\n" +
        '          <span class="highlight-label">' + escapeHtml(h.label) + "</span>\n" +
        "        </div>\n";
    }
    highlightsSection =
      '\n    <section id="highlights" class="highlights">\n' +
      '      <div class="container highlights-grid">\n' +
      items +
      "      </div>\n" +
      "    </section>\n";
  }

  // Optional cards section
  let cardsSection = "";
  if (currentDesign.showCards) {
    let cards = "";
    for (let i = 0; i < tpl.cards.length; i++) {
      const c = tpl.cards[i];
      cards =
        cards +
        '        <article class="card">\n' +
        '          <span class="card-tag">' + escapeHtml(c.tag) + "</span>\n" +
        "          <h3>" + escapeHtml(c.title) + "</h3>\n" +
        "          <p>" + escapeHtml(c.text) + "</p>\n" +
        '          <span class="card-meta">' + escapeHtml(c.meta) + "</span>\n" +
        "        </article>\n";
    }
    cardsSection =
      '\n    <section id="featured" class="section">\n' +
      '      <div class="container">\n' +
      '        <div class="section-head">\n' +
      "          <h2>" + escapeHtml(text.sectionTitle) + "</h2>\n" +
      "          <p>" + escapeHtml(tpl.sectionSub) + "</p>\n" +
      "        </div>\n" +
      '        <div class="cards-grid cols-' + currentDesign.cardColumns + '">\n' +
      cards +
      "        </div>\n" +
      "      </div>\n" +
      "    </section>\n";
  }

  // Contact / action section
  const contactSection =
    '\n    <section id="contact" class="section contact-section">\n' +
    '      <div class="container contact-box">\n' +
    "        <h2>Get in Touch with " + escapeHtml(text.brand) + "</h2>\n" +
    "        <p>" + escapeHtml(text.footerText) + "</p>\n" +
    '        <button type="button" id="ctaActionBtn" class="btn btn-primary">' + escapeHtml(text.primaryBtn) + "</button>\n" +
    '        <p id="ctaFeedback" class="cta-feedback" aria-live="polite"></p>\n' +
    "      </div>\n" +
    "    </section>\n";

  // Optional footer
  let footerSection = "";
  if (currentDesign.showFooter) {
    footerSection =
      '\n  <footer class="site-footer">\n' +
      '    <div class="container footer-inner">\n' +
      "      <strong>" + escapeHtml(text.brand) + "</strong>\n" +
      "      <span>" + escapeHtml(text.footerText) + "</span>\n" +
      "    </div>\n" +
      "  </footer>\n";
  }

  return (
    "<!DOCTYPE html>\n" +
    '<html lang="en">\n' +
    "<head>\n" +
    '  <meta charset="UTF-8">\n' +
    '  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
    "  <title>" + escapeHtml(text.brand) + "</title>\n" +
    '  <link rel="stylesheet" href="style.css">\n' +
    "</head>\n" +
    "<body>\n" +
    '  <header class="site-header">\n' +
    '    <div class="container nav-inner">\n' +
    '      <a href="#home" class="brand">' + escapeHtml(text.brand) + "</a>\n" +
    '      <button type="button" id="menuToggle" class="menu-toggle" aria-label="Toggle menu" aria-expanded="false">Menu</button>\n' +
    '      <nav id="siteNav" class="site-nav" aria-label="Main navigation">\n' +
    navLinks + "\n" +
    "      </nav>\n" +
    "    </div>\n" +
    "  </header>\n\n" +
    "  <main>\n" +
    '    <section id="home" class="hero hero-' + currentDesign.heroAlign + '">\n' +
    '      <div class="container hero-inner">\n' +
    '        <span class="kicker">' + escapeHtml(text.kicker) + "</span>\n" +
    "        <h1>" + escapeHtml(text.headline) + "</h1>\n" +
    '        <p class="hero-desc">' + escapeHtml(text.description) + "</p>\n" +
    '        <div class="hero-actions">\n' +
    '          <a href="#contact" class="btn btn-primary">' + escapeHtml(text.primaryBtn) + "</a>\n" +
    '          <a href="' + (currentDesign.showCards ? "#featured" : "#contact") + '" class="btn btn-secondary">' + escapeHtml(text.secondaryBtn) + "</a>\n" +
    "        </div>" + imageBlock + "\n" +
    "      </div>\n" +
    "    </section>\n" +
    highlightsSection +
    cardsSection +
    contactSection +
    "  </main>\n" +
    footerSection +
    '\n  <script src="script.js"></script>\n' +
    "</body>\n" +
    "</html>\n"
  );
}

// Generates the standalone style.css matching the user's theme, colors, font, buttons, and layout
function buildExportCss() {
  const palette = THEME_PALETTES[currentDesign.theme] || THEME_PALETTES.dark;
  const fontStack = FONT_STACKS[currentDesign.font] || FONT_STACKS.sans;
  const btnRadius = BUTTON_RADII[currentDesign.buttonStyle] || "10px";
  const heroTextAlign = currentDesign.heroAlign === "center" ? "center" : "left";
  const heroAlignItems = currentDesign.heroAlign === "center" ? "center" : "flex-start";
  const cardCols = currentDesign.cardColumns === 2 ? 2 : 3;

  return (
    "/* Exported Standalone Website Stylesheet */\n" +
    ":root {\n" +
    "  --primary: " + currentDesign.primaryColor + ";\n" +
    "  --bg: " + palette.bg + ";\n" +
    "  --surface: " + palette.surface + ";\n" +
    "  --text: " + palette.text + ";\n" +
    "  --muted: " + palette.muted + ";\n" +
    "  --border: " + palette.border + ";\n" +
    "  --btn-radius: " + btnRadius + ";\n" +
    "  --font-main: " + fontStack + ";\n" +
    "}\n\n" +
    "*, *::before, *::after { box-sizing: border-box; }\n" +
    "html { scroll-behavior: smooth; }\n" +
    "body {\n" +
    "  margin: 0;\n" +
    "  font-family: var(--font-main);\n" +
    "  background: var(--bg);\n" +
    "  color: var(--text);\n" +
    "  line-height: 1.6;\n" +
    "}\n" +
    "a { color: inherit; text-decoration: none; }\n" +
    "h1, h2, h3, p { margin: 0; }\n" +
    ".container { width: 100%; max-width: 1120px; margin: 0 auto; padding: 0 24px; }\n\n" +
    "/* Header & Navigation */\n" +
    ".site-header {\n" +
    "  position: sticky;\n" +
    "  top: 0;\n" +
    "  z-index: 100;\n" +
    "  background: var(--surface);\n" +
    "  border-bottom: 1px solid var(--border);\n" +
    "}\n" +
    ".nav-inner {\n" +
    "  display: flex;\n" +
    "  align-items: center;\n" +
    "  justify-content: space-between;\n" +
    "  min-height: 70px;\n" +
    "  gap: 16px;\n" +
    "}\n" +
    ".brand { font-size: 1.18rem; font-weight: 800; letter-spacing: -0.02em; }\n" +
    ".site-nav { display: flex; align-items: center; gap: 18px; font-size: 0.94rem; }\n" +
    ".site-nav a:hover { color: var(--primary); }\n" +
    ".nav-cta {\n" +
    "  padding: 9px 18px;\n" +
    "  background: var(--primary);\n" +
    "  color: #ffffff;\n" +
    "  font-weight: 700;\n" +
    "  border-radius: var(--btn-radius);\n" +
    "}\n" +
    ".site-nav .nav-cta:hover { color: #ffffff; opacity: 0.92; }\n" +
    ".menu-toggle {\n" +
    "  display: none;\n" +
    "  padding: 8px 14px;\n" +
    "  border: 1px solid var(--border);\n" +
    "  border-radius: var(--btn-radius);\n" +
    "  background: transparent;\n" +
    "  color: var(--text);\n" +
    "  font-weight: 600;\n" +
    "  cursor: pointer;\n" +
    "}\n\n" +
    "/* Hero */\n" +
    ".hero {\n" +
    "  padding: 84px 0;\n" +
    "  border-bottom: 1px solid var(--border);\n" +
    "  background: radial-gradient(circle at top right, color-mix(in srgb, var(--primary) 22%, transparent), transparent 62%);\n" +
    "}\n" +
    ".hero-inner {\n" +
    "  display: flex;\n" +
    "  flex-direction: column;\n" +
    "  align-items: " + heroAlignItems + ";\n" +
    "  text-align: " + heroTextAlign + ";\n" +
    "  gap: 18px;\n" +
    "}\n" +
    ".kicker {\n" +
    "  display: inline-block;\n" +
    "  padding: 5px 14px;\n" +
    "  border-radius: 999px;\n" +
    "  font-size: 0.76rem;\n" +
    "  font-weight: 700;\n" +
    "  text-transform: uppercase;\n" +
    "  letter-spacing: 0.08em;\n" +
    "  color: var(--primary);\n" +
    "  border: 1px solid var(--primary);\n" +
    "}\n" +
    ".hero h1 {\n" +
    "  font-size: clamp(2.2rem, 5vw, 3.6rem);\n" +
    "  line-height: 1.1;\n" +
    "  letter-spacing: -0.025em;\n" +
    "  max-width: 720px;\n" +
    "}\n" +
    ".hero-desc { max-width: 600px; color: var(--muted); font-size: 1.08rem; }\n" +
    ".hero-actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: " + (heroAlignItems === "center" ? "center" : "flex-start") + "; }\n" +
    ".hero-image-wrap {\n" +
    "  width: 100%;\n" +
    "  max-width: 780px;\n" +
    "  margin-top: 16px;\n" +
    "  border-radius: 16px;\n" +
    "  overflow: hidden;\n" +
    "  border: 1px solid var(--border);\n" +
    "}\n" +
    ".hero-image { width: 100%; max-height: 420px; object-fit: cover; display: block; }\n\n" +
    "/* Buttons */\n" +
    ".btn {\n" +
    "  display: inline-block;\n" +
    "  padding: 12px 24px;\n" +
    "  font-size: 0.95rem;\n" +
    "  font-weight: 700;\n" +
    "  border-radius: var(--btn-radius);\n" +
    "  border: 1px solid transparent;\n" +
    "  cursor: pointer;\n" +
    "  transition: transform 0.2s ease, opacity 0.2s ease;\n" +
    "}\n" +
    ".btn:hover { transform: translateY(-2px); }\n" +
    ".btn-primary { background: var(--primary); color: #ffffff; }\n" +
    ".btn-secondary { background: transparent; color: var(--text); border-color: var(--border); }\n\n" +
    "/* Highlights */\n" +
    ".highlights { background: var(--surface); border-bottom: 1px solid var(--border); padding: 26px 0; }\n" +
    ".highlights-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; text-align: " + heroTextAlign + "; }\n" +
    ".highlight-item { display: flex; flex-direction: column; gap: 2px; }\n" +
    ".highlight-value { font-size: 1.2rem; color: var(--primary); }\n" +
    ".highlight-label { font-size: 0.85rem; color: var(--muted); }\n\n" +
    "/* Cards Section */\n" +
    ".section { padding: 72px 0; }\n" +
    ".section-head { margin-bottom: 28px; display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 10px; }\n" +
    ".section-head h2 { font-size: 1.9rem; }\n" +
    ".section-head p { color: var(--muted); }\n" +
    ".cards-grid { display: grid; grid-template-columns: repeat(" + cardCols + ", 1fr); gap: 20px; }\n" +
    ".card {\n" +
    "  padding: 24px;\n" +
    "  border-radius: 14px;\n" +
    "  background: var(--surface);\n" +
    "  border: 1px solid var(--border);\n" +
    "  display: flex;\n" +
    "  flex-direction: column;\n" +
    "  gap: 10px;\n" +
    "}\n" +
    ".card-tag { font-size: 0.72rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--primary); }\n" +
    ".card h3 { font-size: 1.16rem; }\n" +
    ".card p { color: var(--muted); font-size: 0.94rem; }\n" +
    ".card-meta { margin-top: auto; padding-top: 10px; border-top: 1px solid var(--border); font-weight: 700; font-size: 0.9rem; }\n\n" +
    "/* Contact & Footer */\n" +
    ".contact-section { border-top: 1px solid var(--border); background: var(--surface); }\n" +
    ".contact-box { text-align: center; display: flex; flex-direction: column; align-items: center; gap: 14px; }\n" +
    ".contact-box p { color: var(--muted); }\n" +
    ".cta-feedback { color: var(--primary); font-weight: 600; min-height: 24px; }\n" +
    ".site-footer { border-top: 1px solid var(--border); padding: 24px 0; font-size: 0.88rem; color: var(--muted); }\n" +
    ".footer-inner { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px; }\n\n" +
    "/* Responsive Design */\n" +
    "@media (max-width: 768px) {\n" +
    "  .menu-toggle { display: inline-block; }\n" +
    "  .site-nav {\n" +
    "    display: none;\n" +
    "    position: absolute;\n" +
    "    top: 70px;\n" +
    "    left: 0;\n" +
    "    right: 0;\n" +
    "    flex-direction: column;\n" +
    "    align-items: stretch;\n" +
    "    padding: 16px 24px 22px;\n" +
    "    background: var(--surface);\n" +
    "    border-bottom: 1px solid var(--border);\n" +
    "  }\n" +
    "  .site-nav.is-open { display: flex; }\n" +
    "  .highlights-grid, .cards-grid { grid-template-columns: 1fr; }\n" +
    "  .hero { padding: 56px 0; }\n" +
    "}\n" +
    "@media (prefers-reduced-motion: reduce) {\n" +
    "  html { scroll-behavior: auto; }\n" +
    "  * { transition: none !important; }\n" +
    "}\n"
  );
}

// Generates ONLY the minimal JavaScript needed by the exported website
function buildExportJs() {
  const brandSafe = JSON.stringify(currentDesign.customText.brand);

  return (
    "/* Standalone Website JavaScript */\n" +
    'const menuToggle = document.getElementById("menuToggle");\n' +
    'const siteNav = document.getElementById("siteNav");\n' +
    'const navLinks = document.querySelectorAll(".site-nav a");\n' +
    'const ctaActionBtn = document.getElementById("ctaActionBtn");\n' +
    'const ctaFeedback = document.getElementById("ctaFeedback");\n\n' +
    "// Mobile menu toggle\n" +
    "if (menuToggle && siteNav) {\n" +
    '  menuToggle.addEventListener("click", function () {\n' +
    '    const isOpen = siteNav.classList.toggle("is-open");\n' +
    '    menuToggle.setAttribute("aria-expanded", String(isOpen));\n' +
    "  });\n" +
    "}\n\n" +
    "// Close mobile menu after clicking a link\n" +
    "for (let i = 0; i < navLinks.length; i++) {\n" +
    '  navLinks[i].addEventListener("click", function () {\n' +
    "    if (siteNav && menuToggle) {\n" +
    '      siteNav.classList.remove("is-open");\n' +
    '      menuToggle.setAttribute("aria-expanded", "false");\n' +
    "    }\n" +
    "  });\n" +
    "}\n\n" +
    "// Simple CTA feedback message\n" +
    "if (ctaActionBtn && ctaFeedback) {\n" +
    '  ctaActionBtn.addEventListener("click", function () {\n' +
    '    ctaFeedback.textContent = "Thanks for visiting " + ' + brandSafe + ' + "! Connect this button to your real email or booking link.";\n' +
    "  });\n" +
    "}\n"
  );
}

// Triggers a real browser file download using Blob + a temporary <a> tag
function downloadTextFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Release temporary object URL memory shortly after download starts
  setTimeout(function () {
    URL.revokeObjectURL(url);
  }, 1000);
}

// Updates the code viewer inside the Export modal
function renderExportCodePreview() {
  for (let i = 0; i < exportTabButtons.length; i++) {
    const tab = exportTabButtons[i];
    const tabName = tab.getAttribute("data-export-tab");
    if (tabName === activeExportTab) {
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
    } else {
      tab.classList.remove("active");
      tab.setAttribute("aria-selected", "false");
    }
  }

  if (activeExportTab === "html") {
    exportCodePreview.textContent = buildExportHtml();
  } else if (activeExportTab === "css") {
    exportCodePreview.textContent = buildExportCss();
  } else {
    exportCodePreview.textContent = buildExportJs();
  }
}

function openExportModal() {
  renderExportCodePreview();
  exportModal.classList.remove("hidden");
  closeExportModalBtn.focus();
}

function closeExportModal() {
  exportModal.classList.add("hidden");
}

// Downloads index.html, style.css, and script.js with small delays
function downloadAllWebsiteFiles() {
  downloadTextFile("index.html", buildExportHtml(), "text/html;charset=utf-8");

  setTimeout(function () {
    downloadTextFile("style.css", buildExportCss(), "text/css;charset=utf-8");
  }, 450);

  setTimeout(function () {
    downloadTextFile("script.js", buildExportJs(), "text/javascript;charset=utf-8");
    showToast("Downloaded index.html, style.css, and script.js!");
  }, 900);
}

// --------------------------------------------------------------------------
// 9. Copy Summary Helper
// --------------------------------------------------------------------------
function copySummaryFallback(text) {
  const tempTextarea = document.createElement("textarea");
  tempTextarea.value = text;
  document.body.appendChild(tempTextarea);
  tempTextarea.select();
  document.execCommand("copy");
  document.body.removeChild(tempTextarea);
}

function copySummary() {
  const textToCopy = buildSummaryText();
  designSummaryOutput.textContent = textToCopy;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(textToCopy).then(
      function () {
        showToast("Design summary copied!");
      },
      function () {
        copySummaryFallback(textToCopy);
        showToast("Design summary copied!");
      }
    );
  } else {
    copySummaryFallback(textToCopy);
    showToast("Design summary copied!");
  }
}

// --------------------------------------------------------------------------
// 10. Event Listeners
// --------------------------------------------------------------------------

// Mobile navbar menu toggle
navToggle.addEventListener("click", function () {
  const isOpen = navMenu.classList.toggle("is-open");
  navToggle.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].addEventListener("click", function () {
    navMenu.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
}

// Template gallery buttons
for (let i = 0; i < templateGalleryBtns.length; i++) {
  templateGalleryBtns[i].addEventListener("click", function () {
    selectTemplate(this.getAttribute("data-select-template"), true);
  });
}

// Template dropdown
templateSelect.addEventListener("change", function () {
  selectTemplate(templateSelect.value, false);
});

// Undo & Redo buttons
undoBtn.addEventListener("click", undoDesign);
redoBtn.addEventListener("click", redoDesign);

// Theme buttons
for (let i = 0; i < themeButtons.length; i++) {
  themeButtons[i].addEventListener("click", function () {
    recordHistory();
    currentDesign.theme = this.getAttribute("data-theme");
    setSavedBadge("Unsaved changes", false);
    applyDesign();
  });
}

// Color picker input (record undo step once when user focuses/starts changing)
primaryColorInput.addEventListener("focus", function () {
  primaryColorInput._historySaved = false;
});

primaryColorInput.addEventListener("input", function () {
  if (!primaryColorInput._historySaved) {
    recordHistory();
    primaryColorInput._historySaved = true;
  }
  currentDesign.primaryColor = primaryColorInput.value;
  setSavedBadge("Unsaved changes", false);
  applyDesign();
});

// Preset color swatches
for (let i = 0; i < swatchButtons.length; i++) {
  swatchButtons[i].addEventListener("click", function () {
    recordHistory();
    currentDesign.primaryColor = this.getAttribute("data-color");
    setSavedBadge("Unsaved changes", false);
    applyDesign();
  });
}

// Font dropdown
fontSelect.addEventListener("change", function () {
  recordHistory();
  currentDesign.font = fontSelect.value;
  setSavedBadge("Unsaved changes", false);
  applyDesign();
});

// Button style buttons
for (let i = 0; i < buttonStyleButtons.length; i++) {
  buttonStyleButtons[i].addEventListener("click", function () {
    recordHistory();
    currentDesign.buttonStyle = this.getAttribute("data-btn-style");
    setSavedBadge("Unsaved changes", false);
    applyDesign();
  });
}

// Device preview buttons
for (let i = 0; i < deviceButtons.length; i++) {
  deviceButtons[i].addEventListener("click", function () {
    currentDesign.device = this.getAttribute("data-device");
    applyDesign();
  });
}

// Text editing inputs helper
function bindTextInput(inputEl, fieldKey) {
  inputEl.addEventListener("focus", function () {
    inputEl._historySaved = false;
  });

  inputEl.addEventListener("input", function () {
    if (!inputEl._historySaved) {
      recordHistory();
      inputEl._historySaved = true;
    }
    currentDesign.customText[fieldKey] = inputEl.value;
    setSavedBadge("Unsaved changes", false);
    renderPreview();
    updateSummary(false);
  });
}

bindTextInput(brandInput, "brand");
bindTextInput(kickerInput, "kicker");
bindTextInput(headlineInput, "headline");
bindTextInput(descriptionInput, "description");
bindTextInput(primaryBtnInput, "primaryBtn");
bindTextInput(secondaryBtnInput, "secondaryBtn");
bindTextInput(sectionTitleInput, "sectionTitle");
bindTextInput(footerInput, "footerText");

// Hero Image Upload (reads file as Data URL so it embeds in exported index.html)
heroImageInput.addEventListener("change", function () {
  const file = heroImageInput.files && heroImageInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (event) {
    recordHistory();
    currentDesign.heroImage = event.target.result;
    setSavedBadge("Unsaved changes", false);
    applyDesign();
    showToast("Hero image added to your website!");
  };
  reader.readAsDataURL(file);
});

removeImageBtn.addEventListener("click", function () {
  recordHistory();
  currentDesign.heroImage = "";
  heroImageInput.value = "";
  setSavedBadge("Unsaved changes", false);
  applyDesign();
  showToast("Hero image removed.");
});

// Hero alignment buttons
for (let i = 0; i < heroAlignButtons.length; i++) {
  heroAlignButtons[i].addEventListener("click", function () {
    recordHistory();
    currentDesign.heroAlign = this.getAttribute("data-hero-align");
    setSavedBadge("Unsaved changes", false);
    applyDesign();
  });
}

// Card column buttons
for (let i = 0; i < cardColButtons.length; i++) {
  cardColButtons[i].addEventListener("click", function () {
    recordHistory();
    currentDesign.cardColumns = Number(this.getAttribute("data-card-cols"));
    setSavedBadge("Unsaved changes", false);
    applyDesign();
  });
}

// Section visibility checkboxes
toggleHighlights.addEventListener("change", function () {
  recordHistory();
  currentDesign.showHighlights = toggleHighlights.checked;
  setSavedBadge("Unsaved changes", false);
  applyDesign();
});

toggleCards.addEventListener("change", function () {
  recordHistory();
  currentDesign.showCards = toggleCards.checked;
  setSavedBadge("Unsaved changes", false);
  applyDesign();
});

toggleFooter.addEventListener("change", function () {
  recordHistory();
  currentDesign.showFooter = toggleFooter.checked;
  setSavedBadge("Unsaved changes", false);
  applyDesign();
});

// Save Project / Quick Save / Reset / Summary
saveProjectBtn.addEventListener("click", saveNamedProject);
saveDesignBtn.addEventListener("click", saveDesign);
resetDesignBtn.addEventListener("click", resetDesign);

generateSummaryBtn.addEventListener("click", function () {
  updateSummary(true);
  showToast("Design summary generated!");
});

copySummaryBtn.addEventListener("click", copySummary);

// Export / Download Website modal events
downloadWebsiteBtn.addEventListener("click", openExportModal);
toolbarDownloadBtn.addEventListener("click", openExportModal);
closeExportModalBtn.addEventListener("click", closeExportModal);

exportModal.addEventListener("click", function (event) {
  if (event.target === exportModal) {
    closeExportModal();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !exportModal.classList.contains("hidden")) {
    closeExportModal();
  }
});

downloadAllBtn.addEventListener("click", downloadAllWebsiteFiles);

downloadHtmlBtn.addEventListener("click", function () {
  downloadTextFile("index.html", buildExportHtml(), "text/html;charset=utf-8");
  showToast("Downloaded index.html!");
});

downloadCssBtn.addEventListener("click", function () {
  downloadTextFile("style.css", buildExportCss(), "text/css;charset=utf-8");
  showToast("Downloaded style.css!");
});

downloadJsBtn.addEventListener("click", function () {
  downloadTextFile("script.js", buildExportJs(), "text/javascript;charset=utf-8");
  showToast("Downloaded script.js!");
});

for (let i = 0; i < exportTabButtons.length; i++) {
  exportTabButtons[i].addEventListener("click", function () {
    activeExportTab = this.getAttribute("data-export-tab");
    renderExportCodePreview();
  });
}

// --------------------------------------------------------------------------
// 11. Initialize App on Page Load
// --------------------------------------------------------------------------
loadSavedDesign();
renderMyDesigns();
applyDesign();
script.js
