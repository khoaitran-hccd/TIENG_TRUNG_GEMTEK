window.AppSpeech = (function () {
  const RATES = [
    { val: 0.55, label: "0.55x (Rất chậm)" },
    { val: 0.75, label: "0.75x (Chậm)" },
    { val: 0.95, label: "0.95x (Chuẩn)" },
    { val: 1.15, label: "1.15x (Nhanh)" }
  ];
  let rateIdx = 1; // Mặc định 0.75x
  let rate = RATES[rateIdx].val;
  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function speak(text, btnEl) {
    if (!text) return;
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt không hỗ trợ phát âm tự động.");
      return;
    }
    window.speechSynthesis.cancel();
    const cleanText = String(text).replace(/\s*\/\s*/g, "，");
    const utter = new SpeechSynthesisUtterance(cleanText);
    utter.lang = "zh-CN";
    utter.rate = rate;

    const voices = window.speechSynthesis.getVoices();
    const zhVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith("zh-cn")) ||
      voices.find((v) => v.lang.toLowerCase().startsWith("zh"));
    if (zhVoice) utter.voice = zhVoice;

    if (btnEl) {
      btnEl.classList.add("speaking");
      utter.onend = () => btnEl.classList.remove("speaking");
      utter.onerror = () => {
        btnEl.classList.remove("speaking");
        showToast("Không thể phát âm. Hãy kiểm tra gói giọng tiếng Trung trên thiết bị.");
      };
    }
    window.speechSynthesis.speak(utter);
  }

  function toggleRate() {
    rateIdx = (rateIdx + 1) % RATES.length;
    rate = RATES[rateIdx].val;
    showToast(`Tốc độ đọc: ${RATES[rateIdx].label}`);
    return rate;
  }

  function getRateLabel() {
    return `${RATES[rateIdx].val}x`;
  }

  // Phân tích Pinyin để hướng dẫn đặt lưỡi, bật hơi & thanh điệu
  function getArticulationTips(pinyinStr) {
    if (!pinyinStr) return [];
    const py = pinyinStr.toLowerCase();
    const tips = [];

    if (/\b(zh|ch|sh|r)[a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]*/.test(py)) {
      tips.push("👅 <b>Âm uốn lưỡi (zh, ch, sh, r):</b> Cuộn đầu lưỡi cong lên chạm nhẹ vòm miệng cứng; không đẩy lưỡi ra răng.");
    }
    if (/\b(z|c|s)[a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]*/.test(py)) {
      tips.push("🦷 <b>Âm đầu lưỡi trước (z, c, s):</b> Duỗi thẳng đầu lưỡi đặt ngay sau mặt trong răng cửa trên.");
    }
    if (/\b(j|q|x)[a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]*/.test(py)) {
      tips.push("😁 <b>Âm mặt lưỡi (j, q, x):</b> Hạ đầu lưỡi sau răng dưới, nâng mặt lưỡi sát vòm miệng, khóe miệng hơi kéo ngang như mỉm cười.");
    }
    if (/\b(p|t|k|q|c|ch)[a-züāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]*/.test(py)) {
      tips.push("💨 <b>Âm bật hơi (p, t, k, q, c, ch):</b> Bật mạnh luồng hơi từ cổ họng ra (đặt tay trước miệng phải thấy gió thổi mạnh).");
    }
    if (/[ǖǘǚǜü]/.test(py) || /\b(j|q|x|y)u/.test(py)) {
      tips.push("👄 <b>Âm tròn môi (ü / ju, qu, xu, yu):</b> Chu tròn môi như đọc 'u' nhưng bên trong lưỡi giữ vị trí đọc 'i'.");
    }

    // Thanh điệu
    const toneNotes = [];
    if (/[āēīōūǖ]/.test(py)) toneNotes.push("<b>Thanh 1 (ˉ):</b> giữ cao & ngang đều");
    if (/[áéíóúǘ]/.test(py)) toneNotes.push("<b>Thanh 2 (ˊ):</b> lên giọng như hỏi lại");
    if (/[ǎěǐǒǔǚ]/.test(py)) toneNotes.push("<b>Thanh 3 (ˇ):</b> hạ trầm cổ họng rồi nhích nhẹ");
    if (/[àèìòùǜ]/.test(py)) toneNotes.push("<b>Thanh 4 (ˋ):</b> rơi mạnh, dứt khoát từ cao xuống thấp");
    if (toneNotes.length) {
      tips.push("🎵 <b>Thanh điệu:</b> " + toneNotes.join(" • ") + ".");
    }

    if (tips.length === 0) {
      tips.push("💡 Mở khẩu hình rõ ràng, giữ hơi đều và chú ý nhấn đúng thanh điệu.");
    }
    return tips;
  }

  // Chấm điểm phát âm từng chữ Hán dựa trên kết quả nhận diện giọng nói
  function evaluateSpeech(targetZh, spokenText) {
    const cleanTarget = String(targetZh)
      .split("/")[0]
      .replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, "");
    const cleanSpoken = String(spokenText || "").replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, "");

    const targetChars = [...cleanTarget];
    const spokenChars = [...cleanSpoken];

    // LCS alignment để đánh dấu chính xác từng chữ đúng / sai
    const m = targetChars.length;
    const n = spokenChars.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        if (targetChars[i - 1].toLowerCase() === spokenChars[j - 1].toLowerCase()) {
          dp[i][j] = dp[i - 1][j - 1] + 1;
        } else {
          dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
        }
      }
    }

    const matched = new Array(m).fill(false);
    let i = m, j = n;
    while (i > 0 && j > 0) {
      if (targetChars[i - 1].toLowerCase() === spokenChars[j - 1].toLowerCase()) {
        matched[i - 1] = true;
        i--;
        j--;
      } else if (dp[i - 1][j] >= dp[i][j - 1]) {
        i--;
      } else {
        j--;
      }
    }

    const correctCount = matched.filter(Boolean).length;
    const score = m === 0 ? 0 : Math.round((correctCount / m) * 100);
    const charResults = targetChars.map((ch, idx) => ({ char: ch, ok: matched[idx] }));

    return { score, charResults, spoken: cleanSpoken || "(Không nghe rõ)" };
  }

  let boiEnabled = localStorage.getItem("cn_studio_boi") !== "0";

  function isBoiEnabled() {
    return boiEnabled;
  }

  function toggleBoi() {
    boiEnabled = !boiEnabled;
    localStorage.setItem("cn_studio_boi", boiEnabled ? "1" : "0");
    showToast(boiEnabled ? "Đã bật phiên âm bồi" : "Đã tắt phiên âm bồi");
    return boiEnabled;
  }

  const TONE_MAP = {
    "ā": ["a", 1], "á": ["a", 2], "ǎ": ["a", 3], "à": ["a", 4],
    "ē": ["e", 1], "é": ["e", 2], "ě": ["e", 3], "è": ["e", 4],
    "ī": ["i", 1], "í": ["i", 2], "ǐ": ["i", 3], "ì": ["i", 4],
    "ō": ["o", 1], "ó": ["o", 2], "ǒ": ["o", 3], "ò": ["o", 4],
    "ū": ["u", 1], "ú": ["u", 2], "ǔ": ["u", 3], "ù": ["u", 4],
    "ǖ": ["ü", 1], "ǘ": ["ü", 2], "ǚ": ["ü", 3], "ǜ": ["ü", 4]
  };

  function stripTone(syl) {
    let tone = 0;
    let plain = "";
    for (const ch of syl) {
      if (TONE_MAP[ch]) {
        plain += TONE_MAP[ch][0];
        tone = TONE_MAP[ch][1];
      } else {
        plain += ch;
      }
    }
    return { plain, tone };
  }

  function applyViTone(word, tone) {
    if (!tone || tone === 1) return word;
    // Map tones to Vietnamese marks on the main vowel
    const marks = {
      "a": ["a", "á", "ả", "ạ"],
      "ă": ["ă", "ắ", "ẳ", "ặ"],
      "â": ["â", "ấ", "ẩ", "ậ"],
      "e": ["e", "é", "ẻ", "ẹ"],
      "ê": ["ê", "ế", "ể", "ệ"],
      "i": ["i", "í", "ỉ", "ị"],
      "o": ["o", "ó", "ỏ", "ọ"],
      "ô": ["ô", "ố", "ổ", "ộ"],
      "ơ": ["ơ", "ớ", "ở", "ợ"],
      "u": ["u", "ú", "ủ", "ụ"],
      "ư": ["ư", "ứ", "ử", "ự"],
      "y": ["y", "ý", "ỷ", "ỵ"]
    };
    // Priority vowel for tone placement
    if (word.includes("ưa")) {
      const idx = word.indexOf("ư");
      return word.slice(0, idx) + marks["ư"][tone - 1] + word.slice(idx + 1);
    }
    const vowels = ["a", "ă", "â", "e", "ê", "o", "ô", "ơ", "u", "ư", "i", "y"];
    let targetIdx = -1;
    // Prefer a/e/o, then last vowel
    for (const v of ["a", "ă", "â", "e", "ê", "o", "ô", "ơ"]) {
      const idx = word.indexOf(v);
      if (idx !== -1) { targetIdx = idx; break; }
    }
    if (targetIdx === -1) {
      for (let i = word.length - 1; i >= 0; i--) {
        if (vowels.includes(word[i])) { targetIdx = i; break; }
      }
    }
    if (targetIdx === -1) return word;
    const ch = word[targetIdx];
    const rep = marks[ch][tone - 1];
    return word.slice(0, targetIdx) + rep + word.slice(targetIdx + 1);
  }

  function syllableToBoi(rawSyl) {
    const { plain, tone } = stripTone(rawSyl.toLowerCase());
    if (!plain) return rawSyl;

    const m = plain.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(.*)$/);
    const init = m[1] || "";
    let fin = m[2] || "";

    const INIT_MAP = {
      zh: "tr", ch: "ch'", sh: "s", r: "gi",
      z: "ch", c: "x'", s: "x",
      j: "ch", q: "ch'", x: "x",
      b: "p", p: "p'", m: "m", f: "ph",
      d: "t", t: "th", n: "n", l: "l",
      g: "c", k: "kh", h: "h",
      y: "d", w: "u"
    };

    // Special syllable shortcuts
    if (plain === "er") return applyViTone("ơ", tone);
    if (plain === "yi") return applyViTone("i", tone);
    if (plain === "wu") return applyViTone("u", tone);
    if (plain === "yu") return applyViTone("uy", tone);
    if (plain === "ye") return applyViTone("dê", tone);
    if (plain === "yue") return applyViTone("duyê", tone);
    if (plain === "yuan") return applyViTone("duyên", tone);
    if (plain === "yun") return applyViTone("duyn", tone);

    // Finals mapping
    let viFin = fin;
    if (fin === "i" && ["zh", "ch", "sh", "r", "z", "c", "s"].includes(init)) {
      viFin = "ư";
    } else if (["j", "q", "x"].includes(init) && fin.startsWith("u")) {
      fin = "ü" + fin.slice(1);
    }

    const FIN_MAP = {
      a: "a", o: "o", e: "ưa", i: "i", u: "u", "ü": "uy",
      ai: "ai", ei: "ây", ao: "ao", ou: "âu",
      an: "an", en: "ân", ang: "ang", eng: "âng", ong: "ung",
      ia: "ia", ie: "iê", iao: "eo", iu: "iêu",
      ian: "iên", in: "in", iang: "iang", ing: "inh", iong: "iung",
      ua: "oa", uo: "ua", uai: "oai", ui: "uây",
      uan: "oan", un: "uân", uang: "oang",
      "üe": "uyê", "üan": "uyên", "ün": "uyn"
    };

    if (viFin !== "ư") {
      viFin = FIN_MAP[fin] || fin;
    }

    // Refine d/t/n/l/g/k/h + e -> ơ/ưa, w + uo -> ua
    if (init === "w" && viFin.startsWith("u")) viFin = viFin.slice(1) || "u";
    if (init === "y" && (fin.startsWith("i") || fin.startsWith("ü"))) {
      // y + in -> in, y + ing -> inh
      if (fin === "in" || fin === "ing") return applyViTone(viFin, tone);
    }

    let viInit = INIT_MAP[init] || "";
    if (init === "g" && (viFin.startsWith("i") || viFin.startsWith("e") || viFin.startsWith("ê"))) {
      viInit = "k";
    }
    if (init === "k" && !viInit) viInit = "kh";

    return applyViTone(viInit + viFin, tone);
  }

  function toBoi(pinyinStr) {
    if (!pinyinStr) return "";
    // Process token by token, preserving slashes and punctuation
    return String(pinyinStr)
      .split(/(\s+|\/|[.,!?;:()\-]+)/)
      .map((part) => {
        if (!part || /^[\s/.,!?;:()\-]+$/.test(part)) return part === "/" ? " / " : part;
        // Keep uppercase acronyms like BOM, IPQC, NG, WIP, SMT
        if (/^[A-Z0-9]+$/.test(part)) return part;
        // Split joined Pinyin syllables (lookahead prevents stealing initial of next syllable)
        const sylRegex = /(?:zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?[aeiouüvāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]+(?:ng(?![aeiouüvāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ])|n(?![aeiouüvāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜg])|r(?![aeiouüvāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]))?/gi;
        const matches = part.match(sylRegex);
        if (!matches) return part;
        return matches.map(syllableToBoi).join(" ");
      })
      .join("")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }

  return {
    speak,
    toggleRate,
    getRateLabel,
    showToast,
    getArticulationTips,
    evaluateSpeech,
    toBoi,
    isBoiEnabled,
    toggleBoi
  };
})();
