// ============================================================
// Mehman Indisk Restaurang — menu renderer
// Data source order (first one that works wins):
//   1. Sanity CMS (when cms-config.js has a real projectId)
//   2. Local menu.json (fallback / pre-CMS mode)
//   3. Embedded fallback JSON inside index.html (last resort,
//      e.g. when the page is opened as a file:// URL)
// The page therefore never renders an empty menu.
// ============================================================
(function () {
  "use strict";

  var WEEKDAYS = ["mon", "tue", "wed", "thu", "fri"];

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function dishHtml(d) {
    var img = d.imageUrl || d.imagePath || "";
    var tag = (d.tagEn || d.tagSv)
      ? '<span class="tag"><span class="en">' + esc(d.tagEn || d.tagSv) +
        '</span><span class="sv">' + esc(d.tagSv || d.tagEn) + "</span></span>"
      : "";
    var number = d.number != null ? d.number + ". " : "";
    return '<article class="dish">' +
      (img ? '<img class="dish-img" src="' + esc(img) + '" alt="' + esc(d.imageAlt || d.nameEn || "") + '">' : "") +
      '<div class="dish-head"><h3>' + esc(number) +
      '<span class="en">' + esc(d.nameEn) + '</span><span class="sv">' + esc(d.nameSv || d.nameEn) + "</span></h3>" +
      '<span class="price">' + esc(d.price) + " kr</span></div>" +
      '<p><span class="en">' + esc(d.descriptionEn) + '</span><span class="sv">' +
      esc(d.descriptionSv || d.descriptionEn) + "</span></p>" + tag + "</article>";
  }

  function extraHtml(e) {
    return "<li><span><span class=\"en\">" + esc(e.nameEn) + '</span><span class="sv">' +
      esc(e.nameSv || e.nameEn) + "</span></span><span>" + esc(e.price) + " kr</span></li>";
  }

  function render(data) {
    if (!data || !Array.isArray(data.dishes) || data.dishes.length === 0) return false;
    WEEKDAYS.forEach(function (day) {
      var grid = document.querySelector('[data-menu-grid="' + day + '"]');
      if (!grid) return;
      var items = data.dishes
        .filter(function (d) { return d.weekday === day && d.available !== false; })
        .sort(function (a, b) { return (a.sortOrder || 0) - (b.sortOrder || 0); });
      grid.innerHTML = items.map(dishHtml).join("");
    });
    var extrasList = document.getElementById("extras-list");
    if (extrasList && Array.isArray(data.extras) && data.extras.length) {
      extrasList.innerHTML = data.extras
        .filter(function (e) { return e.available !== false; })
        .sort(function (a, b) { return (a.sortOrder || 0) - (b.sortOrder || 0); })
        .map(extraHtml).join("");
    }
    var hours = data.openingHours || (data.settings && data.settings.openingHours) || data.settings;
    if (hours) {
      var set = function (id, en, sv) {
        var el = document.getElementById(id);
        if (el && (en || sv)) {
          el.innerHTML = '<span class="en">' + esc(en || sv) + '</span><span class="sv">' + esc(sv || en) + "</span>";
        }
      };
      set("hours-weekday", hours.weekdayEn, hours.weekdaySv);
      set("hours-weekend", hours.weekendEn, hours.weekendSv);
    }
    return true;
  }

  function embeddedFallback() {
    var el = document.getElementById("menu-fallback-data");
    if (!el) return null;
    try { return JSON.parse(el.textContent); } catch (e) { return null; }
  }

  function fetchJson(url) {
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    });
  }

  function sanityUrl(cfg) {
    var groq = "{"
      + '"dishes": *[_type == "dish"] | order(weekday asc, sortOrder asc) {'
      + '  number, weekday, category, nameEn, nameSv, descriptionEn, descriptionSv,'
      + '  price, imagePath, imageAlt, tagEn, tagSv, available, sortOrder,'
      + '  "imageUrl": image.asset->url'
      + "},"
      + '"extras": *[_type == "extraItem"] | order(sortOrder asc) {'
      + "  nameEn, nameSv, price, available, sortOrder"
      + "},"
      + '"settings": *[_type == "siteSettings"][0] {'
      + "  phone, mobile, email, address, lunchOfferFromPrice,"
      + "  weekdayEn, weekdaySv, weekendEn, weekendSv, lunchEn, lunchSv"
      + "}"
      + "}";
    return "https://" + cfg.projectId + ".apicdn.sanity.io/v" + (cfg.apiVersion || "2024-01-01")
      + "/data/query/" + (cfg.dataset || "production")
      + "?query=" + encodeURIComponent(groq);
  }

  function load() {
    var cfg = (typeof window !== "undefined" && window.MEHMAN_CMS_CONFIG) || {};
    var localUrl = cfg.localDataUrl || "menu.json";
    var tryLocal = function () {
      return fetchJson(localUrl)
        .then(function (data) { if (!render(data)) render(embeddedFallback()); })
        .catch(function () { render(embeddedFallback()); });
    };
    if (cfg.projectId && cfg.projectId !== "YOUR_PROJECT_ID") {
      fetchJson(sanityUrl(cfg))
        .then(function (res) {
          var data = res && res.result;
          if (!render(data)) return tryLocal();
        })
        .catch(tryLocal);
    } else {
      tryLocal();
    }
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", load);
    } else {
      load();
    }
  }

  // Exported only for the local Node verification test.
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { dishHtml: dishHtml, extraHtml: extraHtml, sanityUrl: sanityUrl };
  }
})();
