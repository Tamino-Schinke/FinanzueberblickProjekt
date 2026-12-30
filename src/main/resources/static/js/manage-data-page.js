/* ==========================================================================
   manage-data-page.js – logic for manage-data.html
   Every row is editable inline; each row has its own Save / Delete button.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", function () {
  renderAppHeader("manage-data");

  const categoryTableBody = document.getElementById("category-table-body");
  const newCategoryButton = document.getElementById("new-category-button");
  const filterMonthInput = document.getElementById("filter-month-input");
  const fixedCostTableBody = document.getElementById("fixed-cost-table-body");

  let category = [];

  filterMonthInput.value = getCurrentMonthValue();

  /* ---------- Categories ---------- */
  async function loadCategories() {
    try {
      category = await CategoryApi.getAll();
      renderCategories();
      await loadFixedCosts(); // category dropdowns depend on this list
    } catch (error) {
      showToast("Kategorien konnten nicht geladen werden: " + error.message, "error");
    }
  }

  function renderCategories() {
    if (category.length === 0) {
      categoryTableBody.innerHTML = '<tr><td class="data-table__empty" colspan="3">Noch keine Kategorien</td></tr>';
      return;
    }
    categoryTableBody.innerHTML = category.map(function (category) {
      return '<tr data-id="' + category.id + '">' +
        '<td><input class="field__input" data-field="name" value="' + escapeHtml(category.category) + '"></td>' +
        '<td><input class="field__input" data-field="priceGoal" type="number" min="0" step="0.01" value="' + category.priceGoal + '"></td>' +
        '<td><div class="data-table__actions">' +
        '<button class="btn btn--primary btn--small" data-action="save">Speichern</button>' +
        '<button class="btn btn--danger btn--small" data-action="delete">Löschen</button>' +
        "</div></td></tr>";
    }).join("");
  }

  categoryTableBody.addEventListener("click", async function (event) {
    const action = event.target.getAttribute("data-action");
    if (!action) return;
    const row = event.target.closest("tr");
    const id = row.getAttribute("data-id");

    try {
      if (action === "save") {
        await CategoryApi.update(id, {
          category: row.querySelector('[data-field="name"]').value.trim(),
          priceGoal: parseFloat(row.querySelector('[data-field="priceGoal"]').value)
        });
        showToast("Kategorie gespeichert");
        await loadCategories();
      } else if (action === "delete") {
        if (!confirm("Diese Kategorie wirklich löschen?")) return;
        await CategoryApi.remove(id);
        showToast("Kategorie gelöscht");
        await loadCategories();
      }
    } catch (error) {
      showToast(error.message, "error");
    }
  });

  newCategoryButton.addEventListener("click", async function () {
    const newCategory = await openCategoryDialog();
    if (!newCategory) return;
    try {
      await CategoryApi.create(newCategory);
      showToast("Kategorie erstellt");
      await loadCategories();
    } catch (error) {
      showToast(error.message, "error");
    }
  });

  /* ---------- Fixed costs ---------- */
  async function loadFixedCosts() {
    if (!filterMonthInput.value) return;
    try {
      const fixedCosts = await FixedCostApi.getByMonth(filterMonthInput.value);
      renderFixedCosts(fixedCosts);
    } catch (error) {
      showToast("Fixkosten konnten nicht geladen werden: " + error.message, "error");
    }
  }

  function renderFixedCosts(fixedCosts) {
    if (fixedCosts.length === 0) {
      fixedCostTableBody.innerHTML = '<tr><td class="data-table__empty" colspan="6">Keine Einträge für diesen Monat</td></tr>';
      return;
    }
    fixedCostTableBody.innerHTML = fixedCosts.map(function (item) {
      const options = category.map(function (category) {
        const selected = String(category.id) === String(item.categoryId) ? " selected" : "";
        return '<option value="' + category.id + '"' + selected + ">" + escapeHtml(category.category) + "</option>";
      }).join("");

      return '<tr data-id="' + item.id + '">' +
        '<td><select class="field__input" data-field="categoryId">' + options + "</select></td>" +
        '<td><input class="field__input" data-field="month" type="month" value="' + escapeHtml(item.month) + '"></td>' +
        '<td><input class="field__input" data-field="amount" type="number" min="0" step="0.01" value="' + item.amount + '"></td>' +
        '<td><input data-field="paid" type="checkbox"' + (item.paid ? " checked" : "") + "></td>" +
        '<td><input class="field__input" data-field="purpose" value="' + escapeHtml(item.purpose) + '"></td>' +
        '<td><div class="data-table__actions">' +
        '<button class="btn btn--primary btn--small" data-action="save">Speichern</button>' +
        '<button class="btn btn--danger btn--small" data-action="delete">Löschen</button>' +
        "</div></td></tr>";
    }).join("");
  }

  fixedCostTableBody.addEventListener("click", async function (event) {
    const action = event.target.getAttribute("data-action");
    if (!action) return;
    const row = event.target.closest("tr");
    const id = row.getAttribute("data-id");

    try {
      if (action === "save") {
        await FixedCostApi.update(id, {
          categoryId: Number(row.querySelector('[data-field="categoryId"]').value),
          month: row.querySelector('[data-field="month"]').value,
          amount: parseFloat(row.querySelector('[data-field="amount"]').value),
          paid: row.querySelector('[data-field="paid"]').checked,
          purpose: row.querySelector('[data-field="purpose"]').value.trim()
        });
        showToast("Eintrag gespeichert");
      } else if (action === "delete") {
        if (!confirm("Diesen Eintrag wirklich löschen?")) return;
        await FixedCostApi.remove(id);
        showToast("Eintrag gelöscht");
      }
      await loadFixedCosts();
    } catch (error) {
      showToast(error.message, "error");
    }
  });

  filterMonthInput.addEventListener("change", loadFixedCosts);

  loadCategories();
});
