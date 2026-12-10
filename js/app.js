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
      <div class="home-title-band">
        <h2>Lộ trình 7 Chủ đề Giao tiếp</h2>
        <p>Kéo hoặc bấm để chọn chủ đề</p>
      </div>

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

    function layoutCarousel() {
      const isMobile = window.innerWidth < 640;
      const stepX = isMobile ? 64 : 58;

      cards.forEach((card, i) => {
        const offset = i - carouselIdx;
        const abs = Math.abs(offset);
        card.classList.toggle("is-center", offset === 0);

        if (offset === 0) {
          card.style.transform = "translateX(0) scale(1)";
          card.style.opacity = "1";
          card.style.zIndex = "10";
          card.style.pointerEvents = "auto";
        } else if (abs === 1) {
          card.style.transform = `translateX(${offset * stepX}%) scale(0.84)`;
          card.style.opacity = "0.72";
          card.style.zIndex = "7";
          card.style.pointerEvents = "auto";
        } else if (abs === 2) {
          card.style.transform = `translateX(${offset * stepX * 0.92}%) scale(0.70)`;
          card.style.opacity = "0.36";
          card.style.zIndex = "4";
          card.style.pointerEvents = "auto";
        } else {
          card.style.transform = `translateX(${offset * stepX}%) scale(0.55)`;
          card.style.opacity = "0";
          card.style.zIndex = "1";
          card.style.pointerEvents = "none";
        }
      });

      dots.forEach((d, i) => d.classList.toggle("active", i === carouselIdx));
    }

    function moveCarousel(delta) {
      carouselIdx = (carouselIdx + delta + list.length) % list.length;
      layoutCarousel();
    }

    cards.forEach((card, i) => {
      card.addEventListener("click", (e) => {
        if (dragMoved) return;
        if (i !== carouselIdx) {
          carouselIdx = i;
          layoutCarousel();
        } else {
          enterTopic(list[i]);
        }
      });
    });

    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        carouselIdx = i;
        layoutCarousel();
      });
    });

    homeView.querySelector("#carPrev").addEventListener("click", (e) => {
      e.stopPropagation();
      moveCarousel(-1);
    });
    homeView.querySelector("#carNext").addEventListener("click", (e) => {
      e.stopPropagation();
      moveCarousel(1);
    });

    // Filmstrip drag / touch swipe
    let startX = 0;
    let dragging = false;
    let dragMoved = false;

    stage.addEventListener("mousedown", (e) => {
      if (e.target.closest(".carousel-arrow")) return;
      dragging = true;
      dragMoved = false;
      startX = e.clientX;
    });
    window.addEventListener("mouseup", (e) => {
      if (!dragging) return;
      dragging = false;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 45) {
        dragMoved = true;
        moveCarousel(dx < 0 ? 1 : -1);
        setTimeout(() => { dragMoved = false; }, 50);
      }
    });

    stage.addEventListener("touchstart", (e) => {
      startX = e.changedTouches[0].screenX;
    }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].screenX - startX;
      if (Math.abs(dx) > 45) {
        moveCarousel(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    window.setPageKeyHandler((e) => {
      if (e.key === "ArrowLeft") moveCarousel(-1);
      else if (e.key === "ArrowRight") moveCarousel(1);
      else if (e.key === "Enter") enterTopic(list[carouselIdx]);
    });

    layoutCarousel();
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
