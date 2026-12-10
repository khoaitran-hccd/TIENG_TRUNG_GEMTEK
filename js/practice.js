window.PracticeEngine = (function () {
  let knownSet = new Set(JSON.parse(localStorage.getItem("cn_studio_known_words") || "[]"));
  let hidePinyin = false;

  function saveKnown() {
    localStorage.setItem("cn_studio_known_words", JSON.stringify([...knownSet]));
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ================= FLASHCARD MODE =================
  function renderFlashcardMode(container, topic, currentSession, onGoQuiz) {
    let scope = "session";
    let onlyUnknown = false;
    let deck = [];
    let idx = 0;

    function buildDeck(doShuffle = false) {
      let raw = [];
      if (scope === "session") {
        raw = window.LessonRenderer.extractVocabFromSession(currentSession);
      } else {
        const seen = new Set();
        topic.sessions.forEach((s) => {
          window.LessonRenderer.extractVocabFromSession(s).forEach((v) => {
            if (!seen.has(v.zh)) {
              seen.add(v.zh);
              raw.push(v);
            }
          });
        });
      }
      if (onlyUnknown) {
        const filtered = raw.filter((v) => !knownSet.has(v.zh));
        if (filtered.length > 0) raw = filtered;
        else {
          onlyUnknown = false;
          window.AppSpeech.showToast("Bạn đã thuộc hết từ trong phần này!");
        }
      }
      deck = doShuffle ? shuffle(raw) : raw;
      idx = 0;
    }

    buildDeck(false);

    container.innerHTML = `
      <div class="practice-wrap">
        <div class="practice-bar">
          <div style="display:flex; gap:5px; flex-wrap:wrap;">
            <button type="button" class="pill-btn active" id="fcScopeSession">${currentSession.badge}</button>
            <button type="button" class="pill-btn" id="fcScopeAll">Toàn chủ đề</button>
            <button type="button" class="pill-btn" id="fcFilterUnknown">Chưa thuộc</button>
          </div>
          <div style="display:flex; gap:5px;">
            <button type="button" class="pill-btn ${hidePinyin ? "active" : ""}" id="fcTogglePinyin">${hidePinyin ? "🙈 Pinyin" : "👁️ Pinyin"}</button>
            <button type="button" class="pill-btn" id="fcShuffle">🔀 Xáo</button>
            <button type="button" class="pill-btn" id="fcGoQuiz" style="color:var(--primary); border-color:var(--primary);">📝 Thi →</button>
          </div>
        </div>

        <div class="fc-stage" id="fcStage">
          <button type="button" class="fc-edge-btn fc-edge-left" id="fcPrev" title="Thẻ trước">‹</button>
          <button type="button" class="fc-edge-btn fc-edge-right" id="fcNext" title="Thẻ tiếp">›</button>

          <div class="flashcard" id="fcCard">
            <!-- FRONT -->
            <div class="card-face">
              <div style="width:100%; display:flex; justify-content:space-between; align-items:center;">
                <span class="pill-btn" id="fcCounter" style="cursor:default;">1 / 1</span>
                <button type="button" class="pill-btn" id="fcSpeakFront" style="background:var(--primary-soft); color:var(--primary); font-size:0.9rem; padding:8px 16px;">🔊 Nghe</button>
              </div>
              <div style="margin:auto 0; display:flex; flex-direction:column; align-items:center; gap:14px;">
                <div class="card-hanzi-lg hanzi-font" id="fcZhFront"></div>
                <div class="card-pinyin-pill" id="fcPyFront"></div>
                <div style="font-size:0.84rem; color:var(--text-muted);">Chạm giữa thẻ để xem nghĩa</div>
              </div>
              <div class="fc-embedded-actions">
                <button type="button" class="btn btn-danger fc-act-unknown">🔄 Chưa nhớ</button>
                <button type="button" class="btn btn-success fc-act-known">✅ Đã thuộc</button>
              </div>
            </div>

            <!-- BACK -->
            <div class="card-face card-back">
              <div style="width:100%; display:flex; justify-content:space-between; align-items:center;">
                <span class="pill-btn" id="fcStatusBadge" style="cursor:default;">Đang ôn</span>
                <button type="button" class="pill-btn" id="fcSpeakBack" style="background:var(--primary-soft); color:var(--primary); font-size:0.9rem; padding:8px 16px;">🔊 Nghe lại</button>
              </div>
              <div style="margin:auto 0; display:flex; flex-direction:column; align-items:center; gap:10px; width:100%;">
                <div class="card-hanzi-lg hanzi-font" id="fcZhBack" style="font-size:clamp(2.2rem, 6vw, 3.4rem);"></div>
                <div class="card-pinyin-pill" id="fcPyBack"></div>
                <div style="font-size:clamp(1.4rem, 4vw, 2.1rem); font-weight:700; color:var(--primary);" id="fcMeaning"></div>
                <div id="fcExample" class="hidden" style="font-size:0.95rem; color:var(--text-muted); background:var(--surface-alt); padding:10px 14px; border-radius:10px; max-width:92%;"></div>
              </div>
              <div class="fc-embedded-actions">
                <button type="button" class="btn btn-danger fc-act-unknown">🔄 Chưa nhớ</button>
                <button type="button" class="btn btn-success fc-act-known">✅ Đã thuộc</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const card = container.querySelector("#fcCard");

    function updateCard() {
      if (!deck.length) return;
      const item = deck[idx];
      card.classList.remove("flipped");
      const isKnown = knownSet.has(item.zh);

      container.querySelector("#fcCounter").textContent = `${idx + 1} / ${deck.length}`;
      container.querySelector("#fcZhFront").textContent = item.zh;
      const pyFront = container.querySelector("#fcPyFront");
      pyFront.textContent = item.py;
      pyFront.classList.toggle("blurred", hidePinyin);

      container.querySelector("#fcZhBack").textContent = item.zh;
      container.querySelector("#fcPyBack").textContent = item.py;
      container.querySelector("#fcMeaning").textContent = item.vi;

      const badge = container.querySelector("#fcStatusBadge");
      badge.textContent = isKnown ? "✅ Đã thuộc" : "📝 Đang ôn";
      badge.style.color = isKnown ? "var(--success)" : "var(--text-muted)";

      const exBox = container.querySelector("#fcExample");
      if (item.exZh) {
        exBox.classList.remove("hidden");
        exBox.innerHTML = `<strong class="hanzi-font">${item.exZh}</strong> (${item.exPy}) — ${item.exVi}`;
      } else {
        exBox.classList.add("hidden");
      }
    }

    card.addEventListener("click", () => card.classList.toggle("flipped"));

    ["#fcSpeakFront", "#fcSpeakBack"].forEach((sel) => {
      container.querySelector(sel).addEventListener("click", (e) => {
        e.stopPropagation();
        window.AppSpeech.speak(deck[idx].zh, e.currentTarget);
      });
    });

    container.querySelector("#fcNext").addEventListener("click", (e) => {
      e.stopPropagation();
      idx = (idx + 1) % deck.length;
      updateCard();
    });
    container.querySelector("#fcPrev").addEventListener("click", (e) => {
      e.stopPropagation();
      idx = (idx - 1 + deck.length) % deck.length;
      updateCard();
    });

    container.querySelectorAll(".fc-act-known").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        knownSet.add(deck[idx].zh);
        saveKnown();
        idx = (idx + 1) % deck.length;
        updateCard();
      });
    });

    container.querySelectorAll(".fc-act-unknown").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        knownSet.delete(deck[idx].zh);
        saveKnown();
        idx = (idx + 1) % deck.length;
        updateCard();
      });
    });

    container.querySelector("#fcScopeSession").addEventListener("click", (e) => {
      scope = "session";
      e.currentTarget.classList.add("active");
      container.querySelector("#fcScopeAll").classList.remove("active");
      buildDeck(false);
      updateCard();
    });
    container.querySelector("#fcScopeAll").addEventListener("click", (e) => {
      scope = "all";
      e.currentTarget.classList.add("active");
      container.querySelector("#fcScopeSession").classList.remove("active");
      buildDeck(false);
      updateCard();
    });
    container.querySelector("#fcFilterUnknown").addEventListener("click", (e) => {
      onlyUnknown = !onlyUnknown;
      e.currentTarget.classList.toggle("active", onlyUnknown);
      buildDeck(false);
      updateCard();
    });
    container.querySelector("#fcTogglePinyin").addEventListener("click", (e) => {
      hidePinyin = !hidePinyin;
      e.currentTarget.classList.toggle("active", hidePinyin);
      e.currentTarget.textContent = hidePinyin ? "🙈 Pinyin" : "👁️ Pinyin";
      updateCard();
    });
    container.querySelector("#fcShuffle").addEventListener("click", () => {
      buildDeck(true);
      updateCard();
    });
    container.querySelector("#fcGoQuiz").addEventListener("click", () => {
      if (onGoQuiz) onGoQuiz();
    });

    let sx = 0, sy = 0;
    const stage = container.querySelector("#fcStage");
    stage.addEventListener("touchstart", (e) => {
      sx = e.changedTouches[0].screenX;
      sy = e.changedTouches[0].screenY;
    }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].screenX - sx;
      const dy = e.changedTouches[0].screenY - sy;
      if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        idx = dx < 0 ? (idx + 1) % deck.length : (idx - 1 + deck.length) % deck.length;
        updateCard();
      }
    }, { passive: true });

    updateCard();
  }

  // ================= QUIZ, LISTENING & SPEAKING MODE =================
  function renderQuizMode(container, topic, currentSession, onNextSession) {
    let scope = "session";
    let quizType = "meaning"; // 'meaning' | 'listen' | 'speak'
    let speakKind = "vocab";  // 'vocab' | 'sentence'
    let questions = [];
    let qIdx = 0;
    let score = 0;
    let answered = false;

    function getPool(kind = "vocab") {
      let raw = [];
      const extractor =
        kind === "sentence"
          ? window.LessonRenderer.extractSentencesFromSession
          : kind === "phonetic"
          ? window.LessonRenderer.extractPhoneticsFromSession
          : window.LessonRenderer.extractVocabFromSession;

      if (scope === "session") {
        raw = extractor(currentSession);
      } else {
        const seen = new Set();
        topic.sessions.forEach((s) => {
          extractor(s).forEach((v) => {
            if (!seen.has(v.zh)) {
              seen.add(v.zh);
              raw.push(v);
            }
          });
        });
      }
      return raw;
    }

    function startQuiz() {
      const pool = getPool(quizType === "speak" ? speakKind : "vocab");
      if (!pool.length) {
        speakKind = "vocab";
        window.AppSpeech.showToast("Buổi này chưa có dữ liệu mục này, chuyển sang Từ vựng.");
        questions = shuffle(getPool("vocab")).slice(0, 12);
      } else {
        questions = shuffle(pool).slice(0, Math.min(12, pool.length));
      }
      qIdx = 0;
      score = 0;
      renderQuestion();
    }

    function renderSpeakingQuestion(box, item, total) {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      const tips = window.AppSpeech.getArticulationTips(item.py);
      const isFileProtocol = window.location.protocol === "file:";

      box.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
            <span class="pill-btn" style="cursor:default;">Câu ${qIdx + 1} / ${total}</span>
            <button type="button" class="pill-btn ${speakKind === "phonetic" ? "active" : ""}" id="spPhonetic">Phát âm</button>
            <button type="button" class="pill-btn ${speakKind === "vocab" ? "active" : ""}" id="spVocab">Từ vựng</button>
            <button type="button" class="pill-btn ${speakKind === "sentence" ? "active" : ""}" id="spSentence">Mẫu câu</button>
          </div>
          <span style="font-size:0.95rem; font-weight:700; color:var(--primary);">Tổng điểm: ${score}</span>
        </div>

        <div style="text-align:center; display:flex; flex-direction:column; align-items:center; gap:10px; margin:auto 0;">
          <div class="card-hanzi-lg hanzi-font" style="font-size:${item.zh.length > 6 ? "clamp(1.9rem, 4.5vw, 3rem)" : "clamp(3.2rem, 8vw, 4.8rem)"};">${item.zh}</div>
          <div class="card-pinyin-pill">${item.py}</div>
          <div style="font-size:1.15rem; font-weight:600; color:var(--primary);">${item.vi}</div>

          <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap; justify-content:center; margin-top:6px;">
            <button type="button" class="btn" id="spListen">🔊 Nghe mẫu</button>
            <button type="button" class="mic-btn" id="spMic">🎤 Bấm để nói</button>
            <button type="button" class="btn" id="spGuideToggle">💡 Cách đặt lưỡi</button>
          </div>

          <div id="spRecStatus" class="recording-status hidden">
            <span>🔴 Đang thu âm... Mời bạn đọc to rõ!</span>
          </div>

          <div id="spResultArea" class="hidden" style="width:100%; max-width:820px; display:flex; flex-direction:column; align-items:center; gap:8px; margin-top:4px;">
            <div id="spScoreBadge" style="font-size:1.18rem; font-weight:700;"></div>
            <div class="char-eval" id="spCharEval"></div>
            <div id="spHeard" style="font-size:0.88rem; color:var(--text-muted);"></div>
          </div>

          <div class="articulation-box hidden" id="spGuide">
            <strong style="display:block; margin-bottom:4px;">💡 Hướng dẫn đặt lưỡi & phát âm chuẩn:</strong>
            ${tips.map((t) => `<div style="margin-top:2px;">${t}</div>`).join("")}
          </div>

          ${isFileProtocol ? `<div style="font-size:0.76rem; color:var(--text-muted);">ℹ️ Mở qua <code>file://</code> trình duyệt sẽ hỏi quyền Micro mỗi lần bấm. Chạy qua <code>localhost</code> sẽ nhớ quyền 1 lần.</div>` : ""}
        </div>

        <div class="bottom-bar">
          <button type="button" class="btn" id="spPrev" ${qIdx === 0 ? "disabled style='opacity:0.45;'" : ""}>← Câu trước</button>
          <button type="button" class="btn btn-primary" id="spNext">${qIdx === total - 1 ? "Xem kết quả →" : "Câu tiếp →"}</button>
        </div>
      `;

      box.querySelector("#spPhonetic").addEventListener("click", () => {
        speakKind = "phonetic";
        startQuiz();
      });
      box.querySelector("#spVocab").addEventListener("click", () => {
        speakKind = "vocab";
        startQuiz();
      });
      box.querySelector("#spSentence").addEventListener("click", () => {
        speakKind = "sentence";
        startQuiz();
      });
      box.querySelector("#spListen").addEventListener("click", (e) => {
        window.AppSpeech.speak(item.zh, e.currentTarget);
      });

      const guideBox = box.querySelector("#spGuide");
      const guideToggle = box.querySelector("#spGuideToggle");
      guideToggle.addEventListener("click", () => {
        const isHidden = guideBox.classList.toggle("hidden");
        guideToggle.textContent = isHidden ? "💡 Cách đặt lưỡi" : "🔼 Ẩn hướng dẫn";
      });

      const micBtn = box.querySelector("#spMic");
      const recStatus = box.querySelector("#spRecStatus");
      let activeRec = null;

      micBtn.addEventListener("click", () => {
        if (!SpeechRec) {
          window.AppSpeech.showToast("Trình duyệt này chưa hỗ trợ ghi âm (hãy dùng Chrome hoặc Edge).");
          return;
        }
        if (activeRec) {
          try { activeRec.stop(); } catch (_) {}
          return;
        }

        const rec = new SpeechRec();
        activeRec = rec;
        rec.lang = "zh-CN";
        rec.interimResults = false;
        rec.maxAlternatives = 3;

        micBtn.classList.add("recording");
        micBtn.textContent = "⏳ Đang mở mic...";
        recStatus.classList.remove("hidden");
        recStatus.innerHTML = "<span>⏳ Đang kết nối Micro...</span>";

        rec.onstart = () => {
          micBtn.textContent = "🔴 Đang thu âm (Bấm để dừng)";
          recStatus.innerHTML = "<span>🔴 Đang thu âm... Mời bạn đọc to rõ!</span>";
        };

        rec.onresult = (event) => {
          activeRec = null;
          micBtn.classList.remove("recording");
          micBtn.textContent = "🎤 Nói lại";
          recStatus.classList.add("hidden");

          let bestEval = null;
          for (let i = 0; i < event.results[0].length; i++) {
            const transcript = event.results[0][i].transcript;
            const res = window.AppSpeech.evaluateSpeech(item.zh, transcript);
            if (!bestEval || res.score > bestEval.score) bestEval = res;
          }

          if (!answered && bestEval.score >= 70) {
            score++;
          }
          answered = true;

          const resArea = box.querySelector("#spResultArea");
          resArea.classList.remove("hidden");
          const badge = box.querySelector("#spScoreBadge");
          badge.style.color = bestEval.score >= 70 ? "var(--success)" : "var(--danger)";
          badge.textContent = `Điểm phát âm: ${bestEval.score}/100 ${bestEval.score >= 80 ? "🎉 Chuẩn!" : bestEval.score >= 50 ? "👍 Khá, luyện thêm!" : "🔄 Thử lại nhé!"}`;

          box.querySelector("#spCharEval").innerHTML = bestEval.charResults
            .map((c) => `<span class="char-chip hanzi-font ${c.ok ? "ok" : "err"}">${c.char} ${c.ok ? "✓" : "✗"}</span>`)
            .join("");

          box.querySelector("#spHeard").textContent = `Máy nghe được: "${bestEval.spoken}"`;
        };

        rec.onerror = (err) => {
          activeRec = null;
          micBtn.classList.remove("recording");
          micBtn.textContent = "🎤 Bấm để nói";
          recStatus.classList.add("hidden");
          window.AppSpeech.showToast(
            err.error === "not-allowed"
              ? "Vui lòng cấp quyền Micro cho trình duyệt để chấm điểm nói."
              : "Chưa nghe rõ giọng nói, bạn thử nói lại to rõ hơn nhé!"
          );
        };

        rec.onend = () => {
          activeRec = null;
          micBtn.classList.remove("recording");
          recStatus.classList.add("hidden");
          if (micBtn.textContent.includes("Đang")) {
            micBtn.textContent = "🎤 Bấm để nói";
          }
        };

        rec.start();
      });

      box.querySelector("#spPrev").addEventListener("click", () => {
        if (qIdx > 0) {
          qIdx--;
          renderQuestion();
        }
      });
      box.querySelector("#spNext").addEventListener("click", () => {
        qIdx++;
        renderQuestion();
      });
    }

    function renderQuestion() {
      const pool = getPool(quizType === "speak" ? speakKind : "vocab");
      const total = questions.length;
      const box = container.querySelector("#qzBody");

      if (qIdx >= total) {
        const pct = Math.round((score / total) * 100);
        const hasNext = topic.sessions.findIndex((s) => s.id === currentSession.id) < topic.sessions.length - 1;
        box.innerHTML = `
          <div style="margin:auto; text-align:center; display:flex; flex-direction:column; align-items:center; gap:14px;">
            <div style="width:110px; height:110px; border-radius:50%; background:var(--primary-soft); border:4px solid var(--primary); display:flex; flex-direction:column; align-items:center; justify-content:center; color:var(--primary);">
              <strong style="font-size:1.8rem;">${score}/${total}</strong>
              <span style="font-size:0.85rem;">${pct}%</span>
            </div>
            <h3 style="margin:0; font-size:1.35rem;">Hoàn thành!</h3>
            <p style="margin:0; font-size:0.95rem; color:var(--text-muted);">${pct >= 80 ? "Xuất sắc! Bạn đã nắm vững phần này." : "Ôn thêm rồi làm lại để đạt điểm cao hơn nhé."}</p>
            <div style="display:flex; gap:10px; flex-wrap:wrap; justify-content:center;">
              <button type="button" class="btn" id="qzRetry">🔄 Làm lại</button>
              ${hasNext ? `<button type="button" class="btn btn-primary" id="qzNextSess">Sang buổi tiếp theo →</button>` : ""}
            </div>
          </div>`;
        box.querySelector("#qzRetry").addEventListener("click", startQuiz);
        if (hasNext && onNextSession) {
          box.querySelector("#qzNextSess").addEventListener("click", onNextSession);
        }
        return;
      }

      answered = false;
      const item = questions[qIdx];

      if (quizType === "speak") {
        renderSpeakingQuestion(box, item, total);
        return;
      }

      const distractors = shuffle(pool.filter((v) => v.zh !== item.zh)).slice(0, 3);
      const opts = shuffle([item, ...distractors]);
      const letters = ["A", "B", "C", "D"];

      box.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <span class="pill-btn" style="cursor:default;">Câu ${qIdx + 1} / ${total}</span>
          <span style="font-size:0.95rem; font-weight:700; color:var(--primary);">Điểm: ${score}</span>
        </div>

        <div style="text-align:center; display:flex; flex-direction:column; align-items:center; gap:12px; margin:auto 0;">
          ${
            quizType === "listen"
              ? `<button type="button" class="mic-btn" id="qzSpeak">🔊 Nghe và chọn từ đúng</button>`
              : `<div class="card-hanzi-lg hanzi-font">${item.zh}</div>
                 <button type="button" class="pill-btn" id="qzSpeak" style="background:var(--primary-soft); color:var(--primary); font-size:0.95rem; padding:8px 18px;">🔊 Nghe</button>`
          }
        </div>

        <div class="quiz-opts">
          ${opts
            .map(
              (o, i) => `
            <button type="button" class="quiz-opt" data-zh="${o.zh}">
              <span style="width:30px; height:30px; border-radius:8px; background:#fff; border:1px solid var(--border); display:inline-flex; align-items:center; justify-content:center; font-size:0.9rem; flex-shrink:0;">${letters[i]}</span>
              <span>${quizType === "listen" ? `<strong class="hanzi-font" style="font-size:1.35rem;">${o.zh}</strong> — ${o.vi}` : o.vi}</span>
            </button>`
            )
            .join("")}
        </div>

        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; min-height:46px;">
          <div id="qzFb" style="font-size:0.95rem; font-weight:600;"></div>
          <button type="button" class="btn btn-primary hidden" id="qzNext">Tiếp →</button>
        </div>
      `;

      box.querySelector("#qzSpeak").addEventListener("click", (e) => {
        window.AppSpeech.speak(item.zh, e.currentTarget);
      });

      if (quizType === "listen") {
        setTimeout(() => window.AppSpeech.speak(item.zh), 220);
      }

      box.querySelectorAll(".quiz-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const isOk = btn.getAttribute("data-zh") === item.zh;
          if (isOk) score++;

          box.querySelectorAll(".quiz-opt").forEach((b) => {
            b.disabled = true;
            if (b.getAttribute("data-zh") === item.zh) b.classList.add("correct");
          });
          if (!isOk) btn.classList.add("wrong");

          const fb = box.querySelector("#qzFb");
          fb.style.color = isOk ? "var(--success)" : "var(--danger)";
          fb.innerHTML = `${isOk ? "✅ Đúng!" : "❌ Sai!"} <span class="hanzi-font">${item.zh}</span> (${item.py})`;

          const nextBtn = box.querySelector("#qzNext");
          nextBtn.textContent = qIdx === total - 1 ? "Kết quả →" : "Tiếp →";
          nextBtn.classList.remove("hidden");
        });
      });

      box.querySelector("#qzNext").addEventListener("click", () => {
        qIdx++;
        renderQuestion();
      });
    }

    container.innerHTML = `
      <div class="practice-wrap">
        <div class="practice-bar">
          <div style="display:flex; gap:5px; flex-wrap:wrap;">
            <button type="button" class="pill-btn active" id="qzScopeSession">${currentSession.badge}</button>
            <button type="button" class="pill-btn" id="qzScopeAll">Toàn chủ đề</button>
          </div>
          <div style="display:flex; gap:5px; flex-wrap:wrap;">
            <button type="button" class="pill-btn active" id="qzTypeMeaning">📖 Nhìn chữ</button>
            <button type="button" class="pill-btn" id="qzTypeListen">🎧 Nghe</button>
            <button type="button" class="pill-btn" id="qzTypeSpeak">🎤 Luyện nói</button>
          </div>
        </div>
        <div class="quiz-card" id="qzBody"></div>
      </div>
    `;

    container.querySelector("#qzScopeSession").addEventListener("click", (e) => {
      scope = "session";
      e.currentTarget.classList.add("active");
      container.querySelector("#qzScopeAll").classList.remove("active");
      startQuiz();
    });
    container.querySelector("#qzScopeAll").addEventListener("click", (e) => {
      scope = "all";
      e.currentTarget.classList.add("active");
      container.querySelector("#qzScopeSession").classList.remove("active");
      startQuiz();
    });

    function setQuizType(type, activeBtn) {
      quizType = type;
      ["#qzTypeMeaning", "#qzTypeListen", "#qzTypeSpeak"].forEach((sel) => {
        container.querySelector(sel).classList.remove("active");
      });
      activeBtn.classList.add("active");
      startQuiz();
    }

    container.querySelector("#qzTypeMeaning").addEventListener("click", (e) => setQuizType("meaning", e.currentTarget));
    container.querySelector("#qzTypeListen").addEventListener("click", (e) => setQuizType("listen", e.currentTarget));
    container.querySelector("#qzTypeSpeak").addEventListener("click", (e) => setQuizType("speak", e.currentTarget));

    startQuiz();
  }

  return { renderFlashcardMode, renderQuizMode };
})();
