(function () {
  const data = window.TRAINING_DATA;
  const appEl = document.getElementById("app");
  const titleEl = document.getElementById("top-title");
  const backBtn = document.getElementById("back-btn");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");

  const state = {
    view: "home", // home | line | procedure | steps | list | gallery | done
    lineId: null,
    procId: null,
    stepIndex: 0,
  };

  function getLine(id) {
    return data.lines.find((l) => l.id === id);
  }

  function getProc(lineId, procId) {
    const line = getLine(lineId);
    return line && line.procedures.find((p) => p.id === procId);
  }

  function setTitle(text) {
    titleEl.textContent = text;
  }

  function showBack(show) {
    backBtn.classList.toggle("hidden", !show);
  }

  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.removeAttribute("src");
  }

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target.classList.contains("close-lb")) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  function bindPhotoClicks(root) {
    root.querySelectorAll("[data-photo]").forEach((el) => {
      el.addEventListener("click", () => openLightbox(el.getAttribute("data-photo")));
    });
  }

  function renderPhotos(paths) {
    if (!paths || !paths.length) {
      return `<div class="no-photo">No photo for this step — follow the written instruction.</div>`;
    }
    return (
      `<div class="photo-stack">` +
      paths
        .map(
          (src, i) => `
        <figure>
          <img src="${src}" alt="Step photo ${i + 1}" loading="lazy" data-photo="${src}" />
          <figcaption class="photo-caption">Tap to enlarge · ${i + 1}/${paths.length}</figcaption>
        </figure>`
        )
        .join("") +
      `</div>`
    );
  }

  function renderHome() {
    setTitle(data.title);
    showBack(false);
    const cards = data.lines
      .map((line) => {
        const ready = line.status === "ready";
        const badge =
          line.status === "ready"
            ? `<span class="badge">${line.procedures.length} jobs</span>`
            : line.status === "soon"
              ? `<span class="badge soon">Soon</span>`
              : `<span class="badge engineer">Engineer</span>`;
        return `
          <button class="card ${ready ? "" : "disabled"}" data-line="${line.id}" ${ready ? "" : "disabled"}>
            <div class="card-top">
              <h3 class="card-title">${line.name}</h3>
              ${badge}
            </div>
            <p class="card-blurb">${line.blurb}</p>
          </button>`;
      })
      .join("");

    appEl.innerHTML = `
      <section class="view active">
        <div class="hero">
          <h2>${data.title}</h2>
          <p>${data.subtitle}</p>
        </div>
        <div class="banner">
          <strong>Read this first</strong>
          ${data.disclaimer}
        </div>
        <p class="section-label">Choose a line</p>
        <div class="card-list" id="line-list">${cards}</div>
        <p class="footer-note">Training aid for common jobs only · Not a substitute for site induction</p>
      </section>`;

    appEl.querySelectorAll("[data-line]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lineId = btn.getAttribute("data-line");
        state.view = "line";
        render();
      });
    });
  }

  function renderLine() {
    const line = getLine(state.lineId);
    if (!line) return renderHome();
    setTitle(line.name);
    showBack(true);

    const cards = line.procedures
      .map(
        (p) => `
      <button class="card" data-proc="${p.id}">
        <div class="card-top">
          <h3 class="card-title">${p.title}</h3>
        </div>
        <p class="card-blurb">${p.when}</p>
        <div class="meta-row">
          <span class="chip">${p.difficulty}</span>
          <span class="chip">~ ${p.time}</span>
          <span class="chip">${p.steps.length} steps</span>
        </div>
      </button>`
      )
      .join("");

    appEl.innerHTML = `
      <section class="view active">
        <div class="hero">
          <h2>${line.name}</h2>
          <p>${line.blurb}</p>
        </div>
        <p class="section-label">Common jobs & faults</p>
        <div class="card-list">${cards}</div>
      </section>`;

    appEl.querySelectorAll("[data-proc]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.procId = btn.getAttribute("data-proc");
        state.view = "procedure";
        state.stepIndex = 0;
        render();
      });
    });
  }

  function renderProcedure() {
    const proc = getProc(state.lineId, state.procId);
    const line = getLine(state.lineId);
    if (!proc) return renderLine();
    setTitle(line.name);
    showBack(true);

    const safety = (proc.safety || [])
      .map((s) => `<li>${s}</li>`)
      .join("");
    const help = (proc.callHelpIf || [])
      .map((s) => `<li>${s}</li>`)
      .join("");
    const screens = (proc.screens || [])
      .map((s) => `<li>${s}</li>`)
      .join("");
    const controls = (proc.controls || [])
      .map((s) => `<li>${s}</li>`)
      .join("");

    appEl.innerHTML = `
      <section class="view active">
        <div class="proc-header">
          <h2>${proc.title}</h2>
          <p class="proc-when"><strong>When:</strong> ${proc.when}</p>
          <div class="meta-row" style="margin-bottom:0.9rem">
            <span class="chip">${proc.difficulty}</span>
            <span class="chip">~ ${proc.time}</span>
            <span class="chip">${proc.steps.length} steps</span>
          </div>
        </div>
        ${
          safety
            ? `<div class="panel safety"><h3>Safety</h3><ul>${safety}</ul></div>`
            : ""
        }
        ${
          help
            ? `<div class="panel help"><h3>Stop & get help if…</h3><ul>${help}</ul></div>`
            : ""
        }
        ${
          screens
            ? `<div class="panel"><h3>Screens you may see</h3><ul>${screens}</ul></div>`
            : ""
        }
        ${
          controls
            ? `<div class="panel"><h3>Controls</h3><ul>${controls}</ul></div>`
            : ""
        }
        ${
          proc.notes
            ? `<div class="panel"><h3>Notes</h3><p style="margin:0;font-size:0.95rem">${proc.notes}</p></div>`
            : ""
        }
        <button class="primary-btn" id="start-steps">Start step-by-step</button>
        <button class="secondary-btn" id="view-list">View all steps (list)</button>
        <button class="secondary-btn" id="view-gallery">Photo gallery</button>
      </section>`;

    document.getElementById("start-steps").onclick = () => {
      state.view = "steps";
      state.stepIndex = 0;
      render();
    };
    document.getElementById("view-list").onclick = () => {
      state.view = "list";
      render();
    };
    document.getElementById("view-gallery").onclick = () => {
      state.view = "gallery";
      render();
    };
  }

  function renderSteps() {
    const proc = getProc(state.lineId, state.procId);
    if (!proc) return renderLine();
    const total = proc.steps.length;
    const i = Math.min(state.stepIndex, total - 1);
    const step = proc.steps[i];
    const pct = Math.round(((i + 1) / total) * 100);
    setTitle(`Step ${i + 1} of ${total}`);
    showBack(true);

    const isLast = i >= total - 1;

    appEl.innerHTML = `
      <section class="view active">
        <div class="step-progress">
          <span>${proc.title}</span>
          <span>${i + 1} / ${total}</span>
        </div>
        <div class="progress-bar"><span style="width:${pct}%"></span></div>
        <div class="step-card">
          <div class="step-num">${i + 1}</div>
          <p class="step-text">${step.text}</p>
          ${renderPhotos(step.photos)}
        </div>
        <div class="nav-row">
          <button type="button" id="prev-step" ${i === 0 ? "disabled" : ""}>← Back</button>
          ${
            isLast
              ? `<button type="button" class="next-btn" id="next-step">Finish</button>`
              : `<button type="button" class="next-btn" id="next-step">Next →</button>`
          }
        </div>
      </section>`;

    bindPhotoClicks(appEl);

    document.getElementById("prev-step").onclick = () => {
      if (state.stepIndex > 0) {
        state.stepIndex--;
        render();
        window.scrollTo(0, 0);
      }
    };
    document.getElementById("next-step").onclick = () => {
      if (state.stepIndex < total - 1) {
        state.stepIndex++;
        render();
        window.scrollTo(0, 0);
      } else {
        state.view = "done";
        render();
        window.scrollTo(0, 0);
      }
    };
  }

  function renderList() {
    const proc = getProc(state.lineId, state.procId);
    if (!proc) return renderLine();
    setTitle("All steps");
    showBack(true);

    const items = proc.steps
      .map(
        (s, idx) => `
      <li>
        <span class="n">${idx + 1}</span>
        <p>${s.text}</p>
      </li>`
      )
      .join("");

    appEl.innerHTML = `
      <section class="view active">
        <div class="hero">
          <h2>${proc.title}</h2>
          <p>Full checklist — scroll through all steps</p>
        </div>
        <ol class="step-list">${items}</ol>
        <button class="primary-btn" id="start-from-list" style="margin-top:1rem">Start step-by-step</button>
      </section>`;

    document.getElementById("start-from-list").onclick = () => {
      state.view = "steps";
      state.stepIndex = 0;
      render();
    };
  }

  function renderGallery() {
    const proc = getProc(state.lineId, state.procId);
    if (!proc) return renderLine();
    setTitle("Photos");
    showBack(true);

    const gallery = proc.gallery || [];
    const grid = gallery
      .map(
        (src, i) => `
      <button type="button" data-photo="${src}" aria-label="Open photo ${i + 1}">
        <img src="${src}" alt="Reference photo ${i + 1}" loading="lazy" />
      </button>`
      )
      .join("");

    appEl.innerHTML = `
      <section class="view active">
        <div class="hero">
          <h2>${proc.title}</h2>
          <p>${gallery.length} reference photos — tap to enlarge</p>
        </div>
        <div class="gallery-grid">${grid || "<p class='card-blurb'>No photos yet.</p>"}</div>
      </section>`;

    bindPhotoClicks(appEl);
  }

  function renderDone() {
    const proc = getProc(state.lineId, state.procId);
    setTitle("Done");
    showBack(true);

    appEl.innerHTML = `
      <section class="view active">
        <div class="done-box">
          <div class="check">✓</div>
          <h2>You've reviewed this job</h2>
          <p>${proc ? proc.title : ""}<br/>If anything was unclear on the floor, ask a lead operator before you do it live.</p>
          <button class="primary-btn" id="again">Review steps again</button>
          <button class="secondary-btn" id="back-proc">Back to job overview</button>
          <button class="secondary-btn" id="back-home">All lines</button>
        </div>
      </section>`;

    document.getElementById("again").onclick = () => {
      state.view = "steps";
      state.stepIndex = 0;
      render();
    };
    document.getElementById("back-proc").onclick = () => {
      state.view = "procedure";
      render();
    };
    document.getElementById("back-home").onclick = () => {
      state.view = "home";
      state.lineId = null;
      state.procId = null;
      render();
    };
  }

  function goBack() {
    closeLightbox();
    if (state.view === "steps" || state.view === "list" || state.view === "gallery" || state.view === "done") {
      state.view = "procedure";
    } else if (state.view === "procedure") {
      state.view = "line";
      state.procId = null;
    } else if (state.view === "line") {
      state.view = "home";
      state.lineId = null;
    }
    render();
    window.scrollTo(0, 0);
  }

  backBtn.addEventListener("click", goBack);

  function render() {
    closeLightbox();
    switch (state.view) {
      case "line":
        return renderLine();
      case "procedure":
        return renderProcedure();
      case "steps":
        return renderSteps();
      case "list":
        return renderList();
      case "gallery":
        return renderGallery();
      case "done":
        return renderDone();
      default:
        return renderHome();
    }
  }

  render();
})();
