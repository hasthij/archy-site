// Light/dark switch. Loaded in <head> without defer so the page never flashes the wrong theme.
// The choice stays in this browser's localStorage; until one is made the system setting applies.
(function () {
  "use strict";

  var KEY = "archy-theme";
  var root = document.documentElement;
  var system = window.matchMedia("(prefers-color-scheme: dark)");
  var button = null;

  function stored() {
    try {
      var value = localStorage.getItem(KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (e) {
      return null; // storage blocked: follow the system
    }
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    var colour = theme === "dark" ? "#0E1320" : "#FFFFFF";
    document.querySelectorAll('meta[name="theme-color"]').forEach(function (meta) {
      meta.setAttribute("content", colour);
    });
    if (button) {
      var label = "Switch to " + (theme === "dark" ? "light" : "dark") + " mode";
      button.setAttribute("aria-label", label);
      button.title = label;
    }
  }

  function toggle() {
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(KEY, next);
    } catch (e) {
      // storage blocked: the choice lasts for this page only
    }
    apply(next);
  }

  function current() {
    return stored() || (system.matches ? "dark" : "light");
  }

  function addButton() {
    var header = document.querySelector(".site-header__inner");
    if (!header) return;
    button = document.createElement("button");
    button.type = "button";
    button.className = "theme-toggle";
    button.innerHTML =
      '<svg class="theme-toggle__moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg>' +
      '<svg class="theme-toggle__sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/></svg>';
    button.addEventListener("click", toggle);
    header.insertBefore(button, header.querySelector(".btn"));
    apply(root.getAttribute("data-theme"));
  }

  apply(current());
  system.addEventListener("change", function () { apply(current()); });
  window.addEventListener("storage", function () { apply(current()); });
  document.addEventListener("DOMContentLoaded", addButton);
})();
