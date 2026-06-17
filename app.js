const STORAGE_KEY = "daily-routine-entries-v2";
const CATEGORY_KEY = "daily-routine-active-category-v1";
const SCHEMA_KEY = "daily-routine-schema-v1";
const START_DATE_KEY = "2026-06-16";
const memoryStorage = {};
const CATEGORY_ORDER = ["praxe", "fyzické cvičení", "životospráva", "vnější vlivy", "hodnocení"];

let ROUTINES = [
  { id: "meditace", category: "praxe", name: "meditace", options: ["0 minut", "30 minut", "45 minut", "60 minut"] },
  { id: "pust", category: "životospráva", name: "půst", options: ["0 minut", "12 hodin", "18 hodin", "24 hodin"] },
  { id: "sauna", category: "životospráva", name: "sauna", options: ["ne", "ano"] },
  { id: "alkohol", category: "životospráva", name: "alkohol", options: ["0", "0.05", "0.1", "0.2"] },
  { id: "cigarety", category: "životospráva", name: "cigarety", options: ["0", "1-3", "4-7", "8 a více"] },
  { id: "dietni-chyba", category: "životospráva", name: "dietní chyba", options: ["ne", "ano"] },
  { id: "spanek", category: "životospráva", name: "spánek", options: ["do 5ti hodin", "6 hodin", "7 hodin", "8 hodin", "9 hodin", "10 hodin"] },
  { id: "samohana", category: "životospráva", name: "samohana", options: ["0", "0.2", "0.4", "1"] },
  { id: "mobil", category: "životospráva", name: "mobil", options: ["0 minut", "15 minut", "30 minut", "1 hodina", "2 hodiny"] },
  { id: "virus", category: "vnější vlivy", name: "virus", options: ["0", "0.2", "0.4", "1"] },
  { id: "faze-mesice", category: "vnější vlivy", name: "fáze měsíce", options: [], type: "moon" },
  { id: "vztahovy-stres", category: "vnější vlivy", name: "vztahový stres", options: ["0", "0.2", "0.4", "0.6", "0.8", "1"] },
  { id: "pracovni-stres", category: "vnější vlivy", name: "pracovní stres", options: ["0", "0.2", "0.4", "0.6", "0.8", "1"] },
  { id: "jiny-stres", category: "vnější vlivy", name: "jiný stres", options: ["0", "0.2", "0.4", "0.6", "0.8", "1"] },
  { id: "fyzicke-kondice", category: "hodnocení", name: "fyzické kondice", options: ["0", "0.2", "0.4", "0.6", "0.8", "1"] },
  { id: "psychicke-kondice", category: "hodnocení", name: "psychické kondice", options: ["0", "0.2", "0.4", "0.6", "0.8", "1"] },
  { id: "hladina-e", category: "hodnocení", name: "hladina E", options: ["0", "0.2", "0.4", "0.6", "0.8", "1"] },
  { id: "hladina-vedomi", category: "hodnocení", name: "hladina vědomí", options: ["0", "0.2", "0.4", "0.6", "0.8", "1"] },
  { id: "chi-kung", category: "fyzické cvičení", name: "chi-kung", options: ["0 minut", "20 minut"] },
  { id: "kalistenika", category: "fyzické cvičení", name: "kalistenika", options: ["0 minut", "20 minut", "40 minut", "60 minut"] },
  { id: "beh", category: "fyzické cvičení", name: "běh", options: ["0 km", "2 km", "4 km", "6 km"] },
];

const DEFAULT_ROUTINES = ROUTINES.map(cloneRoutine);
let customSchema = loadSchema();
let CATEGORIES = CATEGORY_ORDER.filter((category) =>
  ROUTINES.some((routine) => routine.category === category),
);
let TOTAL_ROUTINES = ROUTINES.length;

const elements = {
  menuButton: document.querySelector("#menuButton"),
  closeMenuButton: document.querySelector("#closeMenuButton"),
  menuPanel: document.querySelector("#menuPanel"),
  menuChoice: document.querySelector("#menuChoice"),
  reportsMenuButton: document.querySelector("#reportsMenuButton"),
  settingsMenuButton: document.querySelector("#settingsMenuButton"),
  reportsMenuSection: document.querySelector("#reportsMenuSection"),
  settingsMenuSection: document.querySelector("#settingsMenuSection"),
  previousDayButton: document.querySelector("#previousDayButton"),
  nextDayButton: document.querySelector("#nextDayButton"),
  selectedDayLabel: document.querySelector("#selectedDayLabel"),
  dateInput: document.querySelector("#dateInput"),
  categoryPosition: document.querySelector("#categoryPosition"),
  categoryProgress: document.querySelector("#categoryProgress"),
  categoryProgressBar: document.querySelector("#categoryProgressBar"),
  categoryTitle: document.querySelector("#categoryTitle"),
  routineList: document.querySelector("#routineList"),
  inlinePreviousCategoryButton: document.querySelector("#inlinePreviousCategoryButton"),
  inlineNextCategoryButton: document.querySelector("#inlineNextCategoryButton"),
  reportModeControl: document.querySelector("#reportModeControl"),
  reportRangeInput: document.querySelector("#reportRangeInput"),
  reportRangeLabel: document.querySelector("#reportRangeLabel"),
  reportFilterButton: document.querySelector("#reportFilterButton"),
  reportFilterPanel: document.querySelector("#reportFilterPanel"),
  reportFilterContent: document.querySelector("#reportFilterContent"),
  reportContent: document.querySelector("#reportContent"),
  categoryForm: document.querySelector("#categoryForm"),
  newCategoryName: document.querySelector("#newCategoryName"),
  renameCategoryForm: document.querySelector("#renameCategoryForm"),
  renameCategorySelect: document.querySelector("#renameCategorySelect"),
  renamedCategoryName: document.querySelector("#renamedCategoryName"),
  routineSchemaForm: document.querySelector("#routineSchemaForm"),
  routineCategorySelect: document.querySelector("#routineCategorySelect"),
  newRoutineName: document.querySelector("#newRoutineName"),
  newRoutineUnit: document.querySelector("#newRoutineUnit"),
  newRoutineType: document.querySelector("#newRoutineType"),
  newRoutineMin: document.querySelector("#newRoutineMin"),
  newRoutineMax: document.querySelector("#newRoutineMax"),
  renameRoutineForm: document.querySelector("#renameRoutineForm"),
  renameRoutineSelect: document.querySelector("#renameRoutineSelect"),
  renamedRoutineName: document.querySelector("#renamedRoutineName"),
  editRoutineForm: document.querySelector("#editRoutineForm"),
  editRoutineSelect: document.querySelector("#editRoutineSelect"),
  editRoutineUnit: document.querySelector("#editRoutineUnit"),
  editRoutineType: document.querySelector("#editRoutineType"),
  editRoutineMin: document.querySelector("#editRoutineMin"),
  editRoutineMax: document.querySelector("#editRoutineMax"),
  schemaStatus: document.querySelector("#schemaStatus"),
  exportButton: document.querySelector("#exportButton"),
  importInput: document.querySelector("#importInput"),
  backupStatus: document.querySelector("#backupStatus"),
  routineTemplate: document.querySelector("#routineTemplate"),
  moonTemplate: document.querySelector("#moonTemplate"),
  sliderRoutineTemplate: document.querySelector("#sliderRoutineTemplate"),
  booleanRoutineTemplate: document.querySelector("#booleanRoutineTemplate"),
};

let selectedDate = parseDateKey(getTodayKey());
let activeCategoryIndex = Number(readStorage(CATEGORY_KEY, "0"));
let activeReportMode = "table";
let reportRangeDays = 30;
let reportFilter = { categories: {}, routines: {} };
let activeMenuView = "";
let entries = loadEntries();

function loadEntries() {
  try {
    const stored = JSON.parse(readStorage(STORAGE_KEY, "{}"));
    return stored && typeof stored === "object" ? stored : {};
  } catch {
    return {};
  }
}

function saveEntries() {
  writeStorage(STORAGE_KEY, JSON.stringify(entries));
}

function readStorage(key, fallback = "") {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return memoryStorage[key] ?? fallback;
  }
}

function writeStorage(key, value) {
  memoryStorage[key] = value;

  try {
    localStorage.setItem(key, value);
  } catch {
  }
}

function cloneRoutine(routine) {
  return {
    ...routine,
    options: Array.isArray(routine.options) ? [...routine.options] : [],
  };
}

function loadSchema() {
  try {
    const stored = JSON.parse(readStorage(SCHEMA_KEY, "{}"));
    return {
      categories: Array.isArray(stored.categories) ? stored.categories : [],
      routines: Array.isArray(stored.routines) ? stored.routines : [],
      categoryRenames: stored.categoryRenames && typeof stored.categoryRenames === "object" ? stored.categoryRenames : {},
      routineRenames: stored.routineRenames && typeof stored.routineRenames === "object" ? stored.routineRenames : {},
      routineSettings:
        stored.routineSettings && typeof stored.routineSettings === "object" ? stored.routineSettings : {},
    };
  } catch {
    return { categories: [], routines: [], categoryRenames: {}, routineRenames: {}, routineSettings: {} };
  }
}

function saveSchema() {
  customSchema.categoryRenames ||= {};
  customSchema.routineRenames ||= {};
  customSchema.routineSettings ||= {};
  writeStorage(SCHEMA_KEY, JSON.stringify(customSchema));
}

function rebuildSchema() {
  customSchema.categoryRenames ||= {};
  customSchema.routineRenames ||= {};
  customSchema.routineSettings ||= {};
  const customRoutines = customSchema.routines.map(cloneRoutine);
  ROUTINES = [...DEFAULT_ROUTINES.map(cloneRoutine), ...customRoutines].map((routine) => {
    const renamedCategory = customSchema.categoryRenames[routine.category];
    const renamedRoutine = customSchema.routineRenames[routine.id];
    const settings = customSchema.routineSettings[routine.id] || {};

    return {
      ...routine,
      ...settings,
      category: renamedCategory || routine.category,
      name: renamedRoutine || routine.name,
    };
  });

  const orderedCategories = CATEGORY_ORDER.filter((category) =>
    ROUTINES.some((routine) => routine.category === (customSchema.categoryRenames[category] || category)),
  ).map((category) => customSchema.categoryRenames[category] || category);
  const customCategories = customSchema.categories.filter((category) => !orderedCategories.includes(category));
  const routineCategories = ROUTINES
    .map((routine) => routine.category)
    .filter((category) => !orderedCategories.includes(category) && !customCategories.includes(category));

  CATEGORIES = [...orderedCategories, ...customCategories, ...routineCategories];
  TOTAL_ROUTINES = ROUTINES.length;
}

function createIdFromName(name) {
  const normalized = name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  return `${normalized || "rutina"}-${Date.now().toString(36)}`;
}

function setSchemaStatus(message) {
  elements.schemaStatus.textContent = message;
}

function getBackupPayload() {
  return {
    app: "denni-rutiny",
    version: 2,
    exportedAt: new Date().toISOString(),
    routines: ROUTINES.map(({ id, category, name, options, type, unit, min, max }) => ({
      id,
      category,
      name,
      options,
      type: type || "select",
      unit,
      min,
      max,
    })),
    schema: customSchema,
    entries,
  };
}

function exportBackup() {
  const dateKey = getTodayKey();
  const payload = JSON.stringify(getBackupPayload(), null, 2);
  const blob = new Blob([payload], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `denni-rutiny-zaloha-${dateKey}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  setBackupStatus("Záloha stažena. Ulož ji do OneDrive.");
}

async function importBackup(file) {
  if (!file) {
    return;
  }

  try {
    const text = await file.text();
    const payload = JSON.parse(text);

    if (
      payload?.app !== "denni-rutiny" ||
      !payload.entries ||
      Array.isArray(payload.entries) ||
      typeof payload.entries !== "object"
    ) {
      throw new Error("Invalid backup");
    }

    entries = payload.entries;
    if (payload.schema) {
      customSchema = {
        categories: Array.isArray(payload.schema.categories) ? payload.schema.categories : [],
        routines: Array.isArray(payload.schema.routines) ? payload.schema.routines : [],
        categoryRenames:
          payload.schema.categoryRenames && typeof payload.schema.categoryRenames === "object"
            ? payload.schema.categoryRenames
            : {},
        routineRenames:
          payload.schema.routineRenames && typeof payload.schema.routineRenames === "object"
            ? payload.schema.routineRenames
            : {},
        routineSettings:
          payload.schema.routineSettings && typeof payload.schema.routineSettings === "object"
            ? payload.schema.routineSettings
            : {},
      };
      saveSchema();
    }
    saveEntries();
    setBackupStatus("Záloha načtena.");
    render();
  } catch {
    setBackupStatus("Soubor se nepodařilo načíst jako zálohu.");
  } finally {
    elements.importInput.value = "";
  }
}

function setBackupStatus(message) {
  elements.backupStatus.textContent = message;
}

function getTodayKey() {
  return toDateKey(new Date());
}

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function shiftDate(date, offset) {
  const shifted = new Date(date);
  shifted.setDate(shifted.getDate() + offset);
  return shifted;
}

function clampDate(date) {
  const startDate = parseDateKey(START_DATE_KEY);
  return date < startDate ? startDate : date;
}

function formatLongDate(date) {
  return new Intl.DateTimeFormat("cs-CZ", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}

function getDayEntry(dateKey) {
  if (!entries[dateKey]) {
    entries[dateKey] = {};
  }

  return entries[dateKey];
}

function getRoutineValue(dateKey, routineId) {
  return entries[dateKey]?.[routineId] || "";
}

function setRoutineValue(dateKey, routineId, value) {
  const dayEntry = getDayEntry(dateKey);
  if (value) {
    dayEntry[routineId] = value;
  } else {
    delete dayEntry[routineId];
  }

  saveEntries();
  moveToNextIncompleteCategory(dateKey);
  render();
}

function setMoonValue(dateKey, value) {
  const dayEntry = getDayEntry(dateKey);
  dayEntry["faze-mesice"] = value;
  saveEntries();
  render();
}

function getCompletion(dateKey, routines = ROUTINES) {
  const done = routines.filter((routine) => Boolean(getRoutineValue(dateKey, routine.id))).length;
  return {
    done,
    total: routines.length,
    complete: done === routines.length,
  };
}

function getFirstIncompleteCategoryIndex(dateKey, startIndex = 0) {
  for (let index = startIndex; index < CATEGORIES.length; index += 1) {
    const categoryRoutines = ROUTINES.filter((routine) => routine.category === CATEGORIES[index]);
    if (!getCompletion(dateKey, categoryRoutines).complete) {
      return index;
    }
  }

  return CATEGORIES.length - 1;
}

function moveToNextIncompleteCategory(dateKey) {
  const category = CATEGORIES[activeCategoryIndex];
  const categoryRoutines = ROUTINES.filter((routine) => routine.category === category);

  if (getCompletion(dateKey, categoryRoutines).complete) {
    activeCategoryIndex = getFirstIncompleteCategoryIndex(dateKey, activeCategoryIndex + 1);
  }
}

function selectDate(date) {
  selectedDate = clampDate(date);
  activeCategoryIndex = getFirstIncompleteCategoryIndex(toDateKey(selectedDate));
  render();
}

function getRoutineHint(routine, dateKey) {
  const value = getRoutineValue(dateKey, routine.id);

  if (routine.type === "moon") {
    return value ? "Automaticky doplněno" : "Doplní se automaticky z internetu.";
  }

  return value ? `Vybráno: ${value}` : "Vyber jednu z předdefinovaných možností.";
}

function renderDateControls() {
  const dateKey = toDateKey(selectedDate);
  elements.selectedDayLabel.textContent = formatLongDate(selectedDate);
  elements.dateInput.value = dateKey;
  elements.dateInput.min = START_DATE_KEY;
  elements.previousDayButton.disabled = dateKey <= START_DATE_KEY;
}

function renderOverdue() {
  const todayKey = getTodayKey();
  const yesterdayKey = toDateKey(shiftDate(parseDateKey(todayKey), -1));
  const yesterday = getCompletion(yesterdayKey);
  const selectedKey = toDateKey(selectedDate);

  if (selectedKey === todayKey && yesterday.done < yesterday.total) {
    elements.overduePanel.classList.remove("is-hidden");
    elements.overduePanel.textContent = `Včerejšek není celý vyplněný: chybí ${yesterday.total - yesterday.done} záznamů.`;
    return;
  }

  elements.overduePanel.classList.add("is-hidden");
  elements.overduePanel.textContent = "";
}

function renderCalendarStrip() {
  const selectedKey = toDateKey(selectedDate);
  const today = parseDateKey(getTodayKey());
  const days = Array.from({ length: 7 }, (_, index) => shiftDate(today, index - 5));

  elements.calendarStrip.replaceChildren();

  days.forEach((date) => {
    const dateKey = toDateKey(date);
    const completion = getCompletion(dateKey);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "calendar-day";
    button.classList.toggle("is-selected", dateKey === selectedKey);
    button.classList.toggle("is-complete", completion.complete);
    button.classList.toggle("is-missing", date < today && !completion.complete);
    button.innerHTML = `<span>${new Intl.DateTimeFormat("cs-CZ", { weekday: "short" }).format(date)}</span><strong>${date.getDate()}</strong>`;
    button.addEventListener("click", () => {
      selectDate(date);
    });
    elements.calendarStrip.append(button);
  });
}

function renderCategoryHeader() {
  const dateKey = toDateKey(selectedDate);
  const category = CATEGORIES[activeCategoryIndex];
  const routines = ROUTINES.filter((routine) => routine.category === category);
  const completion = getCompletion(dateKey, routines);
  const percent = completion.total === 0 ? 0 : Math.round((completion.done / completion.total) * 100);

  elements.categoryPosition.textContent = `${activeCategoryIndex + 1} / ${CATEGORIES.length}`;
  elements.categoryProgress.textContent = `${completion.done} z ${completion.total}`;
  elements.categoryTitle.textContent = category;
  elements.categoryProgressBar.style.width = `${percent}%`;
  elements.inlinePreviousCategoryButton.disabled = activeCategoryIndex === 0;
  elements.inlineNextCategoryButton.disabled = activeCategoryIndex === CATEGORIES.length - 1;
}

function renderRoutines() {
  const dateKey = toDateKey(selectedDate);
  const category = CATEGORIES[activeCategoryIndex];
  const routines = ROUTINES.filter((routine) => routine.category === category);
  elements.routineList.replaceChildren();

  routines.forEach((routine) => {
    if (routine.type === "moon") {
      renderMoonRoutine(routine, dateKey);
      return;
    }

    if (routine.type === "slider") {
      renderSliderRoutine(routine, dateKey);
      return;
    }

    if (routine.type === "boolean") {
      renderBooleanRoutine(routine, dateKey);
      return;
    }

    const item = elements.routineTemplate.content.firstElementChild.cloneNode(true);
    const value = getRoutineValue(dateKey, routine.id);
    const select = item.querySelector("select");

    item.classList.toggle("is-filled", Boolean(value));
    item.querySelector("h3").textContent = routine.name;
    item.querySelector("p").textContent = getRoutineHint(routine, dateKey);

    select.append(new Option("Vybrat možnost", ""));
    routine.options.forEach((option) => select.append(new Option(option, option)));
    select.value = value;
    select.addEventListener("change", () => setRoutineValue(dateKey, routine.id, select.value));

    elements.routineList.append(item);
  });
}

function renderSliderRoutine(routine, dateKey) {
  const item = elements.sliderRoutineTemplate.content.firstElementChild.cloneNode(true);
  const value = getRoutineValue(dateKey, routine.id);
  const range = item.querySelector("input");
  const output = item.querySelector("output");
  const min = Number(routine.min ?? 0);
  const max = Number(routine.max ?? 10);
  const currentValue = value === "" ? min : Number(value);

  item.classList.toggle("is-filled", value !== "");
  item.querySelector("h3").textContent = routine.name;
  item.querySelector("p").textContent = `${min} až ${max}${routine.unit ? ` ${routine.unit}` : ""}`;
  range.min = String(min);
  range.max = String(max);
  range.step = "1";
  range.value = String(currentValue);
  output.textContent = formatSliderValue(currentValue, routine.unit);

  range.addEventListener("input", () => {
    output.textContent = formatSliderValue(range.value, routine.unit);
  });

  range.addEventListener("change", () => {
    setRoutineValue(dateKey, routine.id, range.value);
  });

  elements.routineList.append(item);
}

function formatSliderValue(value, unit) {
  return `${value}${unit ? ` ${unit}` : ""}`;
}

function renderBooleanRoutine(routine, dateKey) {
  const item = elements.booleanRoutineTemplate.content.firstElementChild.cloneNode(true);
  const value = getRoutineValue(dateKey, routine.id);
  const buttons = [...item.querySelectorAll("button")];

  item.classList.toggle("is-filled", Boolean(value));
  item.querySelector("h3").textContent = routine.name;
  item.querySelector("p").textContent = value ? `Vybráno: ${value}` : "Vyber ano nebo ne.";

  buttons.forEach((button) => {
    button.classList.toggle("is-selected", button.dataset.value === value);
    button.addEventListener("click", () => setRoutineValue(dateKey, routine.id, button.dataset.value));
  });

  elements.routineList.append(item);
}

function renderMoonRoutine(routine, dateKey) {
  const item = elements.moonTemplate.content.firstElementChild.cloneNode(true);
  const value = getRoutineValue(dateKey, routine.id);
  const description = item.querySelector("#moonDescription");
  const picture = item.querySelector(".moon-picture");

  item.classList.toggle("is-filled", Boolean(value));
  description.textContent = value || "Doplní se automaticky z internetu.";
  picture.innerHTML = createMoonSvg(dateKey, "routine");

  elements.routineList.append(item);

  if (!value) {
    loadMoonPhase(dateKey);
  }
}

function render() {
  rebuildSchema();
  activeCategoryIndex = Math.max(0, Math.min(activeCategoryIndex, CATEGORIES.length - 1));
  writeStorage(CATEGORY_KEY, String(activeCategoryIndex));
  renderDateControls();
  renderCategoryHeader();
  renderRoutines();
  renderReport();
  renderSchemaSettings();
}

function renderSchemaSettings() {
  fillCategorySelect(elements.routineCategorySelect);
  fillCategorySelect(elements.renameCategorySelect);
  fillRoutineSelect(elements.renameRoutineSelect);
  fillRoutineSelect(elements.editRoutineSelect);
  fillRoutineEditor();
}

function fillCategorySelect(select) {
  const selectedValue = select.value;
  select.replaceChildren();

  CATEGORIES.forEach((category) => {
    select.append(new Option(category, category));
  });

  if (selectedValue && CATEGORIES.includes(selectedValue)) {
    select.value = selectedValue;
  }
}

function fillRoutineSelect(select) {
  const selectedValue = select.value;
  select.replaceChildren();

  ROUTINES.forEach((routine) => {
    select.append(new Option(`${routine.category} / ${routine.name}`, routine.id));
  });

  if (selectedValue && ROUTINES.some((routine) => routine.id === selectedValue)) {
    select.value = selectedValue;
  }
}

function fillRoutineEditor() {
  const routine = ROUTINES.find((item) => item.id === elements.editRoutineSelect.value) || ROUTINES[0];
  if (!routine) {
    return;
  }

  elements.editRoutineSelect.value = routine.id;
  elements.editRoutineUnit.value = routine.unit || "";
  elements.editRoutineType.value = routine.type === "boolean" ? "boolean" : "slider";
  elements.editRoutineMin.value = routine.min ?? 0;
  elements.editRoutineMax.value = routine.max ?? 10;
  updateTypeFieldVisibility();
}

function updateTypeFieldVisibility() {
  const newRoutineIsBoolean = elements.newRoutineType.value === "boolean";
  const editRoutineIsBoolean = elements.editRoutineType.value === "boolean";

  elements.newRoutineUnit.closest(".compact-row").classList.toggle("is-hidden", newRoutineIsBoolean);
  elements.newRoutineMin.closest(".compact-row").classList.toggle("is-hidden", newRoutineIsBoolean);
  elements.editRoutineUnit.closest(".compact-row").classList.toggle("is-hidden", editRoutineIsBoolean);
  elements.editRoutineMin.closest(".compact-row").classList.toggle("is-hidden", editRoutineIsBoolean);
}

function scrollToCurrentCategory() {
  document.querySelector(".category-card").scrollIntoView({ behavior: "smooth", block: "start" });
}

async function loadMoonPhase(dateKey, force = false) {
  if (!force && getRoutineValue(dateKey, "faze-mesice")) {
    return;
  }

  const value = await fetchMoonPhase(dateKey);
  setMoonValue(dateKey, value);
}

async function fetchMoonPhase(dateKey) {
  const timestamp = Math.floor(parseDateKey(dateKey).getTime() / 1000);

  try {
    const response = await fetch(`https://api.farmsense.net/v1/moonphases/?d=${timestamp}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Moon API response was not OK");
    }

    const data = await response.json();
    const phase = data?.[0]?.Phase;
    const illumination = data?.[0]?.Illumination;

    if (!phase) {
      throw new Error("Moon API response did not include a phase");
    }

    return describeMoonPhase(phase, illumination, "internet");
  } catch {
    return describeMoonPhase(calculateMoonPhase(dateKey), null, "výpočet v aplikaci");
  }
}

function describeMoonPhase(phase, illumination, source) {
  const normalized = String(phase).toLowerCase();
  const descriptions = [
    { match: "new", name: "nov", text: "tichý začátek cyklu, vhodný pro záměr a restart" },
    { match: "waxing crescent", name: "dorůstající srpek", text: "jemný růst, dobrý čas na rozběhnutí návyků" },
    { match: "first quarter", name: "první čtvrť", text: "aktivní fáze, podporuje rozhodnutí a tah na branku" },
    { match: "waxing gibbous", name: "dorůstající měsíc", text: "ladění detailů a zvyšování energie" },
    { match: "full", name: "úplněk", text: "vrchol energie, větší citlivost a dobrý čas na pozorování" },
    { match: "waning gibbous", name: "couvající měsíc", text: "sdílení, vyhodnocení a uvolňování přebytků" },
    { match: "last quarter", name: "poslední čtvrť", text: "úklid, hranice a dokončování rozdělaného" },
    { match: "waning crescent", name: "ubývající srpek", text: "zklidnění, regenerace a příprava na nový cyklus" },
  ];
  const description = descriptions.find((item) => normalized.includes(item.match)) || descriptions[0];
  const light = illumination ? `, osvětlení ${Math.round(Number(illumination) * 100)} %` : "";

  return `${description.name}${light}: ${description.text} (${source})`;
}

function calculateMoonPhase(dateKey) {
  const age = getMoonAge(dateKey);

  if (age < 1.84566) return "New Moon";
  if (age < 5.53699) return "Waxing Crescent";
  if (age < 9.22831) return "First Quarter";
  if (age < 12.91963) return "Waxing Gibbous";
  if (age < 16.61096) return "Full Moon";
  if (age < 20.30228) return "Waning Gibbous";
  if (age < 23.99361) return "Last Quarter";
  if (age < 27.68493) return "Waning Crescent";
  return "New Moon";
}

function getMoonAge(dateKey) {
  const date = parseDateKey(dateKey);
  const knownNewMoon = new Date(2000, 0, 6, 18, 14);
  const lunarCycle = 29.530588853;
  const daysSince = (date - knownNewMoon) / 86400000;
  return ((daysSince % lunarCycle) + lunarCycle) % lunarCycle;
}

function createMoonSvg(dateKey, suffix = "main") {
  const cycle = 29.530588853;
  const age = getMoonAge(dateKey);
  const phase = age / cycle;
  const illumination = (1 - Math.cos(2 * Math.PI * phase)) / 2;
  const waxing = phase <= 0.5;
  const radius = 22;
  const litWidth = Math.max(1, Math.round(44 * illumination));
  const litCenter = waxing ? 26 + (22 - litWidth / 2) : 26 - (22 - litWidth / 2);
  const clipId = `moonClip-${dateKey.replaceAll("-", "")}-${suffix}`;

  return `
    <svg viewBox="0 0 52 52" role="img" aria-label="Fáze měsíce">
      <defs>
        <clipPath id="${clipId}">
          <circle cx="26" cy="26" r="${radius}" />
        </clipPath>
      </defs>
      <circle cx="26" cy="26" r="25" fill="#20211f" />
      <circle cx="26" cy="26" r="${radius}" fill="#2d302d" />
      <ellipse cx="${litCenter}" cy="26" rx="${litWidth / 2}" ry="${radius}" fill="#fff8df" clip-path="url(#${clipId})" />
      <circle cx="26" cy="26" r="${radius}" fill="none" stroke="#fff8df" stroke-opacity="0.45" />
    </svg>
  `;
}

function createMiniMoonSvg(dateKey) {
  return `<span class="report-moon">${createMoonSvg(dateKey, "report")}</span>`;
}

function formatReportCell(dateKey, routine) {
  if (routine.id === "faze-mesice") {
    return createMiniMoonSvg(dateKey);
  }

  return getRoutineValue(dateKey, routine.id) || "";
}

function renderReport() {
  elements.reportRangeLabel.textContent = `${reportRangeDays} dní`;
  elements.reportRangeInput.value = String(reportRangeDays);
  [...elements.reportModeControl.querySelectorAll("button")].forEach((button) => {
    button.classList.toggle("is-active", button.dataset.mode === activeReportMode);
  });
  renderReportFilters();

  const dateKeys = getDateKeysForRange(selectedDate, reportRangeDays);
  const selectedRoutines = getSelectedReportRoutines();

  if (activeReportMode === "chart") {
    renderReportChart(dateKeys, selectedRoutines);
    return;
  }

  renderReportTable(dateKeys, selectedRoutines);
}

function renderReportFilters() {
  const fragment = document.createDocumentFragment();

  CATEGORIES.forEach((category) => {
    const routines = ROUTINES.filter((routine) => routine.category === category);
    const group = document.createElement("section");
    const categoryChecked = reportFilter.categories[category] !== false;
    group.className = "filter-group";

    const categoryLabel = document.createElement("label");
    categoryLabel.innerHTML = `<input type="checkbox" data-filter-category="${category}" ${categoryChecked ? "checked" : ""} /> <strong>${category}</strong>`;
    group.append(categoryLabel);

    routines.forEach((routine) => {
      const routineChecked = reportFilter.routines[routine.id] !== false;
      const label = document.createElement("label");
      label.innerHTML = `<input type="checkbox" data-filter-routine="${routine.id}" ${routineChecked ? "checked" : ""} /> ${routine.name}`;
      group.append(label);
    });

    fragment.append(group);
  });

  elements.reportFilterContent.replaceChildren(fragment);
}

function getSelectedReportRoutines() {
  return ROUTINES.filter((routine) => {
    const categoryEnabled = reportFilter.categories[routine.category] !== false;
    const routineEnabled = reportFilter.routines[routine.id] !== false;
    return categoryEnabled && routineEnabled;
  });
}

function renderReportTable(dateKeys, routines) {
  const wrapper = document.createElement("div");
  const table = document.createElement("table");
  wrapper.className = "report-table-wrap";
  table.className = "report-table";

  table.innerHTML = `
    <thead>
      <tr>
        <th>Den</th>
        ${routines.map((routine) => `<th>${routine.name}</th>`).join("")}
      </tr>
    </thead>
    <tbody>
      ${dateKeys
        .map(
          (dateKey) => `
            <tr>
              <td>${formatShortDate(parseDateKey(dateKey))}</td>
              ${routines.map((routine) => `<td>${formatReportCell(dateKey, routine)}</td>`).join("")}
            </tr>
          `,
        )
        .join("")}
    </tbody>
  `;

  wrapper.append(table);
  elements.reportContent.replaceChildren(wrapper);
}

function renderReportChart(dateKeys, routines) {
  const panel = document.createElement("div");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const legend = document.createElement("div");
  const series = routines
    .map((routine, index) => createChartSeries(routine, dateKeys, index))
    .filter((item) => item.points.length > 0)
    .slice(0, 8);
  series.push(createMoonChartSeries(dateKeys, series.length));
  const allValues = series.flatMap((item) => item.points.map((point) => point.value));
  const scale = {
    min: allValues.length ? Math.min(...allValues) : 0,
    max: allValues.length ? Math.max(...allValues) : 1,
  };

  panel.className = "chart-panel";
  svg.classList.add("line-chart");
  svg.setAttribute("viewBox", "0 0 360 260");
  legend.className = "chart-legend";

  drawChartAxes(svg);
  series.forEach((item) => drawChartSeries(svg, item, dateKeys, scale));
  legend.innerHTML = series
    .map((item) => `<span><i style="background:${item.color}"></i>${item.routine.name}</span>`)
    .join("");

  panel.append(svg, legend);
  elements.reportContent.replaceChildren(panel);
}

function createChartSeries(routine, dateKeys, index) {
  const colors = ["#28796e", "#c9902d", "#7b61ff", "#d45b7a", "#2f80ed", "#8a6a41", "#0f9f6e", "#a855f7"];
  const points = dateKeys
    .map((dateKey, dayIndex) => ({
      dayIndex,
      value: normalizeReportValue(getRoutineValue(dateKey, routine.id), routine),
    }))
    .filter((point) => Number.isFinite(point.value));

  return { routine, points, color: colors[index % colors.length] };
}

function createMoonChartSeries(dateKeys, index) {
  const colors = ["#28796e", "#c9902d", "#7b61ff", "#d45b7a", "#2f80ed", "#8a6a41", "#0f9f6e", "#a855f7", "#111827"];
  const points = dateKeys.map((dateKey, dayIndex) => ({
    dayIndex,
    value: getMoonIllumination(dateKey),
  }));

  return {
    routine: { name: "fáze měsíce" },
    points,
    color: colors[index % colors.length],
  };
}

function getMoonIllumination(dateKey) {
  const cycle = 29.530588853;
  const phase = getMoonAge(dateKey) / cycle;
  return (1 - Math.cos(2 * Math.PI * phase)) / 2;
}

function normalizeReportValue(value, routine) {
  if (value === "") {
    return Number.NaN;
  }

  if (routine.type === "boolean") {
    return value === "ano" ? 1 : 0;
  }

  const numeric = Number(String(value).replace(",", ".").replace(/[^\d.-]/g, ""));
  return Number.isFinite(numeric) ? numeric : Number.NaN;
}

function drawChartAxes(svg) {
  svg.innerHTML = `
    <line x1="34" y1="18" x2="34" y2="224" stroke="#ddd5c7" stroke-width="1" />
    <line x1="34" y1="224" x2="344" y2="224" stroke="#ddd5c7" stroke-width="1" />
    <text x="8" y="24" font-size="10" fill="#6f6a61">hodnota</text>
    <text x="304" y="246" font-size="10" fill="#6f6a61">dny</text>
  `;
}

function drawChartSeries(svg, series, dateKeys, scale) {
  const spread = scale.max - scale.min || 1;
  const width = 310;
  const height = 196;
  const startX = 34;
  const startY = 224;
  const denominator = Math.max(dateKeys.length - 1, 1);
  const d = series.points
    .map((point, index) => {
      const x = startX + (point.dayIndex / denominator) * width;
      const y = startY - ((point.value - scale.min) / spread) * height;
      return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", d);
  path.setAttribute("fill", "none");
  path.setAttribute("stroke", series.color);
  path.setAttribute("stroke-width", "2.5");
  path.setAttribute("stroke-linecap", "round");
  path.setAttribute("stroke-linejoin", "round");
  svg.append(path);
}

function renderDailyReport() {
  const dateKey = toDateKey(selectedDate);
  const fragment = document.createDocumentFragment();

  CATEGORIES.forEach((category) => {
    const group = document.createElement("section");
    group.className = "report-group";
    group.innerHTML = `<h3>${category}</h3>`;

    ROUTINES.filter((routine) => routine.category === category).forEach((routine) => {
      const row = document.createElement("div");
      row.className = "report-row";
      row.innerHTML = `<span>${routine.name}</span><strong>${getRoutineValue(dateKey, routine.id) || "nevyplněno"}</strong>`;
      group.append(row);
    });

    fragment.append(group);
  });

  elements.reportContent.replaceChildren(fragment);
}

function renderRangeReport(days) {
  const selectedKey = toDateKey(selectedDate);
  const dateKeys = getDateKeysForRange(selectedDate, days);
  const summary = document.createElement("section");
  const completionChart = document.createElement("section");
  const routineChart = document.createElement("section");
  const rangeDetails = createRangeDetails(dateKeys);

  summary.className = "report-group";
  completionChart.className = "report-group";
  routineChart.className = "report-group";

  const filledDays = dateKeys.filter((dateKey) => getCompletion(dateKey).done > 0).length;
  const completeDays = dateKeys.filter((dateKey) => getCompletion(dateKey).complete).length;

  summary.innerHTML = `
    <h3>${days} dní do ${selectedKey}</h3>
    <div class="report-row"><span>Dny s alespoň jedním záznamem</span><strong>${filledDays}</strong></div>
    <div class="report-row"><span>Kompletně vyplněné dny</span><strong>${completeDays}</strong></div>
  `;

  completionChart.innerHTML = `<h3>Vyplnění podle dnů</h3>`;
  completionChart.append(createCompletionChart(dateKeys));

  routineChart.innerHTML = `<h3>Četnost vyplnění rutin</h3>`;
  routineChart.append(createRoutineChart(dateKeys));

  elements.reportContent.replaceChildren(summary, completionChart, routineChart, rangeDetails);
}

function getDateKeysForRange(endDate, days) {
  return Array.from({ length: days }, (_, index) => {
    const offset = index - days + 1;
    return toDateKey(shiftDate(endDate, offset));
  }).filter((dateKey) => dateKey >= START_DATE_KEY);
}

function createCompletionChart(dateKeys) {
  const chart = document.createElement("div");
  chart.className = "chart-list";

  dateKeys.slice(-14).forEach((dateKey) => {
    const completion = getCompletion(dateKey);
    const percent = Math.round((completion.done / completion.total) * 100);
    chart.append(createChartRow(formatShortDate(parseDateKey(dateKey)), `${completion.done}/${completion.total}`, percent));
  });

  return chart;
}

function createRoutineChart(dateKeys) {
  const chart = document.createElement("div");
  chart.className = "chart-list";

  ROUTINES.map((routine) => {
    const filled = dateKeys.filter((dateKey) => Boolean(getRoutineValue(dateKey, routine.id))).length;
    return { routine, filled };
  })
    .sort((first, second) => second.filled - first.filled)
    .slice(0, 10)
    .forEach(({ routine, filled }) => {
      const percent = Math.round((filled / dateKeys.length) * 100);
      chart.append(createChartRow(routine.name, `${filled}x`, percent));
    });

  return chart;
}

function createRangeDetails(dateKeys) {
  const details = document.createElement("details");
  details.className = "report-group range-details";
  details.innerHTML = `<summary>Všechny záznamy v období</summary>`;

  dateKeys
    .slice()
    .reverse()
    .forEach((dateKey) => {
      const day = document.createElement("section");
      day.className = "range-day";
      day.innerHTML = `<h3>${formatLongDate(parseDateKey(dateKey))}</h3>`;

      ROUTINES.forEach((routine) => {
        const value = getRoutineValue(dateKey, routine.id);
        if (!value) {
          return;
        }

        const row = document.createElement("div");
        row.className = "report-row";
        row.innerHTML = `<span>${routine.name}</span><strong>${value}</strong>`;
        day.append(row);
      });

      if (day.children.length === 1) {
        const empty = document.createElement("p");
        empty.className = "range-empty";
        empty.textContent = "Bez záznamu.";
        day.append(empty);
      }

      details.append(day);
    });

  return details;
}

function createChartRow(label, value, percent) {
  const row = document.createElement("div");
  row.className = "chart-row";
  row.innerHTML = `
    <header><span>${label}</span><strong>${value}</strong></header>
    <div class="chart-track"><span style="width: ${percent}%"></span></div>
  `;
  return row;
}

function formatShortDate(date) {
  return new Intl.DateTimeFormat("cs-CZ", {
    day: "numeric",
    month: "numeric",
  }).format(date);
}

elements.previousDayButton.addEventListener("click", () => {
  selectDate(shiftDate(selectedDate, -1));
});

elements.nextDayButton.addEventListener("click", () => {
  selectDate(shiftDate(selectedDate, 1));
});

elements.dateInput.addEventListener("change", () => {
  selectDate(parseDateKey(elements.dateInput.value || getTodayKey()));
});

elements.inlinePreviousCategoryButton.addEventListener("click", () => {
  activeCategoryIndex -= 1;
  render();
  scrollToCurrentCategory();
});

elements.inlineNextCategoryButton.addEventListener("click", () => {
  activeCategoryIndex += 1;
  render();
  scrollToCurrentCategory();
});

elements.reportModeControl.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-mode]");
  if (!button) {
    return;
  }

  activeReportMode = button.dataset.mode;
  renderReport();
});

elements.reportRangeInput.addEventListener("input", () => {
  reportRangeDays = Number(elements.reportRangeInput.value);
  renderReport();
});

elements.reportFilterButton.addEventListener("click", () => {
  elements.reportFilterPanel.open = !elements.reportFilterPanel.open;
  elements.reportFilterButton.classList.toggle("is-active", elements.reportFilterPanel.open);
});

elements.reportFilterContent.addEventListener("change", (event) => {
  const category = event.target.dataset.filterCategory;
  const routineId = event.target.dataset.filterRoutine;

  if (category) {
    reportFilter.categories[category] = event.target.checked;
    ROUTINES.filter((routine) => routine.category === category).forEach((routine) => {
      reportFilter.routines[routine.id] = event.target.checked;
    });
  }

  if (routineId) {
    reportFilter.routines[routineId] = event.target.checked;
  }

  renderReport();
});

elements.categoryForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const category = elements.newCategoryName.value.trim();
  if (!category) {
    return;
  }

  if (!customSchema.categories.includes(category) && !CATEGORIES.includes(category)) {
    customSchema.categories.push(category);
    saveSchema();
    setSchemaStatus(`Kategorie "${category}" přidána.`);
  } else {
    setSchemaStatus(`Kategorie "${category}" už existuje.`);
  }

  elements.categoryForm.reset();
  render();
});

elements.renameCategoryForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const oldCategory = elements.renameCategorySelect.value;
  const newCategory = elements.renamedCategoryName.value.trim();

  if (!oldCategory || !newCategory) {
    return;
  }

  if (CATEGORIES.includes(newCategory) && oldCategory !== newCategory) {
    setSchemaStatus(`Kategorie "${newCategory}" už existuje.`);
    return;
  }

  const originalCategory = Object.entries(customSchema.categoryRenames).find(
    ([, renamedCategory]) => renamedCategory === oldCategory,
  )?.[0] || oldCategory;

  customSchema.categoryRenames[originalCategory] = newCategory;
  customSchema.categories = customSchema.categories.map((category) =>
    category === oldCategory ? newCategory : category,
  );
  customSchema.routines = customSchema.routines.map((routine) => ({
    ...routine,
    category: routine.category === oldCategory ? newCategory : routine.category,
  }));

  saveSchema();
  setSchemaStatus(`Kategorie přejmenována na "${newCategory}".`);
  elements.renameCategoryForm.reset();
  render();
});

elements.routineSchemaForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const category = elements.routineCategorySelect.value;
  const name = elements.newRoutineName.value.trim();
  const unit = elements.newRoutineUnit.value.trim();
  const type = elements.newRoutineType.value;
  const min = Number(elements.newRoutineMin.value);
  const max = Number(elements.newRoutineMax.value);

  if (!category || !name || (type === "slider" && (!Number.isFinite(min) || !Number.isFinite(max) || min >= max))) {
    setSchemaStatus("Vyplň kategorii, název rutiny a platný rozsah od-do.");
    return;
  }

  customSchema.routines.push({
    id: createIdFromName(name),
    category,
    name,
    type,
    unit: type === "slider" ? unit : "",
    min: type === "slider" ? min : undefined,
    max: type === "slider" ? max : undefined,
    options: [],
  });
  saveSchema();
  setSchemaStatus(`Rutina "${name}" přidána.`);
  elements.routineSchemaForm.reset();
  render();
});

elements.renameRoutineForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const routineId = elements.renameRoutineSelect.value;
  const newName = elements.renamedRoutineName.value.trim();

  if (!routineId || !newName) {
    return;
  }

  const customRoutine = customSchema.routines.find((routine) => routine.id === routineId);
  if (customRoutine) {
    customRoutine.name = newName;
  } else {
    customSchema.routineRenames[routineId] = newName;
  }

  saveSchema();
  setSchemaStatus(`Rutina přejmenována na "${newName}".`);
  elements.renameRoutineForm.reset();
  render();
});

elements.editRoutineSelect.addEventListener("change", fillRoutineEditor);
elements.newRoutineType.addEventListener("change", updateTypeFieldVisibility);
elements.editRoutineType.addEventListener("change", updateTypeFieldVisibility);

elements.editRoutineForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const routineId = elements.editRoutineSelect.value;
  const type = elements.editRoutineType.value;
  const min = Number(elements.editRoutineMin.value);
  const max = Number(elements.editRoutineMax.value);

  if (!routineId || (type === "slider" && (!Number.isFinite(min) || !Number.isFinite(max) || min >= max))) {
    setSchemaStatus("Zadej platný interval od-do.");
    return;
  }

  const settings = {
    type,
    unit: type === "slider" ? elements.editRoutineUnit.value.trim() : "",
    min: type === "slider" ? min : undefined,
    max: type === "slider" ? max : undefined,
    options: [],
  };
  const customRoutine = customSchema.routines.find((routine) => routine.id === routineId);

  if (customRoutine) {
    Object.assign(customRoutine, settings);
  } else {
    customSchema.routineSettings[routineId] = settings;
  }

  saveSchema();
  setSchemaStatus("Volba rutiny upravena.");
  render();
});

elements.exportButton.addEventListener("click", exportBackup);

elements.importInput.addEventListener("change", () => {
  importBackup(elements.importInput.files[0]);
});

elements.menuButton.addEventListener("click", openMenu);
elements.closeMenuButton.addEventListener("click", closeMenu);
elements.reportsMenuButton.addEventListener("click", () => setMenuView("reports"));
elements.settingsMenuButton.addEventListener("click", () => setMenuView("settings"));
document.querySelectorAll(".back-menu-button").forEach((button) => {
  button.addEventListener("click", () => setMenuView(""));
});

function openMenu() {
  elements.menuPanel.classList.remove("is-hidden");
  elements.menuButton.setAttribute("aria-expanded", "true");
  setMenuView("");
}

function closeMenu() {
  elements.menuPanel.classList.add("is-hidden");
  elements.menuButton.setAttribute("aria-expanded", "false");
  setMenuView("");
}

function setMenuView(view) {
  activeMenuView = view;
  elements.menuChoice.classList.toggle("is-hidden", Boolean(view));
  elements.reportsMenuSection.classList.toggle("is-hidden", view !== "reports");
  elements.settingsMenuSection.classList.toggle("is-hidden", view !== "settings");
  elements.reportsMenuButton.classList.toggle("is-active", view === "reports");
  elements.settingsMenuButton.classList.toggle("is-active", view === "settings");
}

render();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
