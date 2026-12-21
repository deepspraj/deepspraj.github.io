// Dependency-free helpers: theme toggle, star field, tag filters, print button.
(function () {
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Theme toggle
  var themeBtn = document.querySelector(".theme-toggle");
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  // Footer year: show the visitor's current year (the build year stays as a fallback without JS)
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Block the right-click menu, except in form fields so visitors can still paste
  document.addEventListener("contextmenu", function (e) {
    if (e.target.closest && e.target.closest("input, textarea, select, [contenteditable]")) return;
    e.preventDefault();
  });

  // Print button on the resume page
  document.querySelectorAll("[data-print]").forEach(function (b) {
    b.addEventListener("click", function () { window.print(); });
  });

  // Neural-network background: drifting nodes, hub nodes, links, travelling signals, and links to the mouse
  var c = document.getElementById("stars");
  if (c && c.getContext) {
    var ctx = c.getContext("2d"), pts = [], pulses = [], w, h, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var mouse = { x: -9999, y: -9999 }, LINK = 88, LINK2 = LINK * LINK, HUB2 = 125 * 125, MOUSE2 = 200 * 200;
    function size() {
      w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.max(18, Math.min(70, w * h / 19000))); pts = []; pulses = [];
      for (var i = 0; i < n; i++) {
        var hub = Math.random() < 0.02;
        pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * (hub ? .12 : .22), vy: (Math.random() - .5) * (hub ? .12 : .22),
                   r: hub ? Math.random() * 1.6 + 2.6 : Math.random() * 1.3 + .5, hub: hub, ph: Math.random() * 6.28 });
      }
    }
    function draw(t) {
      var cs = getComputedStyle(root);
      var rgb = cs.getPropertyValue("--star").trim() || "200,200,255";
      var acc = cs.getPropertyValue("--star-accent").trim() || "109,108,246";
      var dotA = parseFloat(cs.getPropertyValue("--star-dot")) || .55;
      var lineA = parseFloat(cs.getPropertyValue("--star-line")) || .08;
      ctx.clearRect(0, 0, w, h);
      var i, j, p, q, dx, dy, d, lim, a;
      for (i = 0; i < pts.length; i++) {
        p = pts[i];
        if (!reduce) { p.x += p.vx; p.y += p.vy; if (p.x < -20 || p.x > w + 20) p.vx *= -1; if (p.y < -20 || p.y > h + 20) p.vy *= -1; }
      }
      // links
      for (i = 0; i < pts.length; i++) {
        p = pts[i];
        for (j = i + 1; j < pts.length; j++) {
          q = pts[j]; dx = p.x - q.x; dy = p.y - q.y; d = dx * dx + dy * dy;
          lim = (p.hub || q.hub) ? HUB2 : LINK2;
          if (d < lim) {
            a = (1 - d / lim) * lineA * ((p.hub || q.hub) ? 1.6 : 1);
            ctx.strokeStyle = "rgba(" + ((p.hub && q.hub) ? acc : rgb) + "," + a + ")";
            ctx.lineWidth = (p.hub && q.hub) ? 1.2 : .8;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
            if (!reduce && pulses.length < 2 && Math.random() < 0.0004) pulses.push({ a: p, b: q, k: 0, s: .006 + Math.random() * .01 });
          }
        }
        // links to the mouse
        dx = p.x - mouse.x; dy = p.y - mouse.y; d = dx * dx + dy * dy;
        if (d < MOUSE2) {
          ctx.strokeStyle = "rgba(" + acc + "," + (1 - d / MOUSE2) * Math.min(.45, lineA * 2.4) + ")"; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
      }
      // travelling signals
      for (i = pulses.length - 1; i >= 0; i--) {
        var u = pulses[i]; u.k += u.s;
        if (u.k >= 1) { pulses.splice(i, 1); continue; }
        var x = u.a.x + (u.b.x - u.a.x) * u.k, y = u.a.y + (u.b.y - u.a.y) * u.k;
        var g = ctx.createRadialGradient(x, y, 0, x, y, 7);
        g.addColorStop(0, "rgba(" + acc + ",.9)"); g.addColorStop(1, "rgba(" + acc + ",0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 7, 0, 6.283); ctx.fill();
      }
      // nodes
      for (i = 0; i < pts.length; i++) {
        p = pts[i];
        if (p.hub) {
          var pr = p.r + 3 + (reduce ? 0 : Math.sin((t || 0) / 900 + p.ph) * 1.5);
          ctx.strokeStyle = "rgba(" + acc + "," + dotA * .45 + ")"; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.arc(p.x, p.y, pr + 3, 0, 6.283); ctx.stroke();
          ctx.fillStyle = "rgba(" + acc + "," + dotA * .9 + ")";
        } else ctx.fillStyle = "rgba(" + rgb + "," + dotA + ")";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
      if (!reduce) requestAnimationFrame(draw);
    }
    size(); draw(0);
    window.addEventListener("resize", function () { size(); if (reduce) draw(0); });
    window.addEventListener("mousemove", function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    document.addEventListener("mouseleave", function () { mouse.x = mouse.y = -9999; });
    if (themeBtn && reduce) themeBtn.addEventListener("click", function () { draw(0); });
  }

  // Custom cursor: a glowing node with an orbiting ring. Mouse only; skipped with reduced motion.
  if (!reduce && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var dot = document.createElement("div"), ring = document.createElement("div");
    dot.className = "cursor-dot"; ring.className = "cursor-ring"; ring.appendChild(document.createElement("i"));
    dot.setAttribute("aria-hidden", "true"); ring.setAttribute("aria-hidden", "true");
    document.body.appendChild(dot); document.body.appendChild(ring);
    root.classList.add("has-cursor");
    var mx = -100, my = -100, rx = -100, ry = -100;
    var hoverSel = "a, button, [role=button], .chip-btn, label, summary";
    window.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate(" + mx + "px," + my + "px)";
      root.classList.add("cursor-on");
      root.classList.toggle("cursor-hover", !!(e.target.closest && e.target.closest(hoverSel)));
    });
    document.addEventListener("mouseleave", function () { root.classList.remove("cursor-on"); });
    window.addEventListener("mousedown", function () { root.classList.add("cursor-down"); });
    window.addEventListener("mouseup", function () { root.classList.remove("cursor-down"); });
    (function follow() {
      rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18;
      ring.style.transform = "translate(" + rx + "px," + ry + "px)";
      requestAnimationFrame(follow);
    })();
  }

  // Back-to-top button: appears after scrolling down
  var toTop = document.querySelector(".to-top");
  if (toTop) {
    var onScroll = function () { toTop.classList.toggle("show", window.scrollY > 400); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });
  }

  // Contact form: opens the visitor's email app with the message filled in
  var form = document.getElementById("contact-form");
  function fieldError(el) {
    if (el.validity.valueMissing) return el.dataset.msg || "Please fill this in";
    if (el.validity.typeMismatch) return el.dataset.msgType || "Please check this";
    return "";
  }
  function showError(el) {
    var box = el.parentElement.querySelector(".field-error"), msg = fieldError(el);
    el.classList.toggle("is-error", !!msg);
    el.setAttribute("aria-invalid", msg ? "true" : "false");
    if (box) { box.textContent = msg; box.classList.toggle("show", !!msg); }
    return !msg;
  }
  if (form) form.querySelectorAll("input, textarea").forEach(function (el) {
    el.addEventListener("blur", function () { if (el.value !== "") { el.classList.add("touched"); showError(el); } });
    el.addEventListener("input", function () { if (el.classList.contains("is-error")) showError(el); });
  });
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    var first = null;
    form.querySelectorAll("input[required], textarea[required], input[type=email]").forEach(function (el) {
      el.classList.add("touched");
      if (!showError(el) && !first) first = el;
    });
    if (first) {
      first.focus();
      var card = form; card.classList.remove("shake"); void card.offsetWidth; card.classList.add("shake");
      return;
    }
    var f = form.elements, to = form.dataset.to;
    var subject = (f.subject.value || "Message from your portfolio") + " (from " + f.name.value + ")";
    var body = f.message.value + "\n\n---\n" + f.name.value + "\n" + f.email.value;
    window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    var s = document.getElementById("form-status");
    if (s) s.textContent = "Your email app should open with the message ready. Just press Send. If nothing opened, email " + to + " directly.";
  });

  // Tag filters on the Work and Blog pages
  document.querySelectorAll(".filter").forEach(function (bar) {
    var items = bar.parentElement.querySelectorAll("[data-tags]");
    function apply(tag) {
      bar.querySelectorAll(".chip-btn").forEach(function (b) { b.classList.toggle("active", b.dataset.filter === tag); });
      items.forEach(function (el) { el.hidden = tag !== "all" && (" " + el.dataset.tags).indexOf(" " + tag + " ") === -1; });
    }
    bar.addEventListener("click", function (e) { var b = e.target.closest(".chip-btn"); if (b) apply(b.dataset.filter); });
    var hash = decodeURIComponent(location.hash.slice(1));
    if (hash && bar.querySelector('[data-filter="' + hash + '"]')) apply(hash);
  });
})();
