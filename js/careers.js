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

  // Job Openings Data
  var jobs = [
    {
      title: "NestJS Developer",
      desc: "Join our fast-growing team and make an impact.",
      about: "Achiever  is looking for a NestJS Developer to be a part of our amazing team and company. With Achiever, you will have a chance to learn new things, connect with experts, and build enterprise-grade backend architectures.",
      tech: ["Proficient with JavaScript and NodeJS", "Experience with NodeJS framework, such as NestJS", "Familiar with basic front-end technologies, such as HTML5 and CSS", "Experience with code versioning tools, such as Git"]
    },
    {
      title: "NextJS Developer",
      desc: "Join our fast-growing team and make an impact.",
      about: "Achiever is looking for a NextJS Developer to build high-performance, responsive web applications with server-side rendering and exceptional user experiences.",
      tech: ["Deep expertise in React and Next.js framework", "Proficient in TypeScript, HTML5, and modern CSS frameworks", "Experience with REST/GraphQL APIs and state management", "Understanding of SEO best practices and web performance optimization"]
    },
    {
      title: "Software Tester",
      desc: "Join our fast-growing team and make an impact.",
      about: "Achiever is looking for a Software Tester to ensure our applications meet rigorous quality standards through manual and automated testing strategies.",
      tech: ["Experience in designing test cases, test plans, and test scripts", "Familiarity with automated testing tools (Selenium, Cypress, or Jest)", "Knowledge of bug tracking systems like Jira", "Strong analytical mindset and attention to detail"]
    },
    {
      title: "UI/UX Design",
      desc: "Join our fast-growing team and make an impact.",
      about: "Achiever is looking for a UI/UX Designer to craft intuitive, human-centered interfaces and engaging user experiences for web and mobile products.",
      tech: ["Proficiency in design tools like Figma or Adobe XD", "Strong portfolio demonstrating user research, wireframing, and prototyping", "Understanding of design systems and responsive web layouts", "Excellent communication and collaboration skills"]
    },
    {
      title: "Frontend Developer",
      desc: "Join our fast-growing team and make an impact.",
      about: "Achiever is looking for a Frontend Developer to turn complex user requirements into clean, performant, and delightful web interfaces.",
      tech: ["Strong mastery of HTML5, CSS3, and JavaScript (ES6+)", "Hands-on experience with modern frontend frameworks (React, Vue, or Svelte)", "Responsive design and cross-browser compatibility expertise", "Familiarity with Git and Agile team workflows"]
    },
    {
      title: "React JS / React Native Developer",
      desc: "Join our fast-growing team and make an impact.",
      about: "Achiever is looking for a versatile React & React Native Developer to build seamless multi-platform web and mobile applications.",
      tech: ["Proven commercial experience with React.js and React Native", "Experience integrating native device APIs and third-party libraries", "Solid understanding of mobile UI/UX guidelines (iOS & Android)", "Familiarity with state management libraries (Redux, Context API)"]
    },
    {
      title: "Java Developer",
      desc: "Join our fast-growing team and make an impact.",
      about: "Achiever is looking for a Java Developer to design, build, and maintain high-volume, low-latency mission-critical enterprise systems.",
      tech: ["Strong expertise in Java and Spring Boot framework", "Experience building and consuming RESTful microservices", "Proficiency with relational databases (PostgreSQL, MySQL) and ORM tools", "Knowledge of containerization tools like Docker and Kubernetes"]
    },
    {
      title: "Node.JS Developer",
      desc: "Join our fast-growing team and make an impact.",
      about: "Achiever is looking for a Node.JS Developer to build scalable network applications and robust backend services.",
      tech: ["Expertise in Node.js and asynchronous programming", "Experience with Express.js, NestJS, or similar backend frameworks", "Database design and management (MongoDB, PostgreSQL)", "Experience setting up secure authentication, JWT, and API gateways"]
    }
  ];

  var grid = document.getElementById("jobsGrid");
  var modal = document.getElementById("jobModal");
  var modalTitle = document.getElementById("modalTitle");
  var modalAbout = document.getElementById("modalAbout");
  var modalTechReq = document.getElementById("modalTechReq");
  var modalClose = document.getElementById("modalClose");

  // Render Job Cards
  jobs.forEach(function(job, index) {
    var card = document.createElement("div");
    card.className = "job-card";
    card.setAttribute("data-index", index);
    card.innerHTML = `
      <div>
        <h3 class="job-title">${job.title}</h3>
        <p class="job-desc">${job.desc}</p>
      </div>
      <div class="job-footer">
        <span class="job-link-text">Read Details</span>
        <span class="job-type">Full-time</span>
      </div>
    `;
    grid.appendChild(card);
  });

  // Open Modal & Color State Change on Whole Card Click
  grid.addEventListener("click", function(e) {
    var card = e.target.closest(".job-card");
    if(card) {
      // Add active clicked animation color effect
      document.querySelectorAll(".job-card").forEach(c => c.classList.remove("clicked"));
      card.classList.add("clicked");

      var idx = card.getAttribute("data-index");
      var job = jobs[idx];
      modalTitle.textContent = job.title;
      modalAbout.textContent = job.about;
      modalTechReq.innerHTML = job.tech.map(t => `<li>${t}</li>`).join("");
      modal.classList.add("open");
      document.body.style.overflow = "hidden";
    }
  });

  // Close Modal
  function closeModal() {
    modal.classList.remove("open");
    document.body.style.overflow = "auto";
    document.querySelectorAll(".job-card").forEach(c => c.classList.remove("clicked"));
  }

  modalClose.onclick = closeModal;
  modal.onclick = function(e) {
    if(e.target === modal) closeModal();
  };
  document.addEventListener("keydown", function(e) {
    if(e.key === "Escape") closeModal();
  });
})();
