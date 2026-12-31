// 互動媒體作品集 — 共用互動腳本
(function () {
  "use strict";

  /* 1) 手機漢堡選單開合 */
  var menuBtn = document.querySelector(".menu-btn");
  var navLinks = document.querySelector(".nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        navLinks.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* 2) 技能條：捲動到可見範圍時展開 */
  var bars = document.querySelectorAll(".bar i[data-level]");
  if (bars.length) {
    var showBars = function () {
      bars.forEach(function (bar) { bar.style.width = bar.dataset.level + "%"; });
    };
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { showBars(); io.disconnect(); }
        });
      }, { threshold: 0.3 });
      io.observe(bars[0]);
    } else {
      showBars();
    }
  }

  /* 3) 作品分類篩選（works.html） */
  var filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  var workCards = document.querySelectorAll(".work-card[data-category]");
  var emptyNote = document.querySelector(".empty-note");
  if (filterBtns.length && workCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        filterBtns.forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        btn.setAttribute("aria-pressed", "true");
        var filter = btn.dataset.filter;
        var visible = 0;
        workCards.forEach(function (card) {
          var show = filter === "all" || card.dataset.category === filter;
          card.hidden = !show;
          if (show) visible += 1;
        });
        if (emptyNote) emptyNote.classList.toggle("show", visible === 0);
      });
    });
  }

  /* 4) 製作流程分頁切換（process.html） */
  var tabBtns = document.querySelectorAll(".tab-btn[data-tab]");
  var tabPanels = document.querySelectorAll(".tab-panel[data-panel]");
  if (tabBtns.length && tabPanels.length) {
    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        tabBtns.forEach(function (b) { b.setAttribute("aria-selected", "false"); });
        btn.setAttribute("aria-selected", "true");
        tabPanels.forEach(function (panel) {
          panel.hidden = panel.dataset.panel !== btn.dataset.tab;
        });
      });
    });
  }

  /* 5) 數字計數動畫（process.html 統計） */
  var counters = document.querySelectorAll(".stat b[data-count]");
  if (counters.length) {
    var animate = function (el) {
      var target = parseInt(el.dataset.count, 10) || 0;
      var start = null;
      var step = function (ts) {
        if (!start) start = ts;
        var progress = Math.min((ts - start) / 900, 1);
        el.textContent = Math.round(target * progress);
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if ("IntersectionObserver" in window) {
      var io2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { animate(entry.target); io2.unobserve(entry.target); }
        });
      }, { threshold: 0.4 });
      counters.forEach(function (el) { io2.observe(el); });
    } else {
      counters.forEach(animate);
    }
  }
})();
