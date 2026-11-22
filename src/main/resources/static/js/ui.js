/* ==========================================================================
   ui.js – reusable UI helpers. No page-specific logic in here.
   Code is English, texts shown to the user are German.
   ========================================================================== */

const APP_NAME = "Finanzplanung";

const NAVIGATION_ITEMS = [
  { id: "fixed-costs", label: "Daten eintragen", href: "/fixed-costs.html" },
  { id: "manage-data", label: "Daten verwalten", href: "/manage-data.html" }
];

/* ---------- Header (brand top-left, same on every page) ---------- */
function renderAppHeader(activePageId) {
  const header = document.getElementById("app-header");
  if (!header) return;

  header.className = "app-header";
  header.innerHTML =
    '<a class="app-header__brand" href="/">' + APP_NAME + "</a>" +
    '<nav class="app-header__nav">' +
    NAVIGATION_ITEMS.map(function (item) {
      const activeClass = item.id === activePageId ? " app-header__link--active" : "";
      return '<a class="app-header__link' + activeClass + '" href="' + item.href + '">' + item.label + "</a>";
    }).join("") +
    "</nav>";
}

/* ---------- Toast ---------- */
function showToast(message, type) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast toast--" + (type || "success");
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(function () { toast.remove(); }, 3500);
}

/* ---------- Formatting / escaping ---------- */
function formatCurrency(value) {
  return new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR" }).format(value || 0);
}

function escapeHtml(text) {
  const element = document.createElement("div");
  element.textContent = text == null ? "" : String(text);
  return element.innerHTML;
}

function getCurrentMonthValue() {
  // returns "2026-11" (format of <input type="month">)
  return new Date().toISOString().slice(0, 7);
}

/* ---------- Category select helper ---------- */
function fillCategorySelect(selectElement, categories, selectedId) {
  selectElement.innerHTML =
    '<option value="">Kategorie auswählen …</option>' +
    categories.map(function (category) {
      const selected = String(category.id) === String(selectedId) ? " selected" : "";
      return '<option value="' + category.id + '"' + selected + ">" + escapeHtml(category.name) + "</option>";
    }).join("");
}

/* ---------- "Create category" dialog (name + monthly price goal) ----------
   Usage: const result = await openCategoryDialog();  // null if cancelled
   ------------------------------------------------------------------------ */
function openCategoryDialog() {
  return new Promise(function (resolve) {
    const dialog = document.createElement("dialog");
    dialog.className = "dialog";
    dialog.innerHTML =
      '<form method="dialog" class="form-grid" style="grid-template-columns:1fr">' +
      '<h3 class="card__title">Neue Kategorie</h3>' +
      '<div class="field"><label class="field__label">Name</label>' +
      '<input class="field__input" name="name" required placeholder="z. B. Lebensmittel"></div>' +
      '<div class="field"><label class="field__label">Preisziel (Grenze pro Monat, €)</label>' +
      '<input class="field__input" name="priceGoal" type="number" min="0" step="0.01" required></div>' +
      '<div class="card__actions">' +
      '<button class="btn" type="button" data-action="cancel">Abbrechen</button>' +
      '<button class="btn btn--primary" type="submit">Erstellen</button></div></form>';
    document.body.appendChild(dialog);

    const form = dialog.querySelector("form");
    let result = null;

    form.addEventListener("submit", function () {
      result = {
        name: form.elements.name.value.trim(),
        priceGoal: parseFloat(form.elements.priceGoal.value)
      };
    });
    dialog.querySelector('[data-action="cancel"]').addEventListener("click", function () {
      dialog.close();
    });
    dialog.addEventListener("close", function () {
      dialog.remove();
      resolve(result);
    });
    dialog.showModal();
  });
}
