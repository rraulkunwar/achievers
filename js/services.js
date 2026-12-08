(function(){
  var rt = document.documentElement, nv = document.getElementById("nv");
  document.getElementById("th").onclick = function() {
    rt.dataset.theme = rt.dataset.theme === "dark" ? "light" : "dark";
  };
  document.getElementById("bg").onclick = function() {
    nv.classList.toggle("open");
  };
  nv.onclick = function() {
    nv.classList.remove("open");
  };
  document.getElementById("up").onclick = function() {
    scrollTo({top: 0, behavior: "smooth"});
  };

  var servicesData = [
    {
      title: "Custom Software Development",
      desc: "Tailored software solutions engineered to automate business workflows, improve operational efficiency, and scale your digital products.",
      chips: ["Bespoke Architecture", "Microservices & APIs", "Workflow Automation"]
    },
    {
      title: "Web Application Development",
      desc: "High-performance, scalable web applications, business portals, SaaS platforms, and enterprise dashboards built with modern frameworks.",
      chips: ["React JS", "Next.js", "Node.js", "SaaS Multi-Tenant"]
    },
    {
      title: "Digital Marketing Solutions",
      desc: "Data-driven digital marketing, search engine optimization, content strategy, and user conversion pipelines tailored for growing digital brands.",
      chips: ["SEO Strategy", "Conversion Optimization", "Analytics", "Growth Hacking"]
    },
    {
      title: "Enterprise Software Solutions",
      desc: "Mission-critical enterprise software, ERP integrations, microservices, and secure digital infrastructure for growing companies.",
      chips: ["Mission-Critical Security", "ERP & CRM Integration", "Legacy Modernization"]
    },
  {
      title: "Dedicated Development Teams",
      desc: "Elite pre-vetted developers and dedicated engineering squads working seamlessly as an extension of your company.",
      chips: ["Staff Augmentation", "Remote Talent", "Agile Pods"]
    },
    {
      title: "It Training & Internships",
      desc: "Comprehensive IT courses and hands-on internships designed to build skills, evaluate real project work, and place ambitious professionals into tech careers.",
      chips: ["Expert Instructors", "Project Evaluations", "Internships & Placements"]
    }
  ];

  var tabs = document.querySelectorAll("#svcSidebar .svc-tab");
  var titleEl = document.getElementById("svcTitle");
  var descEl = document.getElementById("svcDesc");
  var chipsEl = document.getElementById("svcChips");

  function selectService(idx) {
    if (idx < 0 || idx >= servicesData.length) idx = 0;
    tabs.forEach(t => t.classList.remove("active"));
    tabs[idx].classList.add("active");

    var data = servicesData[idx];
    titleEl.textContent = data.title;
    descEl.textContent = data.desc;
    chipsEl.innerHTML = data.chips.map(c => '<span class="svc-tag-chip">' + c + '</span>').join("");
  }

  // Check URL parameters for tab selection (e.g. services.html?tab=1)
  var urlParams = new URLSearchParams(window.location.search);
  var tabParam = urlParams.get('tab');
  var initialIdx = tabParam !== null ? parseInt(tabParam) : 5;
  selectService(initialIdx);

  tabs.forEach(function(tab) {
    tab.addEventListener("click", function() {
      var idx = parseInt(this.getAttribute("data-index"));
      selectService(idx);
    });
  });
})();
