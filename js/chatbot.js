/* ==========================================================
   Achiever Groups – website assistant
   - answers common questions (keyword matching, no server)
   - "Plan my project" builds a short brief
   - hands off to email (mailto) at the end
   ========================================================== */
(function () {
  "use strict";

  var EMAIL = "info@achievergroups.tech";
  var PHONE = "+977-9717602886";
  var PHONE_HREF = "tel:+9779717602886";
  var ADDRESS = "ABC Complex, Putalisadak, Kathmandu";

  /* ---------- knowledge base (all facts come from the site) ---------- */
  var KB = [
    {
      id: "services", label: "Our services",
      kw: ["service", "what do you do", "what you do", "offer", "solutions"],
      a: "We offer six core services: custom software development, web application development, mobile apps (iOS & Android), enterprise software solutions, dedicated development teams, and IT training & internships.",
      links: [{ t: "See all services", h: "services.html" }]
    },
    {
      id: "custom", label: "Custom software",
      kw: ["custom", "bespoke", "tailored", "automation", "automate", "workflow", "api"],
      a: "Custom software is built around your business: bespoke architecture, microservices and APIs, and workflow automation to cut manual work and help your product scale.",
      links: [{ t: "Services", h: "services.html" }]
    },
    {
      id: "web", label: "Web apps",
      kw: ["web app", "website", "web development", "portal", "saas", "dashboard", "react", "next.js", "nextjs", "node"],
      a: "We build high-performance web applications, business portals, SaaS platforms and enterprise dashboards using modern frameworks such as React, Next.js and Node.js.",
      links: [{ t: "Services", h: "services.html" }]
    },
    {
      id: "mobile", label: "Mobile apps",
      kw: ["mobile", "android", "ios", "iphone", "flutter", "kotlin", "swift", "react native", "app development"],
      a: "We deliver native and cross-platform mobile apps for iOS and Android, using Swift, Kotlin, React Native and Flutter.",
      links: [{ t: "Services", h: "services.html" }]
    },
    {
      id: "enterprise", label: "Enterprise software",
      kw: ["enterprise", "erp", "crm", "legacy", "modernis", "moderniz", "microservice", "java", ".net", "postgres"],
      a: "For growing companies we build mission-critical enterprise software: ERP and CRM integration, legacy modernization, microservices and secure digital infrastructure (Java, .NET, PostgreSQL).",
      links: [{ t: "Services", h: "services.html" }]
    },
    {
      id: "team", label: "Dedicated teams",
      kw: ["dedicated", "team", "hire", "developer", "staff", "augmentation", "remote", "pod", "outsourc"],
      a: "Our dedicated development teams are pre-vetted engineers who work as an extension of your company, aligned to your timezone and scalable within days.",
      links: [{ t: "Services", h: "services.html" }]
    },
    {
      id: "training", label: "Training & internships",
      kw: ["train", "course", "intern", "academy", "learn", "placement", "student", "class"],
      a: "Our IT Academy runs hands-on courses led by industry experts, with real-world project evaluations, skill-gap analysis, and internship and placement support. For course schedules and fees, please email us.",
      links: [{ t: "Services", h: "services.html" }],
      email: "Question about IT training & internships"
    },
    {
      id: "tech", label: "Technologies",
      kw: ["tech", "stack", "language", "framework", "python", "llm", "database", "cloud"],
      a: "We work with React, Next.js, Node.js, Java, .NET, PostgreSQL, Swift, Kotlin, Flutter, React Native, Python and LLM integrations.",
      links: []
    },
    {
      id: "ai", label: "AI & automation",
      kw: [" ai ", "artificial", "machine learning", "chatbot", "gpt", "agent"],
      a: "AI is part of our work: Python and LLM integrations, and automation of backend workflows. Our blog has articles on how AI fits into real business systems.",
      links: [{ t: "Read our blog", h: "blogs.html" }]
    },
    {
      id: "process", label: "How we work",
      kw: ["process", "how do you work", "how we work", "methodology", "agile", "steps", "approach", "stages"],
      a: "Every project follows six steps: 1) Discovery & planning, 2) UI/UX design, 3) Development & engineering, 4) QA & testing, 5) Deployment & launch, 6) Maintenance & scaling.",
      links: [{ t: "See the process", h: "index.html#process" }]
    },
    {
      id: "endtoend", label: "End-to-end delivery",
      kw: ["end-to-end", "end to end", "full cycle", "from scratch", "idea"],
      a: "Yes. From discovery and design to development, testing, deployment and long-term support.",
      links: []
    },
    {
      id: "quality", label: "Security & quality",
      kw: ["secure", "security", "quality", "testing", "bug", "code review", "ci/cd", "audit"],
      a: "Code reviews, automated testing, CI/CD pipelines and security audits are part of every project.",
      links: []
    },
    {
      id: "rescue", label: "Rescue a project",
      kw: ["rescue", "failing", "stuck", "already underway", "existing project", "take over", "fix my"],
      a: "Yes. We audit the codebase and plan, stabilise what exists, and get delivery back on track.",
      links: [],
      email: "Help with an existing project"
    },
    {
      id: "pricing", label: "Pricing",
      kw: ["price", "pricing", "cost", "quote", "budget", "how much", "rate", "fee", "charge"],
      a: "Pricing depends on scope, team size and timeline, so we don’t publish fixed prices. The quickest route to a quote is a short project brief.",
      links: [],
      brief: true
    },
    {
      id: "timeline", label: "Timelines",
      kw: ["how long", "timeline", "deadline", "duration", "weeks", "months", "delivery time", "turnaround"],
      a: "Timelines depend on scope. We start with discovery and planning to outline a clear roadmap, then give you a realistic schedule.",
      links: [],
      brief: true
    },
    {
      id: "about", label: "About us",
      kw: ["about", "who are you", "company", "experience", "clients", "portfolio", "case stud", "achiever"],
      a: "Achiever Groups is a software house and research centre in Kathmandu serving businesses in Nepal and globally: 9+ years of experience, 100+ projects completed, 15+ expert developers and 98% client satisfaction.",
      links: [{ t: "Home", h: "index.html" }]
    },
    {
      id: "careers", label: "Careers",
      kw: ["career", "job", "vacanc", "opening", "apply", "recruit", "work for", "work with you", "position"],
      a: "Open roles are listed on our Careers page (for example NestJS, Next.js, React / React Native, Java, Node.js, QA and UI/UX). You can apply directly there.",
      links: [{ t: "View careers", h: "careers.html" }]
    },
    {
      id: "blog", label: "Blog & insights",
      kw: ["blog", "article", "insight", "news", "read"],
      a: "We publish practical articles on software development, AI, automation and digital transformation.",
      links: [{ t: "Read the blog", h: "blogs.html" }]
    },
    {
      id: "contact", label: "Contact & location",
      kw: ["contact", "phone", "call", "address", "location", "where", "office", "visit", "reach", "kathmandu", "map"],
      a: "You can reach us at " + EMAIL + " or " + PHONE + ". Our office is at " + ADDRESS + ". We aim to reply within one business day.",
      links: [{ t: "Contact page", h: "contact.html" }, { t: "Call us", h: PHONE_HREF }]
    }
  ];

  var GREETING = [" hello ", " hi ", " hey ", " namaste ", " good morning ", " good evening ", " good afternoon "];
  var THANKS = [" thank", " thanks ", " great ", " awesome "];
  var HUMAN = ["human", "person", "someone", "agent", "talk to", "speak to", "representative", "support", "email", "mail"];

  /* ---------- project brief flow ---------- */
  var BRIEF_TYPES = ["Custom software", "Web app", "Mobile app", "Enterprise / ERP", "Dedicated team", "AI & automation", "Not sure yet"];
  var BRIEF_GOAL = ["New product from scratch", "Improve or extend an existing one", "Rescue a project in trouble", "Not sure yet"];
  var BRIEF_TIME = ["As soon as possible", "1–3 months", "3–6 months", "Flexible"];
  var BRIEF_BUDGET = ["Under $5k", "$5k–$20k", "$20k+", "I’d rather discuss it"];

  /* ---------- helpers ---------- */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function mailto(subject, body) {
    return "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }
  function norm(s) {
    return " " + String(s).toLowerCase().replace(/[^a-z0-9+#./\s-]/g, " ").replace(/\s+/g, " ").trim() + " ";
  }
  function hasAny(t, list) {
    return list.some(function (k) { return t.indexOf(k) > -1; });
  }

  /* ---------- build the widget ---------- */
  var launch = el("button", "ach-bot-launch");
  launch.type = "button";
  launch.setAttribute("aria-label", "Open chat assistant");
  launch.setAttribute("aria-expanded", "false");
  launch.setAttribute("aria-controls", "achBot");
  launch.appendChild(el("span", "ach-bot-launch-ico", "💬"));
  launch.appendChild(el("span", "ach-bot-launch-txt", "Chat with us"));

  var box = el("section", "ach-bot");
  box.id = "achBot";
  box.setAttribute("role", "dialog");
  box.setAttribute("aria-label", "Achiever Groups assistant");

  var head = el("div", "ach-bot-head");
  var headTxt = el("div", "ach-bot-title");
  headTxt.appendChild(el("b", "", "Achiever Assistant"));
  headTxt.appendChild(el("small", "", "Quick answers · project brief · email"));
  var closeBtn = el("button", "ach-bot-close", "×");
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", "Close chat");
  head.appendChild(headTxt);
  head.appendChild(closeBtn);

  var log = el("div", "ach-bot-log");
  log.setAttribute("aria-live", "polite");

  var form = el("form", "ach-bot-form");
  form.setAttribute("autocomplete", "off");
  var input = el("input", "ach-bot-input");
  input.type = "text";
  input.placeholder = "Type your question…";
  input.setAttribute("aria-label", "Type your message");
  input.maxLength = 400;
  var send = el("button", "ach-bot-send", "Send");
  send.type = "submit";
  form.appendChild(input);
  form.appendChild(send);

  var foot = el("div", "ach-bot-foot");
  foot.appendChild(document.createTextNode("Prefer email? "));
  var footLink = el("a", "", EMAIL);
  footLink.href = "mailto:" + EMAIL;
  foot.appendChild(footLink);

  box.appendChild(head);
  box.appendChild(log);
  box.appendChild(form);
  box.appendChild(foot);
  document.body.appendChild(box);
  document.body.appendChild(launch);

  /* ---------- state ---------- */
  var state = { mode: "idle", step: "", brief: null, misses: 0, started: false, lastQ: "" };

  function scroll() { log.scrollTop = log.scrollHeight; }
  function clearChips() {
    var old = log.querySelectorAll(".ach-bot-chips, .ach-bot-typing");
    for (var i = 0; i < old.length; i++) old[i].parentNode.removeChild(old[i]);
  }
  function user(text) {
    clearChips();
    log.appendChild(el("div", "ach-bot-msg ach-bot-user", text));
    scroll();
  }
  function bot(text, links, after) {
    clearChips();
    var typing = el("div", "ach-bot-typing");
    typing.appendChild(el("i")); typing.appendChild(el("i")); typing.appendChild(el("i"));
    log.appendChild(typing);
    scroll();
    setTimeout(function () {
      if (typing.parentNode) typing.parentNode.removeChild(typing);
      var m = el("div", "ach-bot-msg ach-bot-bot");
      m.appendChild(el("p", "", text));
      if (links && links.length) {
        var row = el("div", "ach-bot-links");
        links.forEach(function (l) {
          var a = el("a", "ach-bot-link", l.t);
          a.href = l.h;
          if (/^https?:/.test(l.h)) { a.target = "_blank"; a.rel = "noopener"; }
          row.appendChild(a);
        });
        m.appendChild(row);
      }
      log.appendChild(m);
      scroll();
      if (after) after();
    }, 380);
  }
  function chips(items) {
    var wrap = el("div", "ach-bot-chips");
    items.forEach(function (it) {
      var b;
      if (it.href) {
        b = el("a", "ach-bot-chip ach-bot-chip-main", it.label);
        b.href = it.href;
      } else {
        b = el("button", "ach-bot-chip" + (it.main ? " ach-bot-chip-main" : ""), it.label);
        b.type = "button";
        b.addEventListener("click", function () { it.fn(b); });
      }
      wrap.appendChild(b);
    });
    log.appendChild(wrap);
    scroll();
  }

  /* ---------- menus ---------- */
  function mainMenu() {
    var items = [
      { label: "📋 Plan my project", main: true, fn: startBrief },
      { label: "Our services", fn: function () { ask("services"); } },
      { label: "Technologies", fn: function () { ask("tech"); } },
      { label: "How we work", fn: function () { ask("process"); } },
      { label: "Dedicated teams", fn: function () { ask("team"); } },
      { label: "Training", fn: function () { ask("training"); } },
      { label: "Pricing", fn: function () { ask("pricing"); } },
      { label: "Careers", fn: function () { ask("careers"); } },
      { label: "Contact", fn: function () { ask("contact"); } }
    ];
    chips(items);
  }
  function endChips(extra) {
    var items = (extra || []).concat([
      { label: "📋 Plan my project", fn: startBrief },
      { label: "✉ Email the team", href: mailto("Question from the website", "Hello Achiever Groups team,\n\n" + (state.lastQ ? "My question: " + state.lastQ + "\n\n" : "")) },
      { label: "Main menu", fn: function () { state.mode = "idle"; bot("What would you like to know?", null, mainMenu); } }
    ]);
    chips(items);
  }
  function find(id) {
    for (var i = 0; i < KB.length; i++) if (KB[i].id === id) return KB[i];
    return null;
  }
  function ask(id, typed) {
    var e = find(id);
    if (!e) return;
    state.mode = "idle";
    state.misses = 0;
    state.lastQ = typed || e.label;
    if (!typed) user(e.label);
    bot(e.a, e.links, function () {
      var extra = [];
      if (e.email) extra.push({ label: "✉ Ask by email", href: mailto(e.email, "Hello Achiever Groups team,\n\n") });
      endChips(extra);
    });
  }

  /* ---------- free-text matching ---------- */
  function respond(text) {
    var t = norm(text);
    state.lastQ = text;

    if (hasAny(t, [" menu ", " start over ", " cancel ", " restart "])) {
      state.mode = "idle";
      bot("Sure. What would you like to know?", null, mainMenu);
      return;
    }
    if (hasAny(t, [" plan my project ", " project brief ", " start a project ", " new project ", " get a quote "])) {
      startBrief();
      return;
    }
    var best = null, bestScore = 0;
    KB.forEach(function (e) {
      var s = 0;
      e.kw.forEach(function (k) { if (t.indexOf(k) > -1) s += k.length > 4 ? 2 : 1; });
      if (s > bestScore) { bestScore = s; best = e; }
    });
    if (best && bestScore > 0) {
      state.misses = 0;
      state.mode = "idle";
      bot(best.a, best.links, function () {
        var extra = [];
        if (best.brief) extra.push({ label: "📋 Get a quote", main: true, fn: startBrief });
        if (best.email) extra.push({ label: "✉ Ask by email", href: mailto(best.email, "Hello Achiever Groups team,\n\nMy question: " + text + "\n\n") });
        endChips(extra);
      });
      return;
    }
    if (hasAny(t, HUMAN)) {
      handoff();
      return;
    }
    if (hasAny(t, GREETING) && t.split(" ").length < 6) {
      bot("Hello! I can answer quick questions or help you put together a project brief for our team.", null, mainMenu);
      return;
    }
    if (hasAny(t, THANKS)) {
      bot("You’re welcome! If anything else comes up, I’m here, or you can email " + EMAIL + ".", null, endChips);
      return;
    }
    state.misses++;
    handoff(true);
  }

  function handoff(missed) {
    var msg = missed
      ? "I’m not sure I can answer that one properly. Our team can, usually within one business day. Email us at " + EMAIL + " and I’ve prefilled your question for you."
      : "Of course. The quickest way to reach a person is email at " + EMAIL + ". We aim to reply within one business day.";
    bot(msg, [{ t: "Contact page", h: "contact.html" }], function () {
      chips([
        { label: "✉ Email the team", main: true, href: mailto("Question from the website", "Hello Achiever Groups team,\n\n" + (state.lastQ ? "My question: " + state.lastQ + "\n\n" : "")) },
        { label: "📋 Plan my project", fn: startBrief },
        { label: "Main menu", fn: function () { bot("What would you like to know?", null, mainMenu); } }
      ]);
    });
  }

  /* ---------- project brief ---------- */
  function startBrief() {
    user("Plan my project");
    state.mode = "brief";
    state.step = "type";
    state.brief = { types: [], goal: "", timeline: "", budget: "", name: "", notes: "" };
    bot("Great, five quick questions and I’ll prepare a brief you can send to our team. First: what do you need? Pick one or more, then tap Done.", null, askType);
  }
  function askType() {
    var picked = state.brief.types;
    var items = BRIEF_TYPES.map(function (t) {
      return {
        label: t,
        fn: function (btn) {
          var i = picked.indexOf(t);
          if (i > -1) { picked.splice(i, 1); btn.classList.remove("on"); }
          else { picked.push(t); btn.classList.add("on"); }
        }
      };
    });
    items.push({
      label: "Done ›", main: true,
      fn: function () {
        if (!picked.length) { bot("Please pick at least one option (or “Not sure yet”).", null, askType); return; }
        user(picked.join(", "));
        state.step = "goal";
        bot("Is this a new product or an existing one?", null, function () { single(BRIEF_GOAL, "goal", askTime); });
      }
    });
    chips(items);
    // re-apply highlighted state after re-render
    var groups = log.querySelectorAll(".ach-bot-chips");
    var rendered = groups.length ? groups[groups.length - 1].querySelectorAll(".ach-bot-chip") : [];
    for (var i = 0; i < rendered.length; i++) {
      if (picked.indexOf(rendered[i].textContent) > -1) rendered[i].classList.add("on");
    }
  }
  function single(list, key, next) {
    chips(list.map(function (label) {
      return {
        label: label,
        fn: function () {
          state.brief[key] = label;
          user(label);
          next();
        }
      };
    }));
  }
  function askTime() {
    state.step = "timeline";
    bot("When would you like to start or launch?", null, function () { single(BRIEF_TIME, "timeline", askBudget); });
  }
  function askBudget() {
    state.step = "budget";
    bot("Do you have a rough budget in mind? This only helps us suggest the right approach.", null, function () { single(BRIEF_BUDGET, "budget", askName); });
  }
  function askName() {
    state.step = "name";
    bot("What’s your name (and company, if any)? Type it below.", null);
    input.placeholder = "Your name / company";
    input.focus();
  }
  function askNotes() {
    state.step = "notes";
    bot("Last one: anything else we should know? Describe your idea in a sentence or two, or skip.", null, function () {
      chips([{ label: "Skip", fn: function () { user("Skip"); finishBrief(); } }]);
    });
    input.placeholder = "Short description (optional)";
    input.focus();
  }
  function briefText() {
    var b = state.brief;
    return [
      "Hello Achiever Groups team,",
      "",
      "I’d like to discuss a project.",
      "",
      "Name: " + (b.name || "-"),
      "Project type: " + (b.types.join(", ") || "-"),
      "Situation: " + (b.goal || "-"),
      "Timeline: " + (b.timeline || "-"),
      "Budget: " + (b.budget || "-"),
      "Notes: " + (b.notes || "-"),
      "",
      "(Prepared with the website assistant)"
    ].join("\n");
  }
  function finishBrief() {
    state.mode = "idle";
    state.step = "";
    input.placeholder = "Type your question…";
    var b = state.brief;
    var summary = "Here’s your brief:\n• Type: " + b.types.join(", ") + "\n• Situation: " + b.goal + "\n• Timeline: " + b.timeline + "\n• Budget: " + b.budget + "\n• Name: " + b.name + (b.notes ? "\n• Notes: " + b.notes : "");
    bot(summary + "\n\nTap “Send by email” to open your email app with everything filled in. You just press send, and our team will get back to you.", null, function () {
      chips([
        { label: "✉ Send by email", main: true, href: mailto("Project brief – " + (b.name || "website enquiry"), briefText()) },
        {
          label: "Copy brief",
          fn: function (btn) {
            var text = briefText();
            var done = function (ok) { btn.textContent = ok ? "Copied ✓" : "Copy failed"; };
            try {
              navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
            } catch (e) { done(false); }
          }
        },
        { label: "Start over", fn: startBrief },
        { label: "Main menu", fn: function () { bot("What would you like to know?", null, mainMenu); } }
      ]);
    });
  }

  /* ---------- events ---------- */
  function open() {
    box.classList.add("open");
    launch.classList.add("hide");
    launch.setAttribute("aria-expanded", "true");
    if (!state.started) {
      state.started = true;
      bot("Hi! I’m the Achiever assistant. I can answer quick questions about our work, or help you put together a project brief for our team.", null, mainMenu);
    }
    setTimeout(function () { input.focus(); }, 50);
  }
  function close() {
    box.classList.remove("open");
    launch.classList.remove("hide");
    launch.setAttribute("aria-expanded", "false");
    launch.focus();
  }
  launch.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && box.classList.contains("open")) close();
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    input.value = "";
    user(text);

    if (state.mode === "brief") {
      if (state.step === "name") {
        state.brief.name = text.slice(0, 120);
        askNotes();
        return;
      }
      if (state.step === "notes") {
        state.brief.notes = text.slice(0, 400);
        finishBrief();
        return;
      }
      if (/\b(menu|cancel|start over|restart)\b/i.test(text)) {
        state.mode = "idle";
        input.placeholder = "Type your question…";
        bot("No problem. What would you like to know?", null, mainMenu);
        return;
      }
      bot("Please choose one of the options above, or type “menu” to leave the brief.", null);
      return;
    }
    respond(text);
  });
})();
