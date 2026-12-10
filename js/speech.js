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

  if ("speechSynthesis" in window) {
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }

  return {
    speak,
    toggleRate,
    getRateLabel,
    showToast,
    getArticulationTips,
    evaluateSpeech
  };
})();
