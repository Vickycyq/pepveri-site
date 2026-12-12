/* Pepveri Hugo theme — interactions */
(function () {
  "use strict";

  // Mobile navigation
  var burger = document.getElementById("navBurger");
  var nav = document.getElementById("siteNav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      nav.classList.toggle("open");
    });
  }

  // Language dropdown
  var lang = document.getElementById("langSwitch");
  var langBtn = document.getElementById("langBtn");
  if (lang && langBtn) {
    langBtn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = lang.classList.toggle("open");
      langBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", function () {
      lang.classList.remove("open");
      langBtn.setAttribute("aria-expanded", "false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") lang.classList.remove("open");
    });
  }

  // Scroll reveal
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    items.forEach(function (el) { io.observe(el); });
    // Safety net: never leave content hidden if the observer does not fire
    window.setTimeout(function () {
      items.forEach(function (el) { el.classList.add("in"); });
    }, 2200);
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  // ---- Lead forms -------------------------------------------------------
  // Delivers to a form endpoint when one is configured in hugo.toml
  // (site.Params.formEndpoint), otherwise falls back to the visitor's mail client.
  function collect(form) {
    var out = {};
    var els = form.querySelectorAll("input, textarea, select");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (!el.name || el.type === "submit" || el.type === "file" || el.type === "hidden") continue;
      if (el.type === "checkbox") { out[el.name] = el.checked ? "yes" : "no"; continue; }
      out[el.name] = (el.value || "").trim();
    }
    return out;
  }

  function postLead(form, payload, onOk, onFail) {
    var endpoint = (form.getAttribute("data-endpoint") || "").trim();
    var key = (form.getAttribute("data-key") || "").trim();
    if (payload._honey) { onOk(); return; }   // bot trap: pretend success, send nothing
    if (!endpoint) { onFail(); return; }
    if (key) payload.access_key = key;
    var done = false;
    var timer = window.setTimeout(function () { if (!done) { done = true; onFail(); } }, 12000);
    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      if (!done) { done = true; window.clearTimeout(timer); onOk(); }
    }).catch(function () {
      if (!done) { done = true; window.clearTimeout(timer); onFail(); }
    });
  }

  function mailto(to, subject, body) {
    window.location.href = "mailto:" + to +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  }

  var form = document.getElementById("rfqForm");
  var ok = document.getElementById("rfqOk");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var to = form.getAttribute("data-email") || "business@pepveri.com";
      var d = collect(form);
      var subject = "RFQ — " + (d.company || d.name || "New inquiry");
      var payload = { _subject: subject, subject: subject, _template: "table", page: location.href };
      for (var k in d) payload[k] = d[k];

      var showOk = function (msg) {
        if (!ok) return;
        if (msg) ok.textContent = msg;
        ok.style.display = "block";
      };

      postLead(form, payload, function () {
        showOk(form.getAttribute("data-msg-sent"));
        form.reset();
      }, function () {
        mailto(to, subject, [
          "Name: " + (d.name || ""),
          "Email: " + (d.email || ""),
          "Company: " + (d.company || ""),
          "Market: " + (d.market || ""),
          "OE / Part numbers: " + (d.parts || ""),
          "",
          "Message:",
          d.message || ""
        ].join("\n"));
        showOk(form.getAttribute("data-msg-mail"));
      });
    });
  }

  // VIN / fitment request — same delivery path, plus file-name feedback
  var vinForm = document.getElementById("vinForm");
  if (vinForm) {
    var vinFiles = document.getElementById("vin-files");
    var vinList = document.getElementById("vinFiles");
    var vinOk = document.getElementById("vinOk");

    if (vinFiles && vinList) {
      vinFiles.addEventListener("change", function () {
        var names = [];
        for (var i = 0; i < vinFiles.files.length; i++) names.push(vinFiles.files[i].name);
        vinList.textContent = names.join(", ");
      });
    }

    var vinEmail = document.getElementById("vin-email");
    if (vinEmail) {
      vinEmail.addEventListener("input", function () { vinEmail.setCustomValidity(""); });
    }

    vinForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var contact = function (id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : "";
      };
      if (!contact("vin-email") && !contact("vin-phone")) {
        if (vinEmail) {
          vinEmail.setCustomValidity(vinForm.getAttribute("data-msg-contact") || "Add an email or WhatsApp.");
          vinEmail.reportValidity();
          vinEmail.focus();
        }
        return;
      }
      var to = vinForm.getAttribute("data-email") || "business@pepveri.com";
      var get = function (id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : "";
      };
      var files = [];
      if (vinFiles && vinFiles.files) {
        for (var i = 0; i < vinFiles.files.length; i++) files.push(vinFiles.files[i].name);
      }

      var subject = "VIN parts request — " + (get("vin-oe") || get("vin-part") || get("vin-vin") || "new inquiry");
      var payload = {
        _subject: subject, subject: subject, _template: "table", page: location.href,
        vin: get("vin-vin"), part: get("vin-part"), oe: get("vin-oe"),
        files: files.join(", "), email: get("vin-email"),
        phone: get("vin-phone"), message: get("vin-notes")
      };

      postLead(vinForm, payload, function () {
        if (vinOk) vinOk.style.display = "block";
        vinForm.reset();
        if (vinList) vinList.textContent = "";
      }, function () {
        var parts = [];
        if (payload.vin) parts.push("VIN / chassis: " + payload.vin);
        if (payload.part) parts.push("Part: " + payload.part);
        if (payload.oe) parts.push("OE / reference: " + payload.oe);
        if (payload.files) parts.push("Files to attach: " + payload.files);
        if (payload.email) parts.push("Email: " + payload.email);
        if (payload.phone) parts.push("Phone / WhatsApp: " + payload.phone);
        if (payload.message) parts.push("", "Details:", payload.message);
        mailto(to, subject, parts.join("\n"));
        if (vinOk) vinOk.style.display = "block";
      });
    });
  }
})();
