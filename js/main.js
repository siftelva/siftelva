/* Siftelva — site behaviour. Contact details live in js/config.js */
(function () {
  "use strict";
  var CFG = window.SIFTELVA_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // Footer year
  var y = $("#year"); if (y) y.textContent = new Date().getFullYear();

  /* ---------- contact details from config ---------- */
  function setContact(key, value, build) {
    $$('[data-contact="' + key + '"]').forEach(function (el) {
      if (!value) { el.classList.add("is-placeholder"); return; }
      el.classList.remove("is-placeholder");
      el.textContent = "";
      el.appendChild(build(value));
    });
  }
  function link(href, text) {
    var a = document.createElement("a");
    a.href = href; a.textContent = text;
    if (/^https?:/.test(href)) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
    return a;
  }
  setContact("email", CFG.email, function (v) { return link("mailto:" + v, v); });
  setContact("whatsapp", CFG.whatsappNumber, function () {
    return link("https://wa.me/" + String(CFG.whatsappNumber).replace(/\D/g, ""), CFG.whatsappDisplay || CFG.whatsappNumber);
  });

  /* ---------- mobile menu ---------- */
  var toggle = $("#nav-toggle"), menu = $("#nav-links");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.innerHTML = '<svg><use href="#' + (open ? "i-close" : "i-menu") + '"/></svg>';
  }
  toggle.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
  $$("a", menu).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("open")) { setMenu(false); toggle.focus(); }
  });
  window.addEventListener("resize", function () { if (window.innerWidth > 860) setMenu(false); });

  /* ---------- active nav link ---------- */
  if ("IntersectionObserver" in window) {
    var links = $$('.nav-links a[href^="#"]:not(.btn)');
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          links.forEach(function (l) { l.classList.remove("active"); });
          map[en.target.id].classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------- sample tabs (keyboard accessible) ---------- */
  var tabs = $$('[role="tab"]');
  function selectTab(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { selectTab(t); });
    t.addEventListener("keydown", function (e) {
      var n = null;
      if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home") n = tabs[0];
      if (e.key === "End") n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });

  /* ---------- prefill form from buttons ---------- */
  function setSelect(id, val) {
    var s = document.getElementById(id); if (!s || !val) return;
    for (var i = 0; i < s.options.length; i++) if (s.options[i].text === val) { s.selectedIndex = i; return; }
  }
  $$("[data-service],[data-package]").forEach(function (a) {
    a.addEventListener("click", function () {
      setSelect("f-service", a.getAttribute("data-service"));
      setSelect("f-package", a.getAttribute("data-package"));
    });
  });

  /* ---------- inquiry form: sends straight to your inbox via FormSubmit ---------- */
  var form = $("#inquiry-form"), status = $("#form-status");
  var submitBtn = form.querySelector('button[type="submit"]');
  function show(type, msg) { status.className = "form-status show " + type; status.textContent = msg; }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (!CFG.email) { show("err", "This form isn’t available right now. Please try again later."); return; }
    var f = form.elements;
    if (f._honey && f._honey.value) return; // spam trap
    var data = {
      _subject: "Siftelva project inquiry — " + (f.service.value || "General") + " — " + f.company.value.trim(),
      _template: "table", _captcha: "false",
      "Full name": f.name.value, "Business email": f.email.value, "Company": f.company.value,
      "Website": f.website.value, "Country": f.country.value, "Service required": f.service.value,
      "Package": f.package.value, "Target industry": f.industry.value, "Target geography": f.geography.value,
      "Estimated budget": f.budget.value, "Project details": f.details.value
    };
    data._replyto = f.email.value;
    submitBtn.disabled = true;
    fetch("https://formsubmit.co/ajax/" + encodeURIComponent(CFG.email), {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    }).then(function (r) { return r.json().then(function (b) { return { ok: r.ok, body: b }; }); })
      .then(function (res) {
        if (res.ok && String(res.body.success) === "true") {
          form.reset();
          show("info", "Thank you. Your inquiry has been sent. We’ll reply to your business email.");
        } else { throw new Error("failed"); }
      })
      .catch(function () {
        show("err", "Your inquiry couldn’t be sent. Please try again, or email us directly at " + CFG.email + " or message us on WhatsApp.");
      })
      .then(function () { submitBtn.disabled = false; });
  });
})();
