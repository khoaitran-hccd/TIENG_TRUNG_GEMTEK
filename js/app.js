(function () {
  const homeView = document.getElementById("homeView");
  const topicView = document.getElementById("topicView");
  const topicsGrid = document.getElementById("topicsGrid");
  const subnav = document.getElementById("subnav");
  const sessionPills = document.getElementById("sessionPills");
  const backHomeBtn = document.getElementById("backHomeBtn");
  const speedBtn = document.getElementById("speedBtn");
  const topbarTitle = document.getElementById("topbarTitle");

  let completedSessions = new Set(
    JSON.parse(localStorage.getItem("cn_studio_completed_sessions") || "[]")
  );
  let activeTopic = null;
  let activeSessionIdx = 0;
  let activeMode = "lesson"; // 'lesson' | 'flashcard' | 'quiz'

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

  function renderHome() {
    activeTopic = null;
    homeView.classList.remove("hidden");
    topicView.classList.add("hidden");
    subnav.classList.add("hidden");
    backHomeBtn.classList.add("hidden");
    topbarTitle.textContent = "Tiếng Trung Thực Chiến";

    topicsGrid.innerHTML = "";
    window.COURSE_REGISTRY.forEach((t) => {
      const isReady = t.status === "ready";
      const card = document.createElement("div");
      card.className = "topic-card" + (isReady ? "" : " locked");
      card.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="pill-btn" style="cursor:default; ${isReady ? "background:var(--primary-soft); color:var(--primary); border-color:transparent;" : ""}">Chủ đề ${t.number}/7</span>
          <span style="font-size:1.3rem;">${t.icon}</span>
        </div>
        <h4>${t.title}</h4>
        <p>${t.subtitle}</p>
        <div style="display:flex; justify-content:space-between; font-size:0.78rem; font-weight:700; color:${isReady ? "var(--primary)" : "var(--text-muted)"}; padding-top:6px; border-top:1px solid var(--border);">
          <span>${t.hoursLabel}</span>
          <span>${isReady ? "Vào học →" : "🔒 Sắp ra mắt"}</span>
        </div>
      `;

      if (isReady) {
        card.addEventListener("click", async () => {
          try {
            const topicData = await loadTopicScript(t);
            openTopic(topicData);
          } catch (err) {
            window.AppSpeech.showToast("Không thể tải dữ liệu chủ đề.");
          }
        });
      } else {
        card.addEventListener("click", () => {
          window.AppSpeech.showToast("Chủ đề này sẽ được bổ sung vào data/topics/ sau!");
        });
      }
      topicsGrid.appendChild(card);
    });
  }

  function openTopic(topicData) {
    activeTopic = topicData;
    activeSessionIdx = 0;
    activeMode = "lesson";
    homeView.classList.add("hidden");
    topicView.classList.remove("hidden");
    subnav.classList.remove("hidden");
    backHomeBtn.classList.remove("hidden");
    topbarTitle.textContent = topicData.title;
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

  let currentKeyHandler = null;
  window.setPageKeyHandler = function (fn) {
    currentKeyHandler = fn;
  };
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
    if (currentKeyHandler) currentKeyHandler(e);
  });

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

  backHomeBtn.addEventListener("click", renderHome);
  document.getElementById("logoHome").addEventListener("click", renderHome);

  speedBtn.addEventListener("click", () => {
    window.AppSpeech.toggleRate();
    speedBtn.textContent = window.AppSpeech.getRateLabel();
  });

  renderHome();
})();
