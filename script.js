(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const ICONS = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
    compass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"></path></svg>'
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === "string") node.textContent = text;
    return node;
  }

  function initTheme() {
    const saved = localStorage.getItem("anju-portfolio-theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));

    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("anju-portfolio-theme", next);
    });
  }

  function initBanner() {
    const banner = document.getElementById("draft-banner");
    const text = document.getElementById("draft-banner-text");
    const closeBtn = document.getElementById("dismiss-banner");
    if (!banner || !text) return;

    if (data.draftNotice?.enabled && sessionStorage.getItem("anju-draft-dismissed") !== "1") {
      text.textContent = data.draftNotice.message;
      banner.hidden = false;
    }

    closeBtn?.addEventListener("click", () => {
      banner.hidden = true;
      sessionStorage.setItem("anju-draft-dismissed", "1");
    });
  }

  function renderIdentity() {
    const id = data.identity;
    document.getElementById("brand-monogram").textContent = id.monogram;
    document.getElementById("brand-name").textContent = id.name;
    document.getElementById("hero-eyebrow").textContent = id.eyebrow;
    document.getElementById("hero-name").textContent = id.name;
    document.getElementById("hero-headline").textContent = id.headline;
    document.getElementById("hero-positioning").textContent = id.positioning;
    document.getElementById("hero-availability").textContent = id.availability;
    document.getElementById("avatar-initials").textContent = id.monogram;

    if (id.location) {
      const loc = document.getElementById("hero-location");
      loc.textContent = `Based in ${id.location}`;
      loc.hidden = false;
    }

    if (id.avatarUrl) {
      const slot = document.getElementById("avatar-slot");
      slot.innerHTML = "";
      const img = document.createElement("img");
      img.src = id.avatarUrl;
      img.alt = id.avatarAlt || id.name;
      slot.appendChild(img);
    }

    const allSkillNames = data.skillGroups.flatMap((g) => g.items.map((i) => i.name));
    document.getElementById("dossier-focus").textContent = allSkillNames.join(" · ");
    document.getElementById("dossier-languages").textContent = id.languages.join(", ");
    document.getElementById("dossier-interests").textContent = id.interests.map((i) => i.label).join(", ");

    document.getElementById("about-intro").textContent = id.introduction;
    document.getElementById("about-style").textContent = id.workingStyle;
    document.getElementById("about-exploring").textContent = id.currentlyExploring;
    document.getElementById("footer-name").textContent = id.name;
    document.getElementById("footer-year").textContent = String(new Date().getFullYear());

    const langList = document.getElementById("languages-list");
    id.languages.forEach((lang) => langList.appendChild(el("li", "pill", lang)));

    const intList = document.getElementById("interests-list");
    id.interests.forEach((item) => {
      const li = el("li", "interest-chip");
      li.innerHTML = ICONS[item.icon] || ICONS.sparkles;
      li.appendChild(el("span", "", item.label));
      intList.appendChild(li);
    });
  }

  function renderProjects() {
    const container = document.getElementById("projects-list");
    data.projects.forEach((project) => {
      const card = el("article", "project-entry reveal");
      card.appendChild(el("div", "project-entry__index", project.index));

      const body = el("div", "project-entry__body");
      const header = el("div", "project-entry__header");
      header.appendChild(el("span", "project-entry__domain", project.domain));
      if (project.isPlaceholder) {
        header.appendChild(el("span", "project-entry__badge", "Placeholder Slot"));
      }
      body.appendChild(header);
      body.appendChild(el("h3", "", project.title));

      const dl = el("dl", "project-narrative");
      const fields = [
        ["Problem", project.problem],
        ["Approach", project.approach],
        ["Contribution", project.contribution],
        ["Outcome", project.outcome]
      ];
      fields.forEach(([label, value]) => {
        const wrap = el("div");
        wrap.appendChild(el("dt", "", label));
        wrap.appendChild(el("dd", "", value));
        dl.appendChild(wrap);
      });
      body.appendChild(dl);

      const footer = el("div", "project-entry__footer");
      const stack = el("div", "stack-row");
      project.stack.forEach((tech) => stack.appendChild(el("span", "stack-tag", tech)));
      footer.appendChild(stack);

      const links = el("div", "project-links");
      if (project.repoUrl) {
        const repo = el("a", "", "Repository");
        repo.href = project.repoUrl;
        repo.target = "_blank";
        repo.rel = "noopener noreferrer";
        links.appendChild(repo);
      }
      if (project.demoUrl) {
        const demo = el("a", "", "Live Demo");
        demo.href = project.demoUrl;
        demo.target = "_blank";
        demo.rel = "noopener noreferrer";
        links.appendChild(demo);
      }
      if (!project.repoUrl && !project.demoUrl) {
        links.appendChild(el("span", "", "Links: [Add Repository / Demo URL]"));
      }
      footer.appendChild(links);
      body.appendChild(footer);

      card.appendChild(body);
      container.appendChild(card);
    });
  }

  function renderSkills() {
    const container = document.getElementById("skills-groups");
    data.skillGroups.forEach((group) => {
      const box = el("article", "skill-group reveal");
      box.appendChild(el("h3", "", group.group));
      box.appendChild(el("p", "skill-group__desc", group.description));

      const list = el("ul", "skill-items");
      group.items.forEach((item) => {
        const li = el("li", "skill-item");
        li.appendChild(el("strong", "", item.name));
        li.appendChild(el("span", "", item.detail));
        list.appendChild(li);
      });

      box.appendChild(list);
      container.appendChild(box);
    });
  }

  function renderTimelines() {
    const edu = document.getElementById("education-timeline");
    data.education.forEach((item) => {
      const li = el("li", "timeline__item");
      li.appendChild(el("p", "timeline__title", item.qualification));
      li.appendChild(el("p", "timeline__meta", `${item.institution} · ${item.year}`));
      li.appendChild(el("p", "timeline__notes", item.notes));
      edu.appendChild(li);
    });

    const exp = document.getElementById("experience-timeline");
    data.experience.forEach((item) => {
      const li = el("li", "timeline__item");
      li.appendChild(el("p", "timeline__title", item.role));
      li.appendChild(el("p", "timeline__meta", `${item.organization} · ${item.period}`));
      li.appendChild(el("p", "timeline__notes", item.notes));
      exp.appendChild(li);
    });
  }

  function renderContact() {
    const c = data.contact;
    document.getElementById("contact-note").textContent = c.note;

    const container = document.getElementById("contact-cards");
    const feedback = document.getElementById("copy-feedback");

    const emailRow = el("div", "contact-row");
    const emailLeft = el("div");
    emailLeft.appendChild(el("span", "contact-row__label", "Email"));
    if (c.email) {
      const mail = el("a", "", c.email);
      mail.href = `mailto:${c.email}`;
      emailLeft.appendChild(mail);
    } else {
      emailLeft.appendChild(el("span", "", c.emailPlaceholder));
    }
    emailRow.appendChild(emailLeft);

    if (c.email) {
      const copyBtn = el("button", "copy-btn", "Copy Email");
      copyBtn.type = "button";
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(c.email);
          feedback.textContent = "Email address copied to clipboard.";
        } catch {
          feedback.textContent = `Email: ${c.email}`;
        }
      });
      emailRow.appendChild(copyBtn);
    }
    container.appendChild(emailRow);

    c.links.forEach((link) => {
      const row = el("div", "contact-row");
      const left = el("div");
      left.appendChild(el("span", "contact-row__label", link.label));
      if (link.url) {
        const a = el("a", "", link.url);
        a.href = link.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        left.appendChild(a);
      } else {
        left.appendChild(el("span", "", link.placeholder));
      }
      row.appendChild(left);
      container.appendChild(row);
    });
  }

  function initMobileMenu() {
    const toggle = document.getElementById("menu-toggle");
    const nav = document.getElementById("primary-nav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initRevealObserver() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((item) => observer.observe(item));
  }

  initTheme();
  initBanner();
  renderIdentity();
  renderProjects();
  renderSkills();
  renderTimelines();
  renderContact();
  initMobileMenu();
  initRevealObserver();
})();
