window.LessonRenderer = (function () {
  function esc(str) {
    if (!str) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatPy(py) {
    if (!py) return "";
    if (window.AppSpeech && window.AppSpeech.isBoiEnabled()) {
      const boi = window.AppSpeech.toBoi(py);
      if (boi) {
        return `${esc(py)} <span style="color:#1f6f54; font-weight:500;">· ${esc(boi)}</span>`;
      }
    }
    return esc(py);
  }

  // Split large blocks into bite-sized slides so nothing overflows or clips
  function buildSlides(session) {
    const slides = [];
    const isMobile = window.innerWidth < 640;
    const vocabPerSlide = isMobile ? 4 : 8;
    const sentPerSlide = isMobile ? 3 : 4;
    const radPerSlide = 1; // 1 chữ gốc mỗi trang để hiển thị to, rõ ràng

    session.blocks.forEach((b) => {
      if (b.type === "vocab" && b.items.length > vocabPerSlide) {
        const pages = Math.ceil(b.items.length / vocabPerSlide);
        for (let p = 0; p < pages; p++) {
          slides.push({
            ...b,
            title: `${b.title} (${p + 1}/${pages})`,
            items: b.items.slice(p * vocabPerSlide, (p + 1) * vocabPerSlide)
          });
        }
      } else if (b.type === "sentences" && b.items.length > sentPerSlide) {
        const pages = Math.ceil(b.items.length / sentPerSlide);
        for (let p = 0; p < pages; p++) {
          slides.push({
            ...b,
            title: `${b.title} (${p + 1}/${pages})`,
            items: b.items.slice(p * sentPerSlide, (p + 1) * sentPerSlide)
          });
        }
      } else if (b.type === "dialogue" && b.lines.length > 3) {
        const pages = Math.ceil(b.lines.length / 3);
        for (let p = 0; p < pages; p++) {
          slides.push({
            ...b,
            title: `${b.title} (${p + 1}/${pages})`,
            lines: b.lines.slice(p * 3, (p + 1) * 3)
          });
        }
      } else if (b.type === "radicals" && b.items.length > radPerSlide) {
        const pages = Math.ceil(b.items.length / radPerSlide);
        for (let p = 0; p < pages; p++) {
          slides.push({
            ...b,
            title: `${b.title} (${p + 1}/${pages})`,
            items: b.items.slice(p * radPerSlide, (p + 1) * radPerSlide)
          });
        }
      } else {
        slides.push(b);
      }
    });
    return slides;
  }

  function getToneSvg(num) {
    // 5-level pitch chart SVG (1 = low, 5 = high)
    const paths = {
      1: "M 10 10 L 80 10", // 55 flat high
      2: "M 10 26 Q 45 20 80 10", // 35 rising
      3: "M 10 30 Q 38 42 52 38 T 80 16", // 214 dipping
      4: "M 10 10 Q 45 24 80 40" // 51 falling
    };
    const colors = { 1: "#2d5a3c", 2: "#2563eb", 3: "#d97724", 4: "#c0392b" };
    return `
      <svg class="tone-svg" viewBox="0 0 90 46" aria-hidden="true">
        <line x1="8" y1="10" x2="82" y2="10" stroke="#dfe5df" stroke-width="1" stroke-dasharray="3,3"/>
        <line x1="8" y1="25" x2="82" y2="25" stroke="#dfe5df" stroke-width="1" stroke-dasharray="3,3"/>
        <line x1="8" y1="40" x2="82" y2="40" stroke="#dfe5df" stroke-width="1" stroke-dasharray="3,3"/>
        <path d="${paths[num]}" fill="none" stroke="${colors[num]}" stroke-width="4" stroke-linecap="round"/>
      </svg>`;
  }

  function renderSlideContent(block) {
    if (block.type === "phonetics_grouped") {
      return `<div class="ph-groups-grid">
        ${block.groups
          .map(
            (g) => `
          <div class="ph-group-card">
            <div class="ph-group-title">${esc(g.name)}</div>
            <div class="ph-sounds-row">
              ${g.sounds
                .map(
                  (s) => `
                <button type="button" class="sound-btn" data-speak="${esc(s.zh)}">
                  <span class="sb-main">${esc(s.sound)}</span>
                  <span class="sb-ex">${esc(s.ex)} · <span class="hanzi-font">${esc(s.zh)}</span></span>
                </button>`
                )
                .join("")}
            </div>
          </div>`
          )
          .join("")}
      </div>`;
    }

    if (block.type === "tones") {
      return `
        <div class="tones-grid">
          ${block.tones
            .map(
              (t) => `
            <div class="tone-card" data-speak="${esc(t.zh)}">
              ${getToneSvg(t.num)}
              <div class="t-name">${esc(t.name)}</div>
              <div class="t-ex">${esc(t.ex)} <span class="hanzi-font">(${esc(t.zh)})</span></div>
              <div class="t-desc">${esc(t.desc)}</div>
            </div>`
            )
            .join("")}
        </div>
        <div class="drill-grid">
          ${block.drills
            .map(
              (d) => `
            <button type="button" class="sound-btn" data-speak="${esc(d.zh)}">
              <span class="sb-main" style="font-size:1.25rem;">${esc(d.py)}</span>
              <span class="sb-ex hanzi-font">${esc(d.zh)} 🔊</span>
            </button>`
            )
            .join("")}
        </div>`;
    }

    if (block.type === "phonetics") {
      return `<div class="grid-phonetic">
        ${block.items
          .map(
            (it) => `
          <div class="ph-chip" data-speak="${esc(it.speakText)}">
            <strong>${esc(it.label)}</strong>
            <span>${esc(it.sub)} 🔊</span>
          </div>`
          )
          .join("")}
      </div>`;
    }

    if (block.type === "rules") {
      return `<div class="rules-grid">
        ${block.items
          .map(
            (r) => `
          <div class="rule-card">
            <h4>${esc(r.title)}</h4>
            <p>${esc(r.summary)}</p>
            <div class="rule-examples">
              ${r.examples
                .map(
                  (ex) => `
                <button type="button" class="rule-ex-btn" data-speak="${esc(ex.zh)}">
                  <span><strong class="hanzi-font" style="font-size:1.2rem;">${esc(ex.zh)}</strong> <span style="color:var(--accent);">(${esc(ex.py)})</span> — ${esc(ex.vi)}</span>
                  <span>🔊</span>
                </button>`
                )
                .join("")}
            </div>
          </div>`
          )
          .join("")}
      </div>`;
    }

    if (block.type === "vocab") {
      return `<div class="grid-vocab">
        ${block.items
          .map(
            (v) => `
          <div class="v-item" data-speak="${esc(v.zh)}">
            <div style="min-width:0;">
              <div class="v-zh hanzi-font">${esc(v.zh)}</div>
              <div class="v-py">${formatPy(v.py)}</div>
              <div class="v-vi">${esc(v.vi)}</div>
            </div>
            <button type="button" class="speak-mini" data-speak="${esc(v.zh)}">🔊</button>
          </div>`
          )
          .join("")}
      </div>`;
    }

    if (block.type === "radicals") {
      return `<div style="width:100%;">
        ${block.items
          .map(
            (rad) => `
          <div style="border:1px solid var(--border); background:var(--surface-alt); border-radius:14px; padding:16px 18px;">
            <div style="display:flex; align-items:center; gap:12px; padding-bottom:10px; border-bottom:1px solid var(--border); margin-bottom:12px;">
              <span class="hanzi-font" style="width:46px; height:46px; border-radius:12px; background:var(--primary); color:#fff; display:inline-flex; align-items:center; justify-content:center; font-size:1.6rem; font-weight:700;">${esc(rad.root)}</span>
              <div><strong style="font-size:1.15rem;">${esc(rad.py)}</strong> <span style="font-size:0.95rem; color:var(--text-muted);">• ${esc(rad.meaning)}</span></div>
            </div>
            <div class="grid-vocab">
              ${rad.words
                .map(
                  (w) => `
                <div class="v-item" data-speak="${esc(w.zh)}">
                  <div style="min-width:0;">
                    <div class="v-zh hanzi-font">${esc(w.zh)}</div>
                    <div class="v-py">${formatPy(w.py)}</div>
                    <div class="v-vi">${esc(w.vi)}</div>
                  </div>
                  <button type="button" class="speak-mini" data-speak="${esc(w.zh)}">🔊</button>
                </div>`
                )
                .join("")}
            </div>
          </div>`
          )
          .join("")}
      </div>`;
    }

    if (block.type === "sentences") {
      return `<div class="grid-sentences">
        ${block.items
          .map(
            (s) => `
          <div class="row-compact" style="padding:18px 20px;" data-speak="${esc(s.zh)}">
            <div>
              <div class="hanzi-font" style="font-weight:700; font-size:clamp(1.3rem, 2.2vw, 1.75rem); line-height:1.35;">${esc(s.zh)}</div>
              <div style="font-size:clamp(0.95rem, 1.4vw, 1.12rem); color:var(--accent); font-weight:600; margin-top:6px;">${formatPy(s.py)}</div>
              <div style="font-size:clamp(0.95rem, 1.4vw, 1.12rem); color:var(--text-muted); margin-top:4px;">${esc(s.vi)}</div>
            </div>
            <button type="button" class="speak-mini" data-speak="${esc(s.zh)}">🔊</button>
          </div>`
          )
          .join("")}
      </div>`;
    }

    if (block.type === "dialogue") {
      return `<div class="dialogue-stack">
        ${block.lines
          .map(
            (l) => `
          <div class="dialogue-row role-${l.role}" data-speak="${esc(l.zh)}">
            <div>
              <span class="role-badge">${esc(l.label)}</span>
              <div class="hanzi-font" style="font-weight:700; font-size:clamp(1.25rem, 2.2vw, 1.6rem); line-height:1.3;">${esc(l.zh)}</div>
              <div style="font-size:clamp(0.92rem, 1.4vw, 1.08rem); color:var(--accent); font-weight:600; margin-top:3px;">${formatPy(l.py)}</div>
              <div style="font-size:clamp(0.92rem, 1.4vw, 1.08rem); color:var(--text-muted); margin-top:2px;">${esc(l.vi)}</div>
            </div>
            <button type="button" class="speak-mini" data-speak="${esc(l.zh)}">🔊</button>
          </div>`
          )
          .join("")}
      </div>`;
    }

    if (block.type === "steps") {
      return `<div class="steps-grid-2x2">
        ${block.items
          .map(
            (st) => `
          <div style="border:1.5px solid var(--border); background:var(--surface-alt); border-radius:16px; padding:22px 24px; display:flex; flex-direction:column; justify-content:center; gap:8px;">
            <div style="font-size:0.95rem; font-weight:700; color:var(--primary);">${esc(st.num)}</div>
            <strong style="display:block; font-size:clamp(1.2rem, 2.2vw, 1.55rem); color:var(--text);">${esc(st.title)}</strong>
            <span style="font-size:clamp(0.95rem, 1.5vw, 1.15rem); color:var(--text-muted); line-height:1.45;">${esc(st.desc)}</span>
          </div>`
          )
          .join("")}
      </div>`;
    }

    return "";
  }

  function renderLessonStage(session, container, onFinishLesson) {
    const slides = buildSlides(session);
    let idx = 0;

    function draw() {
      const b = slides[idx];
      const isLast = idx === slides.length - 1;

      container.innerHTML = `
        <div class="lesson-stage">
          <div class="slide-card">
            <div class="slide-head">
              <h3>${esc(b.title)}</h3>
              <span class="pill-btn" style="cursor:default;">${idx + 1} / ${slides.length}</span>
            </div>
            <div class="slide-body">
              ${renderSlideContent(b)}
            </div>
          </div>

          <div class="bottom-bar">
            <button type="button" class="btn" id="lsPrev" ${idx === 0 ? "disabled style='opacity:0.45;'" : ""}>Trước</button>
            <button type="button" class="btn btn-primary" id="lsNext">${isLast ? "Ôn Thẻ" : "Tiếp"}</button>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-speak]").forEach((el) => {
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          const pulseEl = el.matches(".speak-mini, .sound-btn, .tone-card") ? el : null;
          window.AppSpeech.speak(el.getAttribute("data-speak"), pulseEl);
        });
      });

      container.querySelector("#lsPrev").addEventListener("click", () => {
        if (idx > 0) {
          idx--;
          draw();
        }
      });

      container.querySelector("#lsNext").addEventListener("click", () => {
        if (!isLast) {
          idx++;
          draw();
        } else if (onFinishLesson) {
          onFinishLesson();
        }
      });
    }

    if (window.setPageKeyHandler) {
      window.setPageKeyHandler((e) => {
        if (e.key === "ArrowLeft" && idx > 0) {
          idx--;
          draw();
        } else if (e.key === "ArrowRight" || e.key === "Enter") {
          e.preventDefault();
          if (idx < slides.length - 1) {
            idx++;
            draw();
          } else if (onFinishLesson) {
            onFinishLesson();
          }
        }
      });
    }

    draw();
  }

  function extractVocabFromSession(session) {
    const list = [];
    const seen = new Set();
    session.blocks.forEach((b) => {
      if (b.type === "vocab") {
        b.items.forEach((v) => {
          if (!seen.has(v.zh)) {
            seen.add(v.zh);
            list.push({ ...v });
          }
        });
      } else if (b.type === "radicals") {
        b.items.forEach((rad) => {
          rad.words.forEach((w) => {
            if (!seen.has(w.zh)) {
              seen.add(w.zh);
              list.push({ zh: w.zh, py: w.py, vi: w.vi });
            }
          });
        });
      }
    });
    return list;
  }

  function extractSentencesFromSession(session) {
    const list = [];
    const seen = new Set();
    session.blocks.forEach((b) => {
      if (b.type === "sentences") {
        b.items.forEach((s) => {
          if (!seen.has(s.zh)) {
            seen.add(s.zh);
            list.push({ zh: s.zh, py: s.py, vi: s.vi });
          }
        });
      } else if (b.type === "dialogue") {
        b.lines.forEach((l) => {
          if (!seen.has(l.zh)) {
            seen.add(l.zh);
            list.push({ zh: l.zh, py: l.py, vi: l.vi });
          }
        });
      } else if (b.type === "vocab") {
        b.items.forEach((v) => {
          if (v.exZh && !seen.has(v.exZh)) {
            seen.add(v.exZh);
            list.push({ zh: v.exZh, py: v.exPy || "", vi: v.exVi || "" });
          }
        });
      }
    });
    return list;
  }

  function extractPhoneticsFromSession(session) {
    const list = [];
    const seen = new Set();
    session.blocks.forEach((b) => {
      if (b.type === "phonetics_grouped") {
        b.groups.forEach((g) => {
          g.sounds.forEach((s) => {
            if (!seen.has(s.zh)) {
              seen.add(s.zh);
              list.push({ zh: s.zh, py: s.ex, vi: `${g.name}: âm "${s.sound}"` });
            }
          });
        });
      } else if (b.type === "tones") {
        b.drills.forEach((d) => {
          if (!seen.has(d.zh)) {
            seen.add(d.zh);
            list.push({ zh: d.zh, py: d.py, vi: "Luyện thanh điệu" });
          }
        });
      }
    });
    return list;
  }

  return { renderLessonStage, extractVocabFromSession, extractSentencesFromSession, extractPhoneticsFromSession };
})();
