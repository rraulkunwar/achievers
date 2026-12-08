/* ==========================================================
   Form handling for Netlify Forms (contact + job application)
   Submissions appear in Netlify > Forms and can be emailed
   to info@achievergroups.tech via a form notification.
   ========================================================== */
(function () {
  "use strict";
  var forms = document.querySelectorAll("form[data-netlify]");
  Array.prototype.forEach.call(forms, function (form) {
    var status = form.querySelector(".form-status");
    var btn = form.querySelector('button[type="submit"]');

    function say(msg, ok) {
      if (!status) return;
      status.textContent = msg;
      status.className = "form-status " + (ok ? "ok" : "err");
    }
    form.addEventListener("input", function () { if (status) { status.textContent = ""; status.className = "form-status"; } });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      // job application: record which position was opened
      var job = form.querySelector('input[name="job"]');
      var title = document.getElementById("modalTitle");
      if (job && title) job.value = title.textContent.trim();

      var original = btn ? btn.textContent : "";
      if (btn) { btn.disabled = true; btn.textContent = "Sending…"; }
      say("", true);

      var body = new URLSearchParams(new FormData(form)).toString();
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body
      }).then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        form.reset();
        say("Thank you! Your message has been sent. We’ll get back to you within one business day.", true);
      }).catch(function () {
        say("Sorry, we couldn’t send that. Please email us directly at info@achievergroups.tech.", false);
      }).then(function () {
        if (btn) { btn.disabled = false; btn.textContent = original; }
      });
    });
  });
})();
