// ============================================================
// Mehman Indisk Restaurang — CMS configuration
// ============================================================
// HOW TO CONNECT SANITY (after creating the free Sanity project):
//   1. Go to https://www.sanity.io/manage and open your project.
//   2. Copy the "Project ID" and paste it below as projectId.
//   3. Keep dataset as "production" (the default dataset name).
//   4. In Sanity Manage -> API -> CORS origins, add the website
//      origins, e.g. https://abu-bakar-rakib.github.io and later
//      https://mehman.se (and http://localhost:8000 for testing).
//
// While projectId is empty/placeholder, the site automatically
// uses the local menu.json file instead — the page never breaks.
//
// SECURITY: never put a Sanity token/secret in this file. The
// website only READS published content from the public dataset,
// which needs no token. Editing happens in Sanity Studio with
// each person's own login.
// ============================================================
window.MEHMAN_CMS_CONFIG = {
  // Sanity project "Mehman Indisk Restaurang" (created 2026-12-18)
  projectId: "2y11twbv",
  dataset: "production",
  apiVersion: "2024-01-01",
  // Local fallback data, used when Sanity is not connected yet
  // or if the Sanity fetch fails for any reason.
  localDataUrl: "menu.json"
};
