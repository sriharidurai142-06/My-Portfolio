/* Srihari D — Portfolio interactions */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.remove("no-js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------- Theme (dark by default, light on toggle) ---------- */
  var metaTheme = $('meta[name="theme-color"]');
  function applyTheme(t) {
    if (t === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
    if (metaTheme) metaTheme.setAttribute("content", t === "light" ? "#f6f6f9" : "#07080c");
  }
  var stored = null;
  try { stored = localStorage.getItem("theme"); } catch (e) { /* ignore */ }
  applyTheme(stored === "light" ? "light" : "dark");
  var themeBtn = $(".theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      try { localStorage.setItem("theme", next); } catch (e) { /* ignore */ }
    });
  }

  /* ---------- Nav ---------- */
  var nav = $("#nav");
  var links = $("#nav-links");
  var menuBtn = $(".menu-btn");
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    $$("a", links).forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }
  var navAnchors = $$(".nav-links a[href^='#']");
  var spySections = navAnchors.map(function (a) { return $(a.getAttribute("href")); }).filter(Boolean);
  if ("IntersectionObserver" in window && spySections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          navAnchors.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    spySections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- Content from projects.js ---------- */
  if (window.HERO_LEAD) $("#hero-lead").textContent = window.HERO_LEAD;
  if (window.WORK_LEAD) $("#work-lead").textContent = window.WORK_LEAD;

  var processList = $("#process-grid");
  if (processList && window.PROCESS) {
    processList.innerHTML = window.PROCESS.map(function (s, i) {
      return '<li class="step"><span class="step-n">' + (i < 9 ? "0" : "") + (i + 1) + '</span>' +
        '<div class="tile spot step-card reveal"><h3>' + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></div></li>";
    }).join("");
  }

  var toolkitGrid = $("#toolkit-grid");
  if (toolkitGrid && window.TOOLKIT) {
    toolkitGrid.innerHTML = window.TOOLKIT.map(function (g) {
      return '<div class="tile spot tool-group reveal"><h3><span class="tool-ico"><svg class="icon"><use href="#' + esc(g[0]) + '"/></svg></span>' + esc(g[1]) + "</h3><ul>" +
        g[2].map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></div>";
    }).join("");
  }

  var marquee = $("#marquee");
  if (marquee && window.TOOLKIT) {
    var seen = {}, items = [];
    window.TOOLKIT.forEach(function (g) {
      g[2].forEach(function (t) {
        var k = t.replace(/\s*\(.*\)/, "");
        if (!seen[k]) { seen[k] = 1; items.push(k); }
      });
    });
    var once = items.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
    marquee.innerHTML = once + once;
    marquee.setAttribute("aria-label", "Tools: " + items.join(", "));
  }

  /* ---------- Projects ---------- */
  var projects = window.PROJECTS || [];
  var grid = $("#project-grid");
  var filterBar = $("#project-filters");
  var TAG_CLASS = { automation: "t-auto", dashboard: "t-dash", app: "t-app", data: "t-data" };
  var TAG_LABEL = { automation: "Automation", dashboard: "Dashboard", app: "Web / Desktop App", data: "Data Pipeline" };

  function visual(p, fit) {
    if (p.visual) return fit ? p.visual.replace("xMidYMid slice", "xMidYMid meet") : p.visual;
    if (p.image) return '<img src="' + esc(p.image) + '" alt="' + esc(p.imageAlt || p.title) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover">';
    return "";
  }
  function tags(p) {
    return p.categories.map(function (c) {
      return '<span class="tag ' + (TAG_CLASS[c] || "") + '">' + esc(TAG_LABEL[c] || c) + "</span>";
    }).join("");
  }

  if (grid && projects.length) {
    grid.innerHTML = projects.map(function (p, i) {
      var traits = (p.kpis || []).slice(0, 3).map(function (k) {
        return "<div><b>" + esc(k[0]) + "</b>" + esc(k[1]) + "</div>";
      }).join("");
      return (
        '<article class="tile spot project reveal' + (p.featured ? " featured" : "") + '" data-cat="' + esc(p.categories.join(" ")) + '" data-open="' + i + '">' +
          '<div class="project-visual">' + visual(p, p.featured) + "</div>" +
          '<div class="project-body">' +
            '<div class="project-meta">' + tags(p) + "</div>" +
            "<h3>" + esc(p.title) + "</h3>" +
            '<p class="project-desc">' + esc(p.summary) + "</p>" +
            '<div class="project-stack">' + p.stack.slice(0, 6).map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div>" +
          "</div>" +
          '<div class="project-foot">' +
            '<div class="traits">' + traits + "</div>" +
            '<button class="open-btn" type="button" data-open="' + i + '" aria-label="Open case study: ' + esc(p.title) + '"><svg class="icon"><use href="#i-arrow-ur"/></svg></button>' +
          "</div>" +
        "</article>"
      );
    }).join("");

    var cats = ["all", "automation", "dashboard", "app", "data"];
    filterBar.innerHTML = cats.map(function (c) {
      var n = c === "all" ? projects.length : projects.filter(function (p) { return p.categories.indexOf(c) > -1; }).length;
      if (!n) return "";
      var label = c === "all" ? "All" : TAG_LABEL[c].replace("Web / Desktop App", "Apps").replace("Data Pipeline", "Data");
      return '<button class="chip-btn' + (c === "all" ? " active" : "") + '" type="button" data-filter="' + c + '" aria-pressed="' + (c === "all") + '">' + esc(label) + ' <span class="count">' + n + "</span></button>";
    }).join("");

    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest(".chip-btn");
      if (!btn) return;
      var f = btn.getAttribute("data-filter");
      $$(".chip-btn", filterBar).forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      $$(".project", grid).forEach(function (card) {
        var show = f === "all" || card.getAttribute("data-cat").split(" ").indexOf(f) > -1;
        card.classList.toggle("hidden", !show);
        if (show) card.classList.add("in");
      });
    });

    grid.addEventListener("click", function (e) {
      var el = e.target.closest("[data-open]");
      if (el) openModal(+el.getAttribute("data-open"), el.closest(".project").querySelector(".open-btn"));
    });
  }

  /* ---------- Case-study drawer ---------- */
  var modal = $("#modal");
  var modalBody = $("#modal-body");
  var modalLabel = $("#modal-label");
  var lastFocus = null;
  function list(items, cls) {
    return '<ul class="' + cls + '">' + items.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>";
  }
  function openModal(i, trigger) {
    var p = projects[i];
    if (!p) return;
    lastFocus = trigger || document.activeElement;
    modalLabel.textContent = "CASE STUDY · " + (i + 1 < 10 ? "0" : "") + (i + 1) + " / " + (projects.length < 10 ? "0" : "") + projects.length;
    var html = '<div><div class="project-meta">' + tags(p) + "</div>" +
      '<h2 id="modal-title">' + esc(p.title) + "</h2>" +
      '<p class="lead">' + esc(p.tagline || p.summary) + "</p></div>";
    if (p.visual || p.image) html += '<div class="modal-shot">' + visual(p, false) + "</div>";
    if (p.kpis && p.kpis.length) {
      html += '<div class="m-block"><h4>At a glance</h4><div class="m-kpis">' + p.kpis.map(function (k) {
        return "<div><b>" + esc(k[0]) + "</b><span>" + esc(k[1]) + "</span></div>";
      }).join("") + "</div></div>";
    }
    if (p.problem) html += '<div class="m-block"><h4>The challenge</h4><p class="m-text">' + p.problem + "</p></div>";
    if (p.features) html += '<div class="m-block"><h4>What the tool does</h4>' + list(p.features, "m-list") + "</div>";
    if (p.workflow) html += '<div class="m-block"><h4>How it works</h4>' + list(p.workflow, "m-steps") + "</div>";
    if (p.impact) html += '<div class="m-block"><h4>How I approached it</h4>' + list(p.impact, "m-list") + "</div>";
    html += '<div class="m-block"><h4>Tech stack</h4><div class="stack-pills">' + p.stack.map(function (s) { return "<span>" + esc(s) + "</span>"; }).join("") + "</div></div>";
    modalBody.innerHTML = html;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    $(".modal-panel", modal).scrollTop = 0;
    $(".modal-close", modal).focus();
  }
  function closeModal() {
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (modal) {
    modal.addEventListener("click", function (e) { if (e.target.closest("[data-close]")) closeModal(); });
    document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("open")) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "Tab") {
        var f = $$("button, a[href], input, textarea, [tabindex]:not([tabindex='-1'])", modal);
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------- Spotlight hover ---------- */
  document.addEventListener("pointermove", function (e) {
    var el = e.target.closest && e.target.closest(".spot");
    if (!el) return;
    var r = el.getBoundingClientRect();
    el.style.setProperty("--mx", (e.clientX - r.left) + "px");
    el.style.setProperty("--my", (e.clientY - r.top) + "px");
  }, { passive: true });

  /* ---------- Reveal (staggered) + skill rings ---------- */
  var revealEls = $$(".reveal");
  revealEls.forEach(function (el) {
    var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.classList.contains("reveal"); });
    var idx = sibs.indexOf(el);
    if (idx > 0) el.style.transitionDelay = Math.min(idx * 80, 400) + "ms";
  });
  var rings = $$(".ring[data-val]");
  function fillRings() { rings.forEach(function (r) { r.style.setProperty("--val", r.getAttribute("data-val")); }); }
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -50px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
    var skills = $(".skills");
    if (skills) {
      var ro = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { fillRings(); ro.disconnect(); }
      }, { threshold: 0.35 });
      ro.observe(skills);
    }
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
    fillRings();
  }

  /* ---------- Scroll-driven: nav state, progress bar, process line ---------- */
  var progress = $(".scroll-progress");
  var steps = $("#steps");
  var fill = $("#steps-fill");
  var stepItems = $$(".step", steps || document);
  var ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    nav.classList.toggle("scrolled", y > 10);
    if (progress) progress.style.setProperty("--p", h > 0 ? (y / h).toFixed(4) : 0);
    if (steps && fill) {
      var r = steps.getBoundingClientRect();
      var mid = window.innerHeight * 0.55;
      var lineH = r.height - 48;
      var f = Math.max(0, Math.min(1, (mid - r.top - 24) / lineH));
      fill.style.height = (f * lineH).toFixed(1) + "px";
      stepItems.forEach(function (s) { s.classList.toggle("on", s.getBoundingClientRect().top + 24 < mid); });
    }
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Terminal typing ---------- */
  var term = $("#terminal");
  if (term && window.TERMINAL_LINES) {
    var lines = window.TERMINAL_LINES;
    var prompt = '<span class="p">$</span> <span class="cursor"></span>';
    if (reduceMotion) {
      term.innerHTML = lines.join("<br>") + "<br>" + prompt;
    } else {
      var out = [], li = 0;
      var step = function () {
        if (li >= lines.length) { term.innerHTML = out.join("<br>") + "<br>" + prompt; return; }
        out.push(lines[li++]);
        term.innerHTML = out.join("<br>") + '<br><span class="cursor"></span>';
        setTimeout(step, 480);
      };
      setTimeout(step, 1100);
    }
  }

  /* ---------- Rotating "I build" word ---------- */
  var rot = $("#rot-word");
  if (rot && !reduceMotion) {
    var words = rot.getAttribute("data-words").split("|");
    var span = rot.querySelector("span"), wi = 0;
    setInterval(function () {
      span.classList.add("out");
      setTimeout(function () {
        wi = (wi + 1) % words.length;
        span.textContent = words[wi];
        span.classList.remove("out");
      }, 360);
    }, 2600);
  }

  /* ---------- Local time (IST) ---------- */
  var clock = $("#clock");
  function tick() {
    try {
      clock.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }).format(new Date());
    } catch (e) { clock.textContent = ""; }
  }
  if (clock) { tick(); setInterval(tick, 30000); }

  /* ---------- Contact form (opens the visitor's email app) ---------- */
  var form = $("#contact-form");
  if (form) {
    var inputs = $$("input, textarea", form);
    var submit = $("button[type=submit]", form);
    var check = function () {
      submit.disabled = !inputs.every(function (el) { return el.checkValidity(); });
    };
    inputs.forEach(function (el) { el.addEventListener("input", check); });
    check();
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.fullname.value.trim();
      var email = form.email.value.trim();
      var msg = form.message.value.trim();
      window.location.href = "mailto:" + form.getAttribute("data-to") +
        "?subject=" + encodeURIComponent("Portfolio enquiry from " + name) +
        "&body=" + encodeURIComponent(msg + "\n\n— " + name + " (" + email + ")");
    });
  }

  var y = $("#year");
  if (y) y.textContent = new Date().getFullYear();
})();
