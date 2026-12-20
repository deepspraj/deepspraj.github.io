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

  // Print button on the resume page
  document.querySelectorAll("[data-print]").forEach(function (b) {
    b.addEventListener("click", function () { window.print(); });
  });

  // Star field with faint connecting lines
  var c = document.getElementById("stars");
  if (c && c.getContext) {
    var ctx = c.getContext("2d"), pts = [], w, h, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function size() {
      w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(110, w * h / 14000)); pts = [];
      for (var i = 0; i < n; i++) pts.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .12, vy: (Math.random() - .5) * .12, r: Math.random() * 1.2 + .3 });
    }
    function draw() {
      var cs = getComputedStyle(root);
      var rgb = cs.getPropertyValue("--star").trim() || "200,200,255";
      var dotA = parseFloat(cs.getPropertyValue("--star-dot")) || .55;
      var lineA = parseFloat(cs.getPropertyValue("--star-line")) || .08;
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        if (!reduce) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > w) p.vx *= -1; if (p.y < 0 || p.y > h) p.vy *= -1; }
        ctx.fillStyle = "rgba(" + rgb + "," + dotA + ")"; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 11000) { ctx.strokeStyle = "rgba(" + rgb + "," + (lineA * (1 - d / 11000)) + ")"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
      }
      if (!reduce) requestAnimationFrame(draw);
    }
    size(); draw();
    window.addEventListener("resize", function () { size(); if (reduce) draw(); });
    if (themeBtn && reduce) themeBtn.addEventListener("click", draw);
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
  if (form) form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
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
