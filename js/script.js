/* Sarah Jhean — site interactions (vanilla JS, no dependencies) */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  /* ---------- Sticky header state ---------- */
  var header = document.querySelector(".site-header");
  var backTop = document.querySelector(".back-top");
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-scrolled", y > 10);
    document.body.classList.toggle("topbar-hidden", y > 38);
    if (backTop) backTop.classList.toggle("is-visible", y > 700);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  if (backTop) backTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  function closeNav() {
    if (!toggle || !nav) return;
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  }
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeNav); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { closeNav(); toggle.focus(); } });
    window.addEventListener("resize", function () { if (window.innerWidth > 1080) closeNav(); });
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Reviews carousel ---------- */
  document.querySelectorAll("[data-carousel]").forEach(function (c) {
    var track = c.querySelector(".carousel__track");
    var prev = c.querySelector("[data-prev]");
    var next = c.querySelector("[data-next]");
    function step() { var item = track.firstElementChild; return item ? item.getBoundingClientRect().width + 24 : 300; }
    if (prev) prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    if (next) next.addEventListener("click", function () {
      var atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 10;
      track.scrollTo({ left: atEnd ? 0 : track.scrollLeft + step(), behavior: "smooth" });
    });
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Contact form ----------
     No backend is configured. If the form has a data-endpoint attribute
     (e.g. a Formspree URL), it is sent there with fetch. Otherwise the
     visitor's own email app is opened with the message pre-filled, and
     we say so plainly — no fake "message sent" confirmation. */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    var status = form.querySelector(".form__status");
    var lang = document.documentElement.lang === "en" ? "en" : "fr";
    var T = {
      fr: {
        required: "Ce champ est obligatoire.",
        email: "Merci d’indiquer une adresse e-mail valide.",
        phone: "Merci d’indiquer un numéro valide.",
        consent: "Merci d’accepter pour que je puisse vous répondre.",
        fix: "Merci de corriger les champs indiqués.",
        mailto: "Votre messagerie va s’ouvrir avec votre message pré-rempli. Il ne reste qu’à cliquer sur « Envoyer ». Si rien ne s’ouvre, écrivez directement à ",
        sending: "Envoi en cours…",
        sent: "Merci ! Votre message a bien été envoyé. Je vous réponds dès que possible.",
        failed: "L’envoi n’a pas abouti. Vous pouvez m’écrire directement à "
      },
      en: {
        required: "This field is required.",
        email: "Please enter a valid email address.",
        phone: "Please enter a valid phone number.",
        consent: "Please tick this box so I can reply to you.",
        fix: "Please correct the highlighted fields.",
        mailto: "Your email app will open with your message pre-filled — just press “Send”. If nothing opens, write directly to ",
        sending: "Sending…",
        sent: "Thank you! Your message has been sent. I’ll get back to you as soon as possible.",
        failed: "Sending failed. You can write to me directly at "
      }
    }[lang];

    function setError(field, msg) {
      var wrap = field.closest(".field") || field.closest(".checkbox");
      if (!wrap) return;
      var err = wrap.querySelector(".field__error");
      if (msg) {
        wrap.classList.add("has-error");
        field.setAttribute("aria-invalid", "true");
        if (err) err.textContent = msg;
      } else {
        wrap.classList.remove("has-error");
        field.removeAttribute("aria-invalid");
      }
    }
    function validateField(f) {
      var v = (f.type === "checkbox") ? f.checked : f.value.trim();
      if (f.required && !v) { setError(f, f.type === "checkbox" ? T.consent : T.required); return false; }
      if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) { setError(f, T.email); return false; }
      if (f.type === "tel" && v && !/^[+0-9 ().-]{6,20}$/.test(v)) { setError(f, T.phone); return false; }
      setError(f, null);
      return true;
    }
    var fields = form.querySelectorAll("input:not(.hp input), select, textarea");
    fields.forEach(function (f) {
      f.addEventListener("blur", function () { if (f.value || f.type === "checkbox") validateField(f); });
      f.addEventListener("input", function () { if (f.getAttribute("aria-invalid")) validateField(f); });
    });
    function show(type, html) {
      status.className = "form__status is-visible form__status--" + type;
      status.innerHTML = html;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = true, first = null;
      fields.forEach(function (f) { if (!validateField(f)) { ok = false; first = first || f; } });
      var hp = form.querySelector(".hp input");
      if (hp && hp.value) return; // bot
      if (!ok) { show("error", T.fix); if (first) first.focus(); return; }

      var to = form.getAttribute("data-mailto");
      var endpoint = form.getAttribute("data-endpoint");
      var data = new FormData(form);

      if (endpoint) {
        show("info", T.sending);
        fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
          .then(function (r) { if (!r.ok) throw new Error(); show("info", T.sent); form.reset(); })
          .catch(function () { show("error", T.failed + '<a href="mailto:' + to + '">' + to + "</a>."); });
        return;
      }

      var get = function (n) { return (data.get(n) || "").toString().trim(); };
      var subject = (get("subject") || "Demande") + " — " + get("firstname") + " " + get("lastname");
      var body =
        (lang === "fr" ? "Prénom : " : "First name: ") + get("firstname") + "\n" +
        (lang === "fr" ? "Nom : " : "Last name: ") + get("lastname") + "\n" +
        "E-mail : " + get("email") + "\n" +
        (lang === "fr" ? "Téléphone : " : "Phone: ") + (get("phone") || "—") + "\n" +
        (get("location") ? ((lang === "fr" ? "Lieu souhaité : " : "Preferred location: ") + get("location") + "\n") : "") +
        "\n" + get("message");
      window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      show("info", T.mailto + '<a href="mailto:' + to + '">' + to + "</a>.");
    });
  }
})();
