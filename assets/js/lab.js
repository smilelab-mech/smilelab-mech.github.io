(function () {
  var root = document.documentElement;
  var body = document.body;
  var nav = document.getElementById("lab-nav");
  var toggle = document.querySelector("[data-nav-toggle]");
  var langBtn = document.querySelector("[data-lang-toggle]");

  function currentLang() {
    return root.getAttribute("data-lang") === "en" ? "en" : "zh";
  }

  function applyLang(lang) {
    var next = lang === "en" ? "en" : "zh";
    root.setAttribute("data-lang", next);
    root.lang = next === "en" ? "en" : "zh-CN";
    try {
      localStorage.setItem("smilelab-lang", next);
    } catch (e) {}

    var pageTitle = next === "en" ? body.getAttribute("data-title-en") : body.getAttribute("data-title-zh");
    var siteTitle = next === "en" ? body.getAttribute("data-site-en") : body.getAttribute("data-site-zh");
    if (pageTitle && siteTitle) {
      document.title = pageTitle + " · " + siteTitle;
    }
  }

  applyLang(currentLang());

  if (langBtn) {
    langBtn.addEventListener("click", function () {
      applyLang(currentLang() === "zh" ? "en" : "zh");
    });
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  var newsList = document.querySelector("[data-news-list]");
  if (newsList) {
    var newsItems = Array.prototype.slice.call(newsList.querySelectorAll("[data-news-item]"));
    newsItems.sort(function (a, b) {
      return String(b.getAttribute("data-date") || "").localeCompare(String(a.getAttribute("data-date") || ""));
    });
    newsItems.forEach(function (item, index) {
      newsList.appendChild(item);
      if (index >= 8) item.hidden = true;
    });
  }

  var cards = document.querySelectorAll("[data-direction]");
  cards.forEach(function (card) {
    card.addEventListener("click", function () {
      var id = card.getAttribute("data-direction");
      var panel = document.getElementById("direction-" + id);
      var opened = card.classList.contains("is-open");

      cards.forEach(function (other) {
        other.classList.remove("is-open");
        other.setAttribute("aria-expanded", "false");
      });
      document.querySelectorAll(".direction-detail").forEach(function (detail) {
        detail.classList.remove("is-open");
      });

      if (!opened && panel) {
        card.classList.add("is-open");
        card.setAttribute("aria-expanded", "true");
        panel.classList.add("is-open");
        panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });
})();
