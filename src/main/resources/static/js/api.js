/* ==========================================================================
   api.js – the ONLY place that knows backend URLs.
   If your controller paths differ, change API_ENDPOINTS below. Nothing else.
   ========================================================================== */

const API_BASE_URL = "/api/user"; // same origin (Spring Boot serves the HTML). Keep empty.

const API_ENDPOINTS = {
getCategories: "/getCategorys",
saveCategories: "/postCategorys",
deleteCategorie: (id) => '/${id}',
getFixedCost: (id) => '/getFixedCosts/${id}',
fixedCostsBatch: "/post_fixedCosts_with_first_Category"
};
/*
  categories: "/api/user",
  fixedCosts: "/api/fixed-costs",
  fixedCostsBatch: "/api/fixed-costs/batch"
  */

async function apiRequest(url, options = {}) {
  const response = await fetch(API_BASE_URL + url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || "Anfrage fehlgeschlagen (" + response.status + ")");
  }
  if (response.status === 204) {
    return null; // no content
  }
  return response.json();
}

/* ---------- Categories ---------- */
const CategoryApi = {
  getAll() {
    return apiRequest(API_ENDPOINTS.getCategories);
  },
  create(category) {
    return apiRequest(API_ENDPOINTS.saveCategories, {
      method: "POST",
      body: JSON.stringify(category) // { name, priceGoal }
    });
  },
  update(id, category) {
    return apiRequest(API_ENDPOINTS.saveCategories + "/" + id, {
      method: "PUT",
      body: JSON.stringify(category)
    });
  },
  remove(id) {
    return apiRequest(API_ENDPOINTS.deleteCategorie + "/" + id, { method: "DELETE" });
  }
};

/* ---------- Fixed costs ---------- */
const FixedCostApi = {
  getByMonth(month) {
    // month format: "2026-11"
    return apiRequest(API_ENDPOINTS.fixedCosts + "?month=" + encodeURIComponent(month));
  },
  createMany(fixedCosts) {
    // fixedCosts: [{ categoryId, month, amount, paid, purpose }]
    return apiRequest(API_ENDPOINTS.fixedCostsBatch, {
      method: "POST",
      body: JSON.stringify(fixedCosts)
    });
  },
  update(id, fixedCost) {
    return apiRequest(API_ENDPOINTS.fixedCosts + "/" + id, {
      method: "PUT",
      body: JSON.stringify(fixedCost)
    });
  },
  remove(id) {
    return apiRequest(API_ENDPOINTS.fixedCosts + "/" + id, { method: "DELETE" });
  }
};
