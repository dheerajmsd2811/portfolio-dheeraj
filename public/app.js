(function () {
  "use strict";

  const state = {
    data: null,
    activeCategory: "All",
    searchQuery: "",
    archiveView: "grid",
    activeQuote: 0
  };

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function clear(node) {
    if (!node) return;
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function observeReveals() {
    const items = Array.from(document.querySelectorAll(".reveal"));
    if (!items.length) return;

    if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
      items.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const revealVisible = () => {
      const vh = window.innerHeight || 900;
      items.forEach((node) => {
        if (!node.classList.contains("is-visible") && node.getBoundingClientRect().top <= vh + 120) {
          node.classList.add("is-visible");
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 120px 0px" }
    );

    items.forEach((n) => observer.observe(n));
    window.addEventListener("scroll", revealVisible, { passive: true });
    revealVisible();
  }

  function setupScrollIndicator() {
    const label = document.getElementById("header-scroll-pct");
    if (!label) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.round(Math.min(100, Math.max(0, (window.scrollY / max) * 100))) : 0;
      label.textContent = `${String(pct).padStart(2, "0")}%`;
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function createSmartImage(src, alt, fallbackFactory) {
    const box = el("div", "smart-img-wrap");
    const img = document.createElement("img");
    img.alt = alt || "";
    img.loading = "lazy";

    let fellBack = false;
    const renderFallback = () => {
      if (fellBack) return;
      fellBack = true;
      img.remove();
      const fb = fallbackFactory();
      if (fb) box.appendChild(fb);
    };

    img.addEventListener("error", renderFallback);
    if (!src) {
      renderFallback();
    } else {
      img.src = src;
      box.appendChild(img);
    }
    return box;
  }

  function createWireframePreview(project) {
    const canvas = el("div", "wireframe-canvas");

    const nav = el("div", "wf-nav");
    nav.appendChild(el("span", "", project.title.toUpperCase()));
    nav.appendChild(el("span", "wf-pill", project.shortCategory || project.category));
    canvas.appendChild(nav);

    const archetype = project.archetype || "enterprise";
    if (archetype === "editorial") {
      const split = el("div", "wf-editorial-split");
      const photo = el("div", "wf-photo-silhouette", project.title.slice(0, 2));
      const copy = el("div", "wf-card-block");
      copy.appendChild(el("span", "mono", project.kicker || "Editorial"));
      const h = el("strong", "", project.title);
      h.style.fontSize = "1.2rem";
      copy.appendChild(h);
      copy.appendChild(el("span", "mono", project.domain));
      split.appendChild(photo);
      split.appendChild(copy);
      canvas.appendChild(split);
    } else if (archetype === "industrial") {
      const grid = el("div", "wf-spec-grid");
      const specs = [
        ["01", "Architecture", "Responsive"],
        ["02", "Region", project.region || "Global"],
        ["03", "Build", project.tags?.[0] || "Web"]
      ];
      specs.forEach(([num, label, val]) => {
        const cell = el("div", "wf-spec-cell");
        cell.appendChild(el("span", "mono", num));
        cell.appendChild(el("b", "", val));
        cell.appendChild(el("span", "", label));
        grid.appendChild(cell);
      });
      canvas.appendChild(grid);
    } else {
      const grid = el("div", "wf-enterprise-grid");
      const left = el("div", "wf-card-block");
      left.appendChild(el("span", "mono", project.kicker || "Platform"));
      const title = el("strong", "", project.title);
      title.style.fontSize = "1.25rem";
      left.appendChild(title);
      left.appendChild(el("span", "mono", (project.tags || []).join(" · ")));

      const right = el("div", "wf-stat-stack");
      const rows = [
        ["Scope", project.shortCategory || "Design & Dev"],
        ["Market", project.region || "India"],
        ["Status", "Live Site"]
      ];
      rows.forEach(([k, v]) => {
        const tile = el("div", "wf-stat-tile");
        tile.appendChild(el("span", "", k));
        tile.appendChild(el("strong", "", v));
        right.appendChild(tile);
      });

      grid.appendChild(left);
      grid.appendChild(right);
      canvas.appendChild(grid);
    }

    const foot = el("div", "wf-footer-strip");
    foot.appendChild(el("span", "", project.domain || ""));
    foot.appendChild(el("span", "", `${project.index || "01"} · ${project.region || ""}`));
    canvas.appendChild(foot);
    return canvas;
  }

  function createSpecimenFrame(project) {
    const frame = el("div", "specimen-frame");
    const bar = el("div", "specimen-bar");
    bar.appendChild(el("span", "", `${project.index || "01"} · ${project.domain || project.title}`));
    bar.appendChild(el("span", "", project.region || "Live"));
    frame.appendChild(bar);

    const viewport = el("div", "specimen-viewport");
    viewport.appendChild(
      createSmartImage(project.image, `${project.title} preview`, () => createWireframePreview(project))
    );
    frame.appendChild(viewport);
    return frame;
  }

  function createProjectShowcaseCard(project, isWide) {
    const card = el("article", `project-showcase reveal${isWide ? " is-wide" : ""}`);
    card.style.setProperty("--project-accent", project.accent || "#ff5c28");
    card.style.setProperty("--project-tint", project.surfaceTint || "#14171f");

    const visual = el("div", "project-visual");
    visual.appendChild(createSpecimenFrame(project));
    card.appendChild(visual);

    const content = el("div", "project-content");
    const top = el("div");
    const idxRow = el("div", "project-index-row");
    idxRow.appendChild(el("span", "", `${project.index || "01"} / ${project.region || "Client"}`));
    idxRow.appendChild(el("span", "", project.category));
    top.appendChild(idxRow);

    top.appendChild(el("h3", "project-title", project.title));
    top.appendChild(el("p", "project-desc", project.summary));

    const stack = el("div", "stack-list");
    (project.tags || []).forEach((tag) => stack.appendChild(el("span", "stack-chip", tag)));
    top.appendChild(stack);
    content.appendChild(top);

    const links = el("div", "project-links-row");
    const detailBtn = el("button", "action-link", "Case overview →");
    detailBtn.type = "button";
    detailBtn.addEventListener("click", () => openCaseDialog(project));
    links.appendChild(detailBtn);

    if (project.liveUrl) {
      const live = el("a", "action-link", "Visit live site ↗");
      live.href = project.liveUrl;
      live.target = "_blank";
      live.rel = "noopener noreferrer";
      links.appendChild(live);
    }

    content.appendChild(links);
    card.appendChild(content);
    return card;
  }

  function openCaseDialog(project) {
    const dialog = document.getElementById("case-dialog");
    if (!dialog) return;

    document.getElementById("dialog-meta").textContent = `${project.index || ""} · ${project.category} · ${project.region || ""}`;
    document.getElementById("dialog-title").textContent = project.title;
    document.getElementById("dialog-description").textContent = project.description || project.summary;

    const stageWrap = document.getElementById("dialog-stage");
    clear(stageWrap);
    stageWrap.style.setProperty("--project-accent", project.accent || "#ff5c28");
    stageWrap.appendChild(createSpecimenFrame(project));

    const stackWrap = document.getElementById("dialog-stack");
    clear(stackWrap);
    (project.tags || []).forEach((tag) => {
      const chip = el("span", "stack-chip", tag);
      chip.style.borderColor = "var(--border)";
      chip.style.color = "var(--ink)";
      stackWrap.appendChild(chip);
    });

    const linksWrap = document.getElementById("dialog-links");
    clear(linksWrap);
    if (project.liveUrl) {
      const live = el("a", "btn btn-accent", "Open Live Website ↗");
      live.href = project.liveUrl;
      live.target = "_blank";
      live.rel = "noopener noreferrer";
      linksWrap.appendChild(live);
    }

    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  function setupDialog() {
    const dialog = document.getElementById("case-dialog");
    const closeBtn = document.getElementById("dialog-close");
    if (!dialog || !closeBtn) return;

    closeBtn.addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => {
      const rect = dialog.getBoundingClientRect();
      const inside =
        event.clientX >= rect.left &&
        event.clientX <= rect.right &&
        event.clientY >= rect.top &&
        event.clientY <= rect.bottom;
      if (!inside) dialog.close();
    });
  }

  function setupThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch (_) {}
    });
  }

  function setupMobileDrawer() {
    const toggle = document.getElementById("mobile-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    const close = () => {
      drawer.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    };

    toggle.addEventListener("click", () => {
      const willOpen = drawer.hidden;
      drawer.hidden = !willOpen;
      toggle.setAttribute("aria-expanded", String(willOpen));
      toggle.setAttribute("aria-label", willOpen ? "Close menu" : "Open menu");
    });

    const lockIfFits = (e) => {
      if (drawer.scrollHeight <= drawer.clientHeight) e.preventDefault();
    };
    drawer.addEventListener("wheel", lockIfFits, { passive: false });
    drawer.addEventListener("touchmove", lockIfFits, { passive: false });

    const subToggle = drawer.querySelector(".drawer-sub-toggle");
    const sub = drawer.querySelector(".drawer-sub");
    if (subToggle && sub) {
      subToggle.addEventListener("click", () => {
        const open = subToggle.getAttribute("aria-expanded") === "true";
        subToggle.setAttribute("aria-expanded", String(!open));
        subToggle.setAttribute("aria-label", open ? "Show services" : "Hide services");
        sub.hidden = open;
      });
    }
    drawer.querySelectorAll("a").forEach((link) => link.addEventListener("click", close));
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !drawer.hidden) close();
    });
  }

  function createStudioPlateFallback(profile) {
    const plate = el("div", "studio-plate");
    const head = el("div", "studio-plate-head");
    head.appendChild(el("span", "", "STUDIO INDEX · BLR"));
    head.appendChild(el("span", "", profile.yearsExperience || "5+ Years"));
    plate.appendChild(head);

    const mark = el("div", "studio-plate-mark");
    const letters = el("strong", "");
    letters.textContent = profile.initials || "DK";
    letters.appendChild(el("span", "", "."));
    mark.appendChild(letters);
    mark.appendChild(el("span", "mono muted-copy", profile.education || "BSc UX"));
    plate.appendChild(mark);

    const tags = el("div", "studio-plate-tags");
    ["Shopify", "WordPress", "HTML / CSS", "JavaScript", "UI/UX"].forEach((t) =>
      tags.appendChild(el("span", "studio-plate-tag", t))
    );
    plate.appendChild(tags);
    return plate;
  }

  function createAboutQuoteFallback(profile) {
    const inset = el("div", "about-quote-inset");
    inset.appendChild(el("span", "mono muted-copy", "Design Philosophy"));
    const bq = el("blockquote", "", "Clarity in structure, intention in every pixel, reliability in production.");
    inset.appendChild(bq);
    inset.appendChild(el("span", "mono muted-copy", `${profile.name} · ${profile.education}`));
    return inset;
  }

  function renderDisciplines(disciplines, containerId) {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    clear(grid);

    (disciplines || []).forEach((d) => {
      const cell = el("article", "discipline-cell reveal");
      const top = el("div");
      top.appendChild(el("span", "mono muted-copy", d.index));
      top.appendChild(el("h3", "", d.title));
      const p = el("p", "muted-copy", d.summary);
      p.style.margin = "0";
      top.appendChild(p);
      cell.appendChild(top);

      const tools = el("div", "tool-tags");
      (d.tools || []).forEach((t) => tools.appendChild(el("span", "tool-tag", t)));
      cell.appendChild(tools);
      grid.appendChild(cell);
    });
  }

  function renderServiceExplorer(services, containerId) {
    const wrap = document.getElementById(containerId);
    if (!wrap) return;
    clear(wrap);
    const list = services || [];
    if (!list.length) return;
    wrap.classList.add("reveal");

    const tablist = el("div", "svc-tabs");
    tablist.setAttribute("role", "tablist");
    tablist.setAttribute("aria-label", "Services");
    tablist.setAttribute("aria-orientation", "vertical");
    const indicator = el("span", "svc-indicator");
    indicator.setAttribute("aria-hidden", "true");
    tablist.appendChild(indicator);

    const stage = el("div", "svc-stage");
    const tabs = [];
    const panels = [];

    list.forEach((service, idx) => {
      const key = `${containerId}-${service.id || idx}`;

      const tab = el("button", "svc-tab");
      tab.type = "button";
      tab.id = `${key}-tab`;
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-controls", `${key}-panel`);
      tab.appendChild(el("span", "svc-tab-index", service.index));
      tab.appendChild(el("span", "svc-tab-title", service.title));
      tablist.appendChild(tab);
      tabs.push(tab);

      const panel = el("div", "svc-panel");
      panel.id = `${key}-panel`;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", tab.id);
      panel.tabIndex = 0;

      panel.appendChild(el("h3", "svc-panel-title", service.title));
      panel.appendChild(el("p", "svc-panel-summary", service.summary));

      panel.appendChild(el("p", "svc-panel-label mono muted-copy", "What's included"));
      const items = el("ul", "svc-deliverables");
      (service.deliverables || []).forEach((d) => items.appendChild(el("li", "", d)));
      panel.appendChild(items);

      if (service.id) {
        const more = el("a", "btn btn-accent svc-panel-cta", `Read more about ${service.title} →`);
        more.href = `/services/${service.id}/`;
        panel.appendChild(more);
      }

      stage.appendChild(panel);
      panels.push(panel);
    });

    const moveIndicator = () => {
      const active = tabs.find((t) => t.getAttribute("aria-selected") === "true");
      if (!active) return;
      indicator.style.setProperty("--ind-y", `${active.offsetTop}px`);
      indicator.style.setProperty("--ind-h", `${active.offsetHeight}px`);
      indicator.style.setProperty("--ind-x", `${active.offsetLeft}px`);
      indicator.style.setProperty("--ind-w", `${active.offsetWidth}px`);
    };

    const select = (index, focus) => {
      tabs.forEach((tab, i) => {
        const on = i === index;
        tab.setAttribute("aria-selected", String(on));
        tab.tabIndex = on ? 0 : -1;
        panels[i].classList.toggle("is-active", on);
      });
      moveIndicator();
      if (focus) tabs[index].focus();
      // keep the chosen tab visible in the horizontal strip on small screens
      if (tablist.scrollWidth > tablist.clientWidth) {
        const t = tabs[index];
        tablist.scrollTo({ left: t.offsetLeft - 16, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }
    };

<<<<<<< HEAD
=======
<<<<<<< HEAD
      const cta = el("a", "action-link", `Inquire about ${service.title} →`);
      cta.href = `/contact/?service=${encodeURIComponent(service.title)}`;
      panel.appendChild(cta);

      if (service.id) {
        const more = el("a", "action-link", `Read more about ${service.title} →`);
        more.href = `/services/${service.id}/`;
        more.style.marginLeft = "1.25rem";
        panel.appendChild(more);
      }

      btn.addEventListener("click", () => {
        const open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", String(!open));
        panel.hidden = open;
=======
>>>>>>> eff33f254dd14d93c685fa04ea733823abfe97e8
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(i, false));
      tab.addEventListener("keydown", (e) => {
        const last = tabs.length - 1;
        let next = null;
        if (e.key === "ArrowDown" || e.key === "ArrowRight") next = i === last ? 0 : i + 1;
        else if (e.key === "ArrowUp" || e.key === "ArrowLeft") next = i === 0 ? last : i - 1;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = last;
        if (next === null) return;
        e.preventDefault();
        select(next, true);
<<<<<<< HEAD
=======
>>>>>>> dcd4453 (Add logo, Expertise services dropdown, and service explorer section)
>>>>>>> eff33f254dd14d93c685fa04ea733823abfe97e8
      });
    });

    wrap.appendChild(tablist);
    wrap.appendChild(stage);
    select(0, false);

    window.addEventListener("resize", moveIndicator);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moveIndicator);
  }

  function setupNavDropdown() {
    const item = document.querySelector(".nav-item.has-dropdown");
    if (!item) return;
    const caret = item.querySelector(".nav-caret");
    const set = (open) => {
      item.classList.toggle("is-open", open);
      caret.setAttribute("aria-expanded", String(open));
    };
    caret.addEventListener("click", (e) => {
      e.stopPropagation();
      set(!item.classList.contains("is-open"));
    });
    document.addEventListener("click", (e) => {
      if (!item.contains(e.target)) set(false);
    });
    item.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && item.classList.contains("is-open")) {
        set(false);
        caret.focus();
      }
    });
    item.addEventListener("focusout", (e) => {
      if (!item.contains(e.relatedTarget)) set(false);
    });
  }

  function renderTimeline(experience, containerId) {
    const ledger = document.getElementById(containerId);
    if (!ledger) return;
    clear(ledger);

    (experience || []).forEach((item) => {
      const row = el("article", "timeline-row reveal");
      row.appendChild(el("span", "timeline-year", item.period));

      const roleWrap = el("div");
      roleWrap.appendChild(el("div", "timeline-role", item.role));
      roleWrap.appendChild(el("span", "timeline-company", item.company));
      row.appendChild(roleWrap);

      const desc = el("p", "muted-copy", item.details);
      desc.style.margin = "0";
      row.appendChild(desc);
      ledger.appendChild(row);
    });
  }

  function renderQuoteStage(testimonials, containerId) {
    const stage = document.getElementById(containerId);
    if (!stage || !testimonials?.length) return;

    const render = () => {
      clear(stage);
      const item = testimonials[state.activeQuote] || testimonials[0];

      const topMeta = el("div", "mono muted-copy", `${item.index || "01"} / 0${testimonials.length} — ${item.role}`);
      stage.appendChild(topMeta);
      stage.appendChild(el("blockquote", "quote-stage-body", `“${item.quote}”`));

      const bar = el("div", "quote-tabs");
      const pills = el("div", "quote-author-pills");
      testimonials.forEach((t, idx) => {
        const pill = el("button", "quote-pill", t.author);
        pill.type = "button";
        pill.setAttribute("aria-selected", String(idx === state.activeQuote));
        pill.addEventListener("click", () => {
          state.activeQuote = idx;
          render();
        });
        pills.appendChild(pill);
      });
      bar.appendChild(pills);
      bar.appendChild(el("span", "mono muted-copy", item.role));
      stage.appendChild(bar);
    };

    render();
  }

  function setupContactForm(data, formId) {
    const form = document.getElementById(formId || "contact-form");
    const status = document.getElementById("form-status");
    const submitBtn = document.getElementById("contact-submit");
    if (!form || !status || !submitBtn) return;

    const serviceSelect = form.querySelector('select[name="service"]');
    if (serviceSelect) {
      (data.services || []).forEach((s) => {
        const opt = el("option", "", s.title);
        opt.value = s.title;
        serviceSelect.appendChild(opt);
      });
      const preselected = new URLSearchParams(window.location.search).get("service");
      if (preselected) serviceSelect.value = preselected;
    }

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.className = "form-feedback";
      status.textContent = "";

      const payload = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        phone: form.elements.phone ? form.elements.phone.value.trim() : "",
        service: form.elements.service ? form.elements.service.value.trim() : "",
        message: form.elements.message.value.trim()
      };

      if (!payload.name || !payload.email || !payload.message) {
        status.className = "form-feedback is-error";
        status.textContent = "Please enter your name, email address, and message.";
        return;
      }

      submitBtn.disabled = true;
      const originalText = submitBtn.textContent;
      submitBtn.textContent = "Sending...";

      try {
        const res = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const result = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(result.error || "Unable to send message right now.");

        form.reset();
        status.className = "form-feedback is-success";
        status.textContent = result.message || "Message received — thank you!";
      } catch (err) {
        status.className = "form-feedback is-error";
        status.textContent =
          err.message && err.message !== "Failed to fetch"
            ? err.message
            : `Server unavailable. Please email ${data.profile.email} directly.`;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  function hydrateGlobalChrome(data) {
    const { profile } = data;
    const footerCopy = document.getElementById("footer-copy");
    if (footerCopy) {
      footerCopy.textContent = `© ${new Date().getFullYear()} ${profile.name} · ${profile.location}`;
    }

    const backToTop = document.getElementById("back-to-top");
    if (backToTop) {
      backToTop.addEventListener("click", (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      });
    }
  }

  function renderHomePage(data) {
    const { profile, projects } = data;

    const heroVisual = document.getElementById("hero-visual-slot");
    if (heroVisual) {
      clear(heroVisual);
      heroVisual.appendChild(
        createSmartImage(profile.images?.heroPortrait, profile.name, () => createStudioPlateFallback(profile))
      );
    }

    const aboutMedia = document.getElementById("home-about-media");
    if (aboutMedia) {
      clear(aboutMedia);
      aboutMedia.appendChild(
        createSmartImage(profile.images?.aboutPortrait, profile.name, () => createAboutQuoteFallback(profile))
      );
    }

    const workStack = document.getElementById("home-work-stack");
    if (workStack && projects?.length) {
      clear(workStack);
      const featured = projects.slice(0, 4);
      if (featured[0]) workStack.appendChild(createProjectShowcaseCard(featured[0], true));
      if (featured[1] || featured[2]) {
        const pair = el("div", "work-pair");
        if (featured[1]) pair.appendChild(createProjectShowcaseCard(featured[1], false));
        if (featured[2]) pair.appendChild(createProjectShowcaseCard(featured[2], false));
        workStack.appendChild(pair);
      }
      if (featured[3]) workStack.appendChild(createProjectShowcaseCard(featured[3], true));
    }

    renderDisciplines(data.disciplines, "home-disciplines-grid");
    renderServiceExplorer(data.services, "home-services-explorer");
    renderTimeline(data.experience, "home-timeline-ledger");
    renderQuoteStage(data.testimonials, "home-quote-stage");
    setupContactForm(data, "contact-form");
  }

  function renderAboutPage(data) {
    const { profile } = data;
    const frame = document.getElementById("about-portrait-frame");
    if (frame) {
      clear(frame);
      frame.appendChild(
        createSmartImage(profile.images?.aboutPortrait, profile.name, () => createAboutQuoteFallback(profile))
      );
    }

    const prose = document.getElementById("about-prose");
    if (prose) {
      clear(prose);
      (profile.about || []).forEach((p) => prose.appendChild(el("p", "", p)));
    }

    renderTimeline(data.experience, "about-timeline-ledger");
    renderDisciplines(data.disciplines, "about-disciplines-grid");
    renderQuoteStage(data.testimonials, "about-quote-stage");
  }

  function injectJsonLd(id, obj) {
    let node = document.getElementById(id);
    if (!node) {
      node = document.createElement("script");
      node.type = "application/ld+json";
      node.id = id;
      document.head.appendChild(node);
    }
    node.textContent = JSON.stringify({ "@context": "https://schema.org", ...obj });
  }

  function renderServicesPage(data) {
    const origin = window.location.origin;
    injectJsonLd("ld-services", {
      "@type": "ItemList",
      name: "Services by Dheeraj Kumar",
      itemListElement: (data.services || []).map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Service",
          name: s.title,
          description: s.summary,
          serviceType: s.title,
          provider: { "@id": `${origin}/#person` },
          areaServed: ["India", "Australia", "United Arab Emirates"]
        }
      }))
    });
    renderDisciplines(data.disciplines, "services-disciplines-grid");
    renderServiceExplorer(data.services, "services-explorer");
    renderQuoteStage(data.testimonials, "services-quote-stage");
  }

  function renderPortfolioPage(data) {
    const projects = data.projects || [];
    injectJsonLd("ld-projects", {
      "@type": "ItemList",
      name: "Selected projects by Dheeraj Kumar",
      numberOfItems: projects.length,
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.title,
          description: p.summary,
          url: p.liveUrl || undefined,
          genre: p.category,
          keywords: (p.tags || []).join(", "),
          creator: { "@id": `${window.location.origin}/#person` }
        }
      }))
    });
    const params = new URLSearchParams(window.location.search);
    const initialCategory = params.get("category");
    if (initialCategory) state.activeCategory = initialCategory;

    const filterWrap = document.getElementById("portfolio-filters");
    const searchInput = document.getElementById("portfolio-search");
    const viewToggle = document.getElementById("portfolio-view-toggle");
    const grid = document.getElementById("portfolio-archive-grid");
    const countEl = document.getElementById("portfolio-count");

    const catCounts = new Map([["All", projects.length]]);
    projects.forEach((p) => {
      const label = p.shortCategory || p.category;
      catCounts.set(label, (catCounts.get(label) || 0) + 1);
    });

    function updateArchive() {
      if (!grid) return;
      clear(grid);
      const q = state.searchQuery.trim().toLowerCase();
      const filtered = projects.filter((p) => {
        const label = p.shortCategory || p.category;
        const catOk = state.activeCategory === "All" || label === state.activeCategory || p.category === state.activeCategory;
        const text = `${p.title} ${p.category} ${p.shortCategory || ""} ${p.region} ${p.summary} ${(p.tags || []).join(" ")}`.toLowerCase();
        return catOk && (!q || text.includes(q));
      });

      if (countEl) countEl.textContent = `Showing ${filtered.length} of ${projects.length} projects`;

      if (!filtered.length) {
        grid.appendChild(el("p", "muted-copy", "No projects match your current filter or search."));
        return;
      }

      if (state.archiveView === "index") {
        const table = el("div", "archive-index-table");
        filtered.forEach((p) => {
          const row = el("div", "archive-index-row");
          row.appendChild(el("span", "mono muted-copy", p.index));
          row.appendChild(el("strong", "", p.title));
          row.appendChild(el("span", "muted-copy", p.category));
          row.appendChild(el("span", "mono muted-copy", p.region));

          const actions = el("div", "");
          actions.style.display = "flex";
          actions.style.gap = "1rem";
          const detailBtn = el("button", "action-link", "Overview");
          detailBtn.type = "button";
          detailBtn.addEventListener("click", () => openCaseDialog(p));
          actions.appendChild(detailBtn);
          if (p.liveUrl) {
            const live = el("a", "action-link", "Live ↗");
            live.href = p.liveUrl;
            live.target = "_blank";
            live.rel = "noopener noreferrer";
            actions.appendChild(live);
          }
          row.appendChild(actions);
          table.appendChild(row);
        });
        grid.appendChild(table);
        return;
      }

      const wide = filtered[0];
      if (wide) grid.appendChild(createProjectShowcaseCard(wide, true));
      if (filtered.length > 1) {
        const pair = el("div", "work-pair");
        filtered.slice(1).forEach((p) => pair.appendChild(createProjectShowcaseCard(p, false)));
        grid.appendChild(pair);
      }
      observeReveals();
    }

    function renderFilters() {
      if (!filterWrap) return;
      clear(filterWrap);
      Array.from(catCounts.entries()).forEach(([cat, count]) => {
        const btn = el("button", "filter-pill", `${cat} (${count})`);
        btn.type = "button";
        btn.setAttribute("role", "tab");
        btn.setAttribute("aria-selected", String(cat === state.activeCategory));
        btn.addEventListener("click", () => {
          state.activeCategory = cat;
          renderFilters();
          updateArchive();
        });
        filterWrap.appendChild(btn);
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        updateArchive();
      });
    }

    if (viewToggle) {
      viewToggle.addEventListener("click", () => {
        state.archiveView = state.archiveView === "grid" ? "index" : "grid";
        viewToggle.textContent = state.archiveView === "grid" ? "Index View" : "Visual View";
        updateArchive();
      });
    }

    renderFilters();
    updateArchive();

    const deepId = params.get("project");
    if (deepId) {
      const target = projects.find((p) => p.id === deepId);
      if (target) openCaseDialog(target);
    }
  }

  function renderContactPage(data) {
    const mapWrap = document.getElementById("contact-map");
    if (mapWrap && data.profile.mapEmbedUrl) {
      const fb = el("div", "map-fallback");
      fb.appendChild(el("span", "mono muted-copy", `Location · ${data.profile.coordinates || "Bengaluru"}`));
      const info = el("div");
      const city = el("strong", "", "Bengaluru, India");
      city.style.display = "block";
      city.style.fontSize = "1.08rem";
      city.style.marginBottom = "0.7rem";
      info.appendChild(city);

      const actions = el("div");
      actions.style.display = "flex";
      actions.style.flexWrap = "wrap";
      actions.style.gap = "1rem";

      const mapLink = el("a", "action-link", "Open in Google Maps ↗");
      mapLink.href = data.profile.mapUrl || "https://maps.app.goo.gl/f84uevp2HYFhYZpP6";
      mapLink.target = "_blank";
      mapLink.rel = "noopener noreferrer";
      actions.appendChild(mapLink);

      const loadMapBtn = el("button", "action-link", "Load interactive map");
      loadMapBtn.type = "button";
      loadMapBtn.addEventListener("click", () => {
        const iframe = document.createElement("iframe");
        iframe.src = data.profile.mapEmbedUrl;
        iframe.title = "Bengaluru location map";
        iframe.loading = "lazy";
        clear(mapWrap);
        mapWrap.appendChild(iframe);
      });
      actions.appendChild(loadMapBtn);

      info.appendChild(actions);
      fb.appendChild(info);
      mapWrap.appendChild(fb);
    }
    setupContactForm(data, "contact-form");
  }

  async function loadPortfolioData() {
    try {
      const apiRes = await fetch("/api/portfolio");
      if (apiRes.ok) return await apiRes.json();
    } catch (_) {}
    const res = await fetch("/data/portfolio.json");
    if (!res.ok) throw new Error("Unable to load portfolio data.");
    return await res.json();
  }

  async function init() {
    setupThemeToggle();
    setupMobileDrawer();
    setupNavDropdown();
    setupDialog();
    setupScrollIndicator();

    try {
      const data = await loadPortfolioData();
      state.data = data;
      hydrateGlobalChrome(data);

      const page = document.body.getAttribute("data-page") || "home";
      if (page === "home") renderHomePage(data);
      else if (page === "about") renderAboutPage(data);
      else if (page === "services") renderServicesPage(data);
      else if (page === "portfolio") renderPortfolioPage(data);
      else if (page === "contact") renderContactPage(data);

      observeReveals();
    } catch (err) {
      console.error(err);
      observeReveals();
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
