const STORAGE_KEY = "daily-routine-entries-v2";
const CATEGORY_KEY = "daily-routine-active-category-v1";
const memoryStorage = {};
const CATEGORY_ORDER = ["praxe", "fyzické cvičení", "životospráva", "vnější vlivy", "hodnocení"];

const ROUTINES = [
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

const CATEGORIES = CATEGORY_ORDER.filter((category) =>
  ROUTINES.some((routine) => routine.category === category),
);
const TOTAL_ROUTINES = ROUTINES.length;

const elements = {
  todayButton: document.querySelector("#todayButton"),
  previousDayButton: document.querySelector("#previousDayButton"),
  nextDayButton: document.querySelector("#nextDayButton"),
  selectedDayLabel: document.querySelector("#selectedDayLabel"),
  dateInput: document.querySelector("#dateInput"),
  startFillingButton: document.querySelector("#startFillingButton"),
  bootWarning: document.querySelector("#bootWarning"),
  overduePanel: document.querySelector("#overduePanel"),
  calendarStrip: document.querySelector("#calendarStrip"),
  categoryPosition: document.querySelector("#categoryPosition"),
  categoryProgress: document.querySelector("#categoryProgress"),
  categoryProgressBar: document.querySelector("#categoryProgressBar"),
  categoryTitle: document.querySelector("#categoryTitle"),
  routineList: document.querySelector("#routineList"),
  inlinePreviousCategoryButton: document.querySelector("#inlinePreviousCategoryButton"),
  inlineNextCategoryButton: document.querySelector("#inlineNextCategoryButton"),
  reportActions: document.querySelector("#reportActions"),
  reportContent: document.querySelector("#reportContent"),
  exportButton: document.querySelector("#exportButton"),
  importInput: document.querySelector("#importInput"),
  backupStatus: document.querySelector("#backupStatus"),
  routineTemplate: document.querySelector("#routineTemplate"),
  moonTemplate: document.querySelector("#moonTemplate"),
};

let selectedDate = parseDateKey(getTodayKey());
let activeCategoryIndex = Number(readStorage(CATEGORY_KEY, "0"));
let activeReportRange = "day";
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

function getBackupPayload() {
  return {
    app: "denni-rutiny",
    version: 2,
    exportedAt: new Date().toISOString(),
    routines: ROUTINES.map(({ id, category, name, options, type }) => ({
      id,
      category,
      name,
      options,
      type: type || "select",
    })),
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
  selectedDate = date;
  activeCategoryIndex = getFirstIncompleteCategoryIndex(toDateKey(date));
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

function renderMoonRoutine(routine, dateKey) {
  const item = elements.moonTemplate.content.firstElementChild.cloneNode(true);
  const value = getRoutineValue(dateKey, routine.id);
  const description = item.querySelector("#moonDescription");

  item.classList.toggle("is-filled", Boolean(value));
  description.textContent = value || "Doplní se automaticky z internetu.";

  elements.routineList.append(item);

  if (!value) {
    loadMoonPhase(dateKey);
  }
}

function render() {
  elements.bootWarning.classList.add("is-hidden");
  activeCategoryIndex = Math.max(0, Math.min(activeCategoryIndex, CATEGORIES.length - 1));
  writeStorage(CATEGORY_KEY, String(activeCategoryIndex));
  renderDateControls();
  renderOverdue();
  renderCalendarStrip();
  renderCategoryHeader();
  renderRoutines();
  renderReport();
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
  const date = parseDateKey(dateKey);
  const knownNewMoon = new Date(2000, 0, 6, 18, 14);
  const lunarCycle = 29.530588853;
  const daysSince = (date - knownNewMoon) / 86400000;
  const age = ((daysSince % lunarCycle) + lunarCycle) % lunarCycle;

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

function renderReport() {
  [...elements.reportActions.querySelectorAll("button")].forEach((button) => {
    button.classList.toggle("is-active", button.dataset.range === activeReportRange);
  });

  if (activeReportRange === "day") {
    renderDailyReport();
    return;
  }

  renderRangeReport(Number(activeReportRange));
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
  });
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

elements.todayButton.addEventListener("click", () => {
  selectDate(parseDateKey(getTodayKey()));
});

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

elements.startFillingButton.addEventListener("click", scrollToCurrentCategory);

elements.reportActions.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-range]");
  if (!button) {
    return;
  }

  activeReportRange = button.dataset.range;
  renderReport();
});

elements.exportButton.addEventListener("click", exportBackup);

elements.importInput.addEventListener("change", () => {
  importBackup(elements.importInput.files[0]);
});

render();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
