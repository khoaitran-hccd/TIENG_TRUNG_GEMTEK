(function () {
  const homeView = document.getElementById("homeView");
  const topicView = document.getElementById("topicView");
  const subnav = document.getElementById("subnav");
  const sessionPills = document.getElementById("sessionPills");
  const speedBtn = document.getElementById("speedBtn");
  const topbarTitle = document.getElementById("topbarTitle");

  const HANZI_NUMS = ["一", "二", "三", "四", "五", "六", "七"];

  let completedSessions = new Set(
    JSON.parse(localStorage.getItem("cn_studio_completed_sessions") || "[]")
  );
  let activeTopic = null;
  let activeSessionIdx = 0;
  let activeMode = "lesson";
  let carouselIdx = 0;

  let currentKeyHandler = null;
  window.setPageKeyHandler = function (fn) {
    currentKeyHandler = fn;
  };
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (currentKeyHandler) currentKeyHandler(e);
  });

  function saveCompleted() {
    localStorage.setItem("cn_studio_completed_sessions", JSON.stringify([...completedSessions]));
  }

  function loadTopicScript(topicMeta) {
    return new Promise((resolve, reject) => {
      if (window.COURSE_TOPICS && window.COURSE_TOPICS[topicMeta.id]) {
        resolve(window.COURSE_TOPICS[topicMeta.id]);
        return;
      }
      const script = document.createElement("script");
      script.src = topicMeta.file;
      script.onload = () => {
        if (window.COURSE_TOPICS && window.COURSE_TOPICS[topicMeta.id]) {
          resolve(window.COURSE_TOPICS[topicMeta.id]);
        } else {
          reject(new Error("Topic data not found"));
        }
      };
      script.onerror = () => reject(new Error("Failed to load " + topicMeta.file));
      document.body.appendChild(script);
    });
  }

  async function enterTopic(topicMeta) {
    if (topicMeta.status !== "ready") {
      window.AppSpeech.showToast("Chủ đề này đang được biên soạn.");
      return;
    }
    try {
      const topicData = await loadTopicScript(topicMeta);
      openTopic(topicData);
    } catch (err) {
      window.AppSpeech.showToast("Không thể tải dữ liệu chủ đề.");
    }
  }

  function renderHome() {
    if (window.PracticeEngine && window.PracticeEngine.cleanup) {
      window.PracticeEngine.cleanup();
    }
    activeTopic = null;
    homeView.classList.remove("hidden");
    topicView.classList.add("hidden");
    subnav.classList.add("hidden");
    topbarTitle.textContent = "Học Tiếng Trung";

    const list = window.COURSE_REGISTRY;

    homeView.innerHTML = `
      <div class="carousel-stage" id="carouselStage">
        <button type="button" class="carousel-arrow prev" id="carPrev" title="Chủ đề trước">‹</button>
        <button type="button" class="carousel-arrow next" id="carNext" title="Chủ đề sau">›</button>
        ${list
          .map((t, i) => {
            const isReady = t.status === "ready";
            const hanziNum = HANZI_NUMS[i] || t.number;
            return `
              <div class="carousel-card ${isReady ? "" : "is-locked"}" data-idx="${i}">
                <span class="cc-badge">Chủ đề ${t.number} / ${list.length}</span>
                <div class="cc-hanzi-decor hanzi-font">${hanziNum}</div>
                <div>
                  <h3 class="cc-title">${t.title}</h3>
                  <p class="cc-sub" style="margin-top:8px;">${t.subtitle}</p>
                </div>
                <button type="button" class="cc-cta">${isReady ? "Bắt đầu học" : "Sắp ra mắt"}</button>
              </div>`;
          })
          .join("")}
      </div>

      <div class="carousel-dots" id="carouselDots">
        ${list
          .map(
            (t, i) =>
              `<button type="button" class="carousel-dot ${i === carouselIdx ? "active" : ""}" data-idx="${i}">${t.number}</button>`
          )
          .join("")}
      </div>
    `;

    const cards = Array.from(homeView.querySelectorAll(".carousel-card"));
    const dots = Array.from(homeView.querySelectorAll(".carousel-dot"));
    const stage = homeView.querySelector("#carouselStage");

    let currentPos = carouselIdx;
    let isDragging = false;
    let dragMoved = false;
    let startX = 0;
    let startPos = 0;

    function layoutAt(pos, instant = false) {
      const isMobile = window.innerWidth < 640;
      const stepX = isMobile ? 64 : 58;
      const rounded = Math.round(pos);

      cards.forEach((card, i) => {
        const offset = i - pos;
        const abs = Math.abs(offset);
        card.style.transition = instant ? "none" : "";
        card.classList.toggle("is-center", i === rounded && abs < 0.45);

        if (abs <= 2.6) {
          const scale = Math.max(0.55, 1 - abs * 0.16);
          const opacity = Math.max(0, 1 - abs * 0.34);
          const zIndex = Math.round(20 - abs * 5);
          card.style.transform = `translateX(${offset * stepX}%) scale(${scale.toFixed(3)})`;
          card.style.opacity = opacity.toFixed(3);
          card.style.zIndex = String(zIndex);
          card.style.pointerEvents = "auto";
        } else {
          card.style.transform = `translateX(${Math.sign(offset) * 160}%) scale(0.55)`;
          card.style.opacity = "0";
          card.style.zIndex = "1";
          card.style.pointerEvents = "none";
        }
      });

      dots.forEach((d, i) => d.classList.toggle("active", i === rounded));
    }

    function snapTo(targetIdx) {
      carouselIdx = Math.max(0, Math.min(list.length - 1, targetIdx));
      currentPos = carouselIdx;
      layoutAt(currentPos, false);
    }

    function moveCarousel(delta) {
      snapTo((carouselIdx + delta + list.length) % list.length);
    }

    cards.forEach((card, i) => {
      card.addEventListener("click", () => {
        if (dragMoved) return;
        if (i !== carouselIdx) {
          snapTo(i);
        } else {
          enterTopic(list[i]);
        }
      });
    });

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => snapTo(i));
    });

    homeView.querySelector("#carPrev").addEventListener("click", (e) => {
      e.stopPropagation();
      moveCarousel(-1);
    });
    homeView.querySelector("#carNext").addEventListener("click", (e) => {
      e.stopPropagation();
      moveCarousel(1);
    });

    // Real-time 60fps Pointer Drag-and-Snap (Mouse + Touch)
    stage.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".carousel-arrow")) return;
      isDragging = true;
      dragMoved = false;
      startX = e.clientX;
      startPos = carouselIdx;
      stage.setPointerCapture(e.pointerId);
    });

    stage.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 6) dragMoved = true;
      const dragUnit = Math.min(340, window.innerWidth * 0.55);
      currentPos = Math.max(-0.35, Math.min(list.length - 0.65, startPos - dx / dragUnit));
      layoutAt(currentPos, true);
    });

    function endDrag(e) {
      if (!isDragging) return;
      isDragging = false;
      try { stage.releasePointerCapture(e.pointerId); } catch (_) {}
      const dx = e.clientX - startX;
      let target = Math.round(currentPos);
      // Quick flick threshold
      if (target === startPos && Math.abs(dx) > 45) {
        target = startPos + (dx < 0 ? 1 : -1);
      }
      snapTo(target);
      setTimeout(() => { dragMoved = false; }, 60);
    }

    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);

    window.setPageKeyHandler((e) => {
      if (e.key === "ArrowLeft") moveCarousel(-1);
      else if (e.key === "ArrowRight") moveCarousel(1);
      else if (e.key === "Enter") enterTopic(list[carouselIdx]);
    });

    layoutAt(currentPos, false);
  }

  function openTopic(topicData) {
    activeTopic = topicData;
    activeSessionIdx = 0;
    activeMode = "lesson";
    homeView.classList.add("hidden");
    topicView.classList.remove("hidden");
    subnav.classList.remove("hidden");
    topbarTitle.textContent = "Học Tiếng Trung";
    renderSubnav();
    renderStage();
  }

  function renderSubnav() {
    sessionPills.innerHTML = activeTopic.sessions
      .map((s, i) => {
        const isDone = completedSessions.has(`${activeTopic.id}:${s.id}`);
        const isActive = i === activeSessionIdx;
        return `<button type="button" class="session-pill ${isActive ? "active" : ""} ${isDone ? "done" : ""}" data-idx="${i}">${s.badge}</button>`;
      })
      .join("");

    sessionPills.querySelectorAll(".session-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeSessionIdx = Number(btn.getAttribute("data-idx"));
        renderSubnav();
        renderStage();
      });
    });

    subnav.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-mode") === activeMode);
    });
  }

  function switchMode(mode) {
    activeMode = mode;
    renderSubnav();
    renderStage();
  }

  function advanceToNextSession() {
    const cur = activeTopic.sessions[activeSessionIdx];
    completedSessions.add(`${activeTopic.id}:${cur.id}`);
    saveCompleted();
    if (activeSessionIdx < activeTopic.sessions.length - 1) {
      activeSessionIdx++;
      activeMode = "lesson";
      renderSubnav();
      renderStage();
      window.AppSpeech.showToast(`Chuyển sang ${activeTopic.sessions[activeSessionIdx].badge}`);
    }
  }

  function renderStage() {
    window.setPageKeyHandler(null);
    if (window.PracticeEngine && window.PracticeEngine.cleanup) {
      window.PracticeEngine.cleanup();
    }
    const session = activeTopic.sessions[activeSessionIdx];
    topicView.innerHTML = "";

    if (activeMode === "lesson") {
      window.LessonRenderer.renderLessonStage(session, topicView, () => {
        switchMode("flashcard");
      });
    } else if (activeMode === "flashcard") {
      window.PracticeEngine.renderFlashcardMode(topicView, activeTopic, session, () => {
        switchMode("quiz");
      });
    } else if (activeMode === "quiz") {
      window.PracticeEngine.renderQuizMode(topicView, activeTopic, session, advanceToNextSession);
    }
  }

  subnav.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchMode(btn.getAttribute("data-mode"));
    });
  });

  document.getElementById("logoHome").addEventListener("click", renderHome);

  speedBtn.addEventListener("click", () => {
    window.AppSpeech.toggleRate();
    speedBtn.textContent = window.AppSpeech.getRateLabel();
  });

  renderHome();
})();
