/* ==========================================================================
   fixed-costs-page.js – logic for fixed-costs.html
   Flow: fill form -> "Add to list" (collect several) -> "Save all" (one request)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  renderAppHeader("fixed-costs");

  const form = document.getElementById("fixed-cost-form");
  const categorySelect = document.getElementById("category-select");
  const addCategoryButton = document.getElementById("add-category-button");
  const priceGoalHint = document.getElementById("price-goal-hint");
  const monthInput = document.getElementById("month-input");
  const amountInput = document.getElementById("amount-input");
  const purposeInput = document.getElementById("purpose-input");
  const paidCheckbox = document.getElementById("paid-checkbox");
  const pendingListBody = document.getElementById("pending-list-body");
  const saveAllButton = document.getElementById("save-all-button");

  let category = [];
  let pendingFixedCosts = [];

  monthInput.value = getCurrentMonthValue();

  /* ---------- Categories ---------- */
  async function loadCategories(selectedId) {
    try {
      category = await CategoryApi.getAll();
      console.log("categories: ", category)
      fillCategorySelect(categorySelect, category, selectedId);
      updatePriceGoalHint();
    } catch (error) {
      showToast("Kategorien konnten nicht geladen werden: " + error.message, "error");
    }
  }

  function updatePriceGoalHint() {
    const categorys = category.find(function (c) { return c.category === categorySelect.value; });
    priceGoalHint.textContent = categorys ? "Preisziel: " + formatCurrency(category.priceGoal) + " / Monat" : "";
  }

  categorySelect.addEventListener("change", updatePriceGoalHint);

  addCategoryButton.addEventListener("click", async function () {
    const newCategory = await openCategoryDialog();
    if (!newCategory) return;
    try {
      const created = await CategoryApi.create(newCategory);
      await loadCategories(created.category);
      showToast("Kategorie erstellt");
    } catch (error) {
      showToast("Kategorie konnte nicht erstellt werden: " + error.message, "error");
    }
  });

  /* ---------- Pending list ---------- */
  function renderPendingList() {
    if (pendingFixedCosts.length === 0) {
      pendingListBody.innerHTML = '<tr><td class="data-table__empty" colspan="6">Noch keine Einträge</td></tr>';
      saveAllButton.disabled = true;
      return;
    }
    saveAllButton.disabled = false;
    pendingListBody.innerHTML = pendingFixedCosts.map(function (item, index) {
      return "<tr>" +
        "<td>" + escapeHtml(item.categoryName) + "</td>" +
        "<td>" + escapeHtml(item.month) + "</td>" +
        "<td>" + formatCurrency(item.amount) + "</td>" +
        '<td><span class="badge ' + (item.paid ? "badge--success" : "badge--danger") + '">' + (item.paid ? "Bezahlt" : "Offen") + "</span></td>" +
        "<td>" + escapeHtml(item.purpose) + "</td>" +
        '<td><button class="btn btn--danger btn--small" data-remove-index="' + index + '">Entfernen</button></td>' +
        "</tr>";
    }).join("");
  }

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const selected = category.find(function (c) { return c.category === categorySelect.value; });
  if (!selected) {
    showToast("Bitte wähle eine Kategorie aus", "error");
    return;
  }
  pendingFixedCosts.push({
    categoryId: selected.id,
    categoryName: selected.category,
    month: monthInput.value,
    amount: parseFloat(amountInput.value),
    paid: paidCheckbox.checked,
    purpose: purposeInput.value.trim()
  });
  amountInput.value = "";
  purposeInput.value = "";
  paidCheckbox.checked = false;
  renderPendingList();
});

  pendingListBody.addEventListener("click", function (event) {
    const index = event.target.getAttribute("data-remove-index");
    if (index === null) return;
    pendingFixedCosts.splice(Number(index), 1);
    renderPendingList();
  });

  saveAllButton.addEventListener("click", async function () {
    const payload = pendingFixedCosts.map(function (item) {
      return {
      alreadyPaid: item.paid,
        category: item.categoryName,
         amount: item.amount,
        dateOfPaid: item.month,
        intendedUse: item.purpose

      };
    });
    try {
      await FixedCostApi.createMany(payload);
      pendingFixedCosts = [];
      renderPendingList();
      showToast("Alle Einträge gespeichert");
    } catch (error) {
      showToast("Speichern fehlgeschlagen: " + error.message, "error");
    }
  });

  renderPendingList();
  loadCategories();
});
