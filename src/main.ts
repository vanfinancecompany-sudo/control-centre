import "./styles.css";
import { icon, type IconName } from "./icons";
import { sections, urls, type Shortcut, type ShortcutSection } from "./shortcuts";

type AppKey = "marketing" | "main";
type Screen = "both" | "shortcuts";
type Layout = "side" | "stacked";

const apps: Record<AppKey, { name: string; url: string; icon: IconName }> = {
  marketing: { name: "Marketing CRM", url: urls.marketingCrm, icon: "spark" },
  main: { name: "Main CRM", url: urls.mainCrm, icon: "user" },
};
const keys: AppKey[] = ["marketing", "main"];
const HOME_MESSAGE = "control-centre:shortcuts";
const PORTAL_MESSAGE = "main-crm:portal";
const SMALLEST = 24;

/* ------------------------------------------------- What this browser remembers */

const store = {
  get(name: string) {
    try {
      return localStorage.getItem(`control-centre:${name}`);
    } catch {
      return null;
    }
  },
  set(name: string, value: string) {
    try {
      localStorage.setItem(`control-centre:${name}`, value);
    } catch {
      // Private windows may refuse. The page still works, it just will not remember.
    }
  },
};

const limit = (value: number) => Math.min(100 - SMALLEST, Math.max(SMALLEST, value));

const state = {
  screen: (store.get("screen") === "shortcuts" ? "shortcuts" : "both") as Screen,
  layout: (store.get("layout") === "stacked" ? "stacked" : "side") as Layout,
  first: (store.get("first") === "main" ? "main" : "marketing") as AppKey,
  size: limit(Number(store.get("size")) || 50),
  full: null as AppKey | null,
  // On a phone only one CRM fits, so this is the one being shown.
  phone: (store.get("phone") === "main" ? "main" : "marketing") as AppKey,
};

/* ---------------------------------------------------------------- The page */

const appFor = (card: Shortcut): AppKey | null =>
  card.envKey === "VITE_MARKETING_CRM_URL" ? "marketing" : card.envKey === "VITE_MAIN_CRM_URL" ? "main" : null;

function cardTemplate(card: Shortcut) {
  const url = card.fallback?.trim() ?? "";
  const words = `
    <span class="card__icon">${icon(card.icon)}</span>
    <span class="card__words"><strong>${card.title}</strong><small>${card.description}</small></span>`;
  if (!url) return `<div class="card is-off">${words}<em>Coming soon</em></div>`;
  const app = appFor(card);
  return app
    ? `<a class="card" href="${url}" data-open="${app}">${words}</a>`
    : `<a class="card" href="${url}" target="_blank" rel="noopener">${words}<span class="card__out">${icon("open")}</span></a>`;
}

const sectionTemplate = (section: ShortcutSection) => `
  <section class="group">
    <h2>${section.title}</h2>
    <div class="grid">${section.cards.map(cardTemplate).join("")}</div>
  </section>`;

const halfTemplate = (key: AppKey) => `
  <section class="half" data-app="${key}" aria-label="${apps[key].name}">
    <header class="half__bar">
      <span class="half__name">${icon(apps[key].icon)}${apps[key].name}${key === "main" ? '<b class="waiting" role="status" hidden></b>' : ""}</span>
      <button type="button" class="tool" data-do="reload" data-app="${key}" title="Start ${apps[key].name} again">${icon("refresh")}<span>Reload</span></button>
      <a class="tool" href="${apps[key].url}" target="_blank" rel="noopener" title="Open ${apps[key].name} in its own tab">${icon("open")}<span>Own tab</span></a>
      <button type="button" class="tool" data-do="full" data-app="${key}"></button>
    </header>
    <div class="half__page"><p class="half__wait" role="status"><i></i>Opening ${apps[key].name}</p></div>
  </section>`;

const tab = (attrs: string, name: IconName, words: string) =>
  `<button type="button" class="tab" ${attrs}>${icon(name)}<span>${words}</span></button>`;

const root = document.querySelector<HTMLDivElement>("#app")!;
root.innerHTML = `
  <header class="bar">
    <span class="brand"><i>${icon("grid")}</i><strong>Control Centre</strong></span>
    <nav class="tabs" aria-label="View">
      ${tab('data-screen="both"', "columns", "Both CRMs")}
      ${keys.map((key) => tab(`data-phone="${key}"`, apps[key].icon, apps[key].name)).join("")}
      ${tab('data-screen="shortcuts"', "grid", "Shortcuts")}
    </nav>
    <div class="arrange" role="group" aria-label="Arrange the two CRMs">
      ${tab('data-do="alerts" hidden title="Let the Main CRM show an alert when someone starts an application"', "bell", "Turn on alerts")}
      ${tab('data-layout="side"', "columns", "Side by side")}
      ${tab('data-layout="stacked"', "stack", "One above the other")}
      ${tab('data-do="swap"', "swap", "Swap over")}
    </div>
  </header>
  <main class="stage" id="both">
    ${halfTemplate("marketing")}
    <div class="divider" role="separator" tabindex="0" aria-label="Drag to change the size of each half" aria-valuemin="${SMALLEST}" aria-valuemax="${100 - SMALLEST}"><i></i></div>
    ${halfTemplate("main")}
  </main>
  <main class="home" id="shortcuts">
    <div class="home__top"><h1>Shortcuts</h1><p>CRM pages open in their half of the screen. Everything else opens in a new tab.</p></div>
    ${sections.map(sectionTemplate).join("")}
  </main>`;

const all = <T extends HTMLElement>(selector: string) => [...root.querySelectorAll<T>(selector)];
const half = (key: AppKey) => root.querySelector<HTMLElement>(`.half[data-app="${key}"]`)!;
const divider = root.querySelector<HTMLElement>(".divider")!;
const stage = root.querySelector<HTMLElement>(".stage")!;

/* ------------------------------------------------------ Drawing the choices */

function draw() {
  root.dataset.screen = state.screen;
  root.dataset.layout = state.layout;
  root.dataset.first = state.first;
  root.dataset.phone = state.phone;
  root.dataset.full = state.full ?? "";
  stage.style.setProperty("--size", String(state.size));
  divider.setAttribute("aria-valuenow", String(Math.round(state.size)));
  divider.setAttribute("aria-orientation", state.layout === "side" ? "vertical" : "horizontal");
  for (const button of all<HTMLButtonElement>("[data-screen].tab")) press(button, button.dataset.screen === state.screen);
  for (const button of all<HTMLButtonElement>("[data-layout].tab")) press(button, button.dataset.layout === state.layout);
  for (const button of all<HTMLButtonElement>("[data-phone].tab")) press(button, state.screen === "both" && button.dataset.phone === state.phone);
  for (const button of all<HTMLButtonElement>('[data-do="full"]')) {
    const full = state.full === button.dataset.app;
    button.innerHTML = `${icon(full ? "shrink" : "expand")}<span>${full ? "Show both" : "Full size"}</span>`;
    button.title = full ? "Show both CRMs again" : `Give ${apps[button.dataset.app as AppKey].name} the whole screen`;
  }
  if (state.screen === "both") openBoth();
}

const press = (button: HTMLButtonElement, on: boolean) => button.setAttribute("aria-pressed", String(on));

function change(next: Partial<typeof state>) {
  Object.assign(state, next);
  for (const name of ["screen", "layout", "first", "size", "phone"] as const) store.set(name, String(state[name]));
  draw();
}

/* -------------------------------------------------------- Opening the CRMs */

const frames = new Map<AppKey, HTMLIFrameElement>();

function open(key: AppKey, url = apps[key].url) {
  const old = frames.get(key);
  // A page inside a page adds to the Back button's history if its address is changed, so a new one takes its place.
  old?.remove();
  const frame = document.createElement("iframe");
  frame.title = apps[key].name;
  frame.allow = "clipboard-read; clipboard-write; fullscreen; autoplay";
  frame.src = url;
  half(key).dataset.state = "opening";
  frame.addEventListener("load", () => (half(key).dataset.state = "open"), { once: true });
  half(key).querySelector(".half__page")!.append(frame);
  frames.set(key, frame);
  return frame;
}

// The CRMs share one small database, so they open one after the other instead of both at once.
let started = false;
function openBoth() {
  if (started) return;
  started = true;
  const [now, next] = isPhone() && state.phone === "marketing" ? (["marketing", "main"] as const) : (["main", "marketing"] as const);
  if (!frames.has(now)) open(now);
  if (frames.has(next)) return;
  let done = false;
  const go = () => {
    if (done || frames.has(next)) return;
    done = true;
    open(next);
  };
  frames.get(now)!.addEventListener("load", () => setTimeout(go, 1500), { once: true });
  setTimeout(go, 8000);
}

const isPhone = () => matchMedia("(max-width: 760px)").matches;

/* ----------------------------------------------------------------- Buttons */

root.addEventListener("click", (event) => {
  const target = event.target as HTMLElement;
  const link = target.closest<HTMLAnchorElement>("a[data-open]");
  if (link) {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const key = link.dataset.open as AppKey;
    // The plain "Main CRM" shortcut goes back to it as it was left. A shortcut to a page opens that page.
    if (!frames.has(key) || link.getAttribute("href") !== apps[key].url) open(key, link.href);
    change({ screen: "both", phone: key, full: state.full ? key : null });
    return;
  }
  const button = target.closest<HTMLButtonElement>("button");
  if (!button) return;
  const { screen, layout, phone, app, do: action } = button.dataset;
  const key = app as AppKey;
  if (screen) change({ screen: screen as Screen });
  if (layout) change({ layout: layout as Layout, full: null });
  if (phone) change({ screen: "both", phone: phone as AppKey });
  if (action === "swap") change({ first: state.first === "main" ? "marketing" : "main", size: 100 - state.size, full: null });
  if (action === "full") change({ full: state.full === key ? null : key });
  if (action === "reload") open(key);
  if (action === "alerts") void Notification.requestPermission().then(offerAlerts);
});

// The browser only lets the CRMs show desktop alerts in here if they are allowed for the Control Centre itself.
function offerAlerts() {
  root.querySelector<HTMLButtonElement>('[data-do="alerts"]')!.hidden = !("Notification" in window) || Notification.permission !== "default";
}

/* ----------------------------------------------------- Dragging the divider */

function sizeAt(event: PointerEvent) {
  const box = stage.getBoundingClientRect();
  return limit(state.layout === "side" ? ((event.clientX - box.left) / box.width) * 100 : ((event.clientY - box.top) / box.height) * 100);
}

divider.addEventListener("pointerdown", (event) => {
  divider.setPointerCapture(event.pointerId);
  root.classList.add("is-dragging");
});
divider.addEventListener("pointermove", (event) => {
  if (!divider.hasPointerCapture(event.pointerId)) return;
  state.size = sizeAt(event);
  stage.style.setProperty("--size", String(state.size));
});
divider.addEventListener("lostpointercapture", () => {
  root.classList.remove("is-dragging");
  // Close to the middle means the middle.
  change({ size: Math.abs(state.size - 50) < 1.5 ? 50 : state.size });
});
divider.addEventListener("dblclick", () => change({ size: 50 }));
divider.addEventListener("keydown", (event) => {
  const step = { ArrowLeft: -2, ArrowUp: -2, ArrowRight: 2, ArrowDown: 2 }[event.key];
  if (!step) return;
  event.preventDefault();
  change({ size: limit(state.size + step) });
});

/* ------------------------- "Control Centre" pressed inside one of the CRMs */

const trusted = new Set([location.origin, ...keys.map((key) => new URL(apps[key].url, location.href).origin)]);
window.addEventListener("message", (event) => {
  if (!trusted.has(event.origin)) return;
  if (event.data?.type === HOME_MESSAGE) change({ screen: "shortcuts" });
  if (event.data?.type === PORTAL_MESSAGE && event.origin === new URL(apps.main.url, location.href).origin) showWaiting(event.data.action);
});

/** How many My Van Hub customers need a reply, shown beside the Main CRM's name and in this tab's title. */
function showWaiting(value: unknown) {
  const count = Number.isSafeInteger(value) ? Math.min(999, Math.max(0, value as number)) : 0;
  const words = count === 1 ? "1 customer request" : `${count} customer requests`;
  for (const badge of all<HTMLElement>(".waiting")) {
    badge.hidden = !count;
    badge.textContent = count ? words : "";
  }
  const phone = root.querySelector<HTMLElement>('.tab[data-phone="main"] span')!;
  phone.textContent = count ? `Main CRM (${count})` : "Main CRM";
  document.title = count ? `(${count}) Control Centre` : "Control Centre";
}

function insideItself() {
  if (window.parent === window) return false;
  try {
    return window.parent.location.origin === location.origin;
  } catch {
    return false;
  }
}

if (insideItself()) {
  // The link opened the Control Centre inside its own half: show the shortcuts out there and put that half back.
  window.parent.postMessage({ type: HOME_MESSAGE }, location.origin);
  root.replaceChildren();
  history.back();
} else {
  offerAlerts();
  draw();
}
