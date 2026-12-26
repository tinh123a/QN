(function () {
  const bank = window.EXAM_BANK;
  const sgkData = window.SGK_FILTER || [];
  const HISTORY_KEY = "qn_tin_thcs_exam_history_v1";

  // Tab switching
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById("tab-" + btn.dataset.tab).classList.add("active");
    });
  });

  // ==================== TAB 2: SGK FILTER ====================
  const sgkContainer = document.getElementById("sgk-filter-container");
  function renderSGK(gradeFilter) {
    sgkContainer.innerHTML = "";
    sgkData
      .filter((item) => gradeFilter === "all" || item.grade === gradeFilter)
      .forEach((item) => {
        const card = document.createElement("div");
        card.className = "card";
        const rows = item.keep
          .map(
            (k, idx) => `
            <div style="padding:12px 0; border-bottom:1px dashed #cbd5e1;">
              <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                <div><strong>${k.lesson}</strong> <span class="badge-page">${k.pages}</span> <span class="muted">(${k.file})</span></div>
                <div style="display:flex; gap:6px; flex-wrap:wrap;">
                  <a class="btn btn-primary btn-sm" href="${k.pdf}" target="_blank" rel="noopener">Mở SGK (PDF)</a>
                  <button class="btn btn-outline btn-sm btn-preview-pdf" data-target="pdf-frame-${item.grade}-${idx}" data-src="${k.pdf}" data-pages="${k.pageCount || 4}">Xem tại chỗ</button>
                </div>
              </div>
              <div style="margin-top:6px;">${k.core}</div>
              <div id="pdf-frame-${item.grade}-${idx}" class="pdf-preview-wrap hidden" style="margin-top:10px;"></div>
            </div>`
          )
          .join("");
        card.innerHTML = `
          <h2>${item.title}</h2>
          <div>${rows}</div>
          <div style="margin-top:12px; padding:10px 12px; background:#fef2f2; border-left:4px solid #ef4444; border-radius:6px; font-size:0.9rem;">
            <strong>Các bài KHÔNG cần ôn lan man:</strong> ${item.skip}
          </div>
        `;
        sgkContainer.appendChild(card);
      });

    sgkContainer.querySelectorAll(".btn-preview-pdf").forEach((btn) => {
      btn.addEventListener("click", () => {
        const wrap = document.getElementById(btn.dataset.target);
        if (wrap.classList.contains("hidden")) {
          const stem = btn.dataset.src.replace(/^sgk\//, "").replace(/\.pdf$/, "");
          const count = Number(btn.dataset.pages) || 4;
          let imgs = '<div class="sgk-gallery">';
          for (let i = 1; i <= count; i++) {
            imgs += `<div class="sgk-page-item">
              <div class="sgk-page-label">Trang ${i} / ${count}</div>
              <img src="sgk-pages/${stem}_p${i}.jpg" alt="SGK trang ${i}" class="sgk-page-img" loading="lazy" />
            </div>`;
          }
          imgs += "</div>";
          wrap.innerHTML = imgs;
          wrap.classList.remove("hidden");
          btn.textContent = "Đóng SGK";
        } else {
          wrap.innerHTML = "";
          wrap.classList.add("hidden");
          btn.textContent = "Xem tại chỗ";
        }
      });
    });
  }

  document.querySelectorAll(".sgk-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sgk-filter-btn").forEach((b) => {
        b.classList.remove("btn-primary");
        b.classList.add("btn-outline");
      });
      btn.classList.remove("btn-outline");
      btn.classList.add("btn-primary");
      renderSGK(btn.dataset.grade);
    });
  });
  renderSGK("all");

  // Templates for quick scaffolding
  const TEMPLATES = {
    cau1_ly_thuyet_thcs: `1. Phần lý thuyết / phân biệt:\n- ...\n\n2. Ví dụ minh họa / công thức / mô phỏng từng bước:\n- ...`,
    cau1_lap_trinh: `1. Phân tích Input / Output & Thuật toán:\n- Input: ...\n- Output: ...\n- Thuật toán: ...\n\n2. Chương trình (Python / C++):\n\`\`\`python\n# Viết code tại đây\n\`\`\`\n\n3. Bộ test kiểm thử (2 test):\n- Test 1: Input ... -> Output ...\n- Test 2: Input ... -> Output ...`,
    cau2_nghiep_vu: `1. KẾ HOẠCH BÀI DẠY: [TÊN BÀI HỌC]\n\nI. MỤC TIÊU\n- Kiến thức: ...\n- Năng lực: Năng lực chung (...); Năng lực Tin học (NLa/NLc...)\n- Phẩm chất: Chăm chỉ, trung thực, trách nhiệm.\n\nII. THIẾT BỊ DẠY HỌC VÀ HỌC LIỆU\n- Phòng máy tính, máy chiếu, Phiếu học tập, SGK Tin học (KNTT).\n\nIII. TIẾN TRÌNH DẠY HỌC\n1. Hoạt động 1: Khởi động (5p)\n- a) Mục tiêu: ... b) Nội dung: ... c) Sản phẩm: ... d) Tổ chức thực hiện: Chuyển giao -> Thực hiện -> Báo cáo, thảo luận -> Kết luận, nhận định.\n2. Hoạt động 2: Hình thành kiến thức mới (20p)\n- a) Mục tiêu: ... b) Nội dung: ... c) Sản phẩm: ... d) Tổ chức thực hiện: Chuyển giao -> Thực hiện -> Báo cáo, thảo luận -> Kết luận, nhận định.\n3. Hoạt động 3: Luyện tập (12p)\n- a) Mục tiêu: ... b) Nội dung: ... c) Sản phẩm: ... d) Tổ chức thực hiện: ...\n4. Hoạt động 4: Vận dụng (8p)\n- a) Mục tiêu: ... b) Nội dung: ... c) Sản phẩm: ... d) Tổ chức thực hiện: ...\n\n2. YÊU CẦU BỔ SUNG (Rubric đánh giá / Phương pháp dạy học / Sửa lỗi):\n- ...`,
    cau3_tinh_huong: `1. Nhận định tình huống & Nguyên tắc sư phạm:\n- Bản chất vấn đề: ...\n- Nguyên tắc: Bình tĩnh, tôn trọng nhân phẩm học sinh, không ngắt quãng tiết học.\n\n2. Xử lý tức thời tại lớp:\n- ...\n\n3. Giải quyết căn cơ & Biện pháp lâu dài:\n- Cuối giờ trao đổi riêng tìm nguyên nhân: ...\n- Biện pháp kỹ thuật / phân hóa / phối hợp GVCN & phụ huynh: ...\n\n4. Bài học kinh nghiệm:\n- ...`
  };

  function normalizeText(str) {
    return (str || "").toLowerCase().replace(/\s+/g, " ").trim();
  }

  // ==================== IN-BROWSER PYTHON RUNNER (PYODIDE) ====================
  let pyodideInstance = null;
  let pyodideLoadingPromise = null;

  async function getPyodide() {
    if (pyodideInstance) return pyodideInstance;
    if (pyodideLoadingPromise) return pyodideLoadingPromise;
    pyodideLoadingPromise = (async () => {
      if (!window.loadPyodide) {
        await new Promise((resolve, reject) => {
          const s = document.createElement("script");
          s.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
          s.onload = resolve;
          s.onerror = () => reject(new Error("Không tải được trình chạy Python (kiểm tra kết nối mạng)."));
          document.head.appendChild(s);
        });
      }
      pyodideInstance = await window.loadPyodide();
      return pyodideInstance;
    })();
    return pyodideLoadingPromise;
  }

  function extractPythonCode(text) {
    const raw = text || "";
    const fence = raw.match(/```(?:python|py)?\s*\n([\s\S]*?)```/i);
    if (fence && fence[1].trim()) return fence[1].trim();
    // Fallback: if user pasted raw code without fences, strip obvious prose headings
    const lines = raw.split(/\r?\n/).filter((l) => !/^\s*(\d+\.\s*(Phân tích|Chương trình|Bộ test|Thuật toán)|-\s*(Input|Output|Test \d+|Thuật toán):)/i.test(l));
    return lines.join("\n").trim();
  }

  async function runPythonWithTests(answerText, testCases, customStdin) {
    const code = extractPythonCode(answerText);
    if (!code || code.startsWith("# Viết code tại đây")) {
      return { ok: false, syntaxOk: false, error: "Chưa thấy đoạn code Python trong bài làm (hãy viết code trong khối ```python ... ``` hoặc trực tiếp vào ô trả lời)." };
    }
    const py = await getPyodide();
    // 1. Check syntax via compile()
    py.globals.set("_user_code", code);
    try {
      py.runPython(`compile(_user_code, "<bai_lam.py>", "exec")`);
    } catch (err) {
      return { ok: false, syntaxOk: false, code, error: String(err.message || err) };
    }

    // 2. Run against custom stdin or testCases
    const casesToRun = customStdin && customStdin.trim()
      ? [{ stdin: customStdin, expectedContains: [], desc: "Chạy với Input tự nhập" }]
      : (testCases || [{ stdin: "", expectedContains: [], desc: "Chạy thử mặc định" }]);

    const results = [];
    for (const tc of casesToRun) {
      py.globals.set("_tc_stdin", tc.stdin || "");
      try {
        const out = py.runPython(`
import sys, io
_lines = _tc_stdin.splitlines()
_idx = 0
def _mock_input(prompt=""):
    global _idx
    if _idx < len(_lines):
        val = _lines[_idx]
        _idx += 1
        return val
    return ""
_old_stdout = sys.stdout
_buf = io.StringIO()
sys.stdout = _buf
_ns = {"__name__": "__main__", "input": _mock_input}
try:
    exec(_user_code, _ns)
finally:
    sys.stdout = _old_stdout
_buf.getvalue()
`);
        const outStr = String(out || "").trim();
        const passed = !tc.expectedContains.length || tc.expectedContains.every((e) => outStr.toLowerCase().includes(e.toLowerCase()));
        results.push({ desc: tc.desc, stdin: tc.stdin, output: outStr, passed, error: null });
      } catch (rtErr) {
        results.push({ desc: tc.desc, stdin: tc.stdin, output: "", passed: false, error: String(rtErr.message || rtErr) });
      }
    }
    const allPassed = results.every((r) => r.passed && !r.error);
    return { ok: allPassed, syntaxOk: true, code, results };
  }

  function renderPythonCheckHTML(pyRes) {
    if (!pyRes.syntaxOk) {
      return `<div style="padding:10px 12px; background:#fef2f2; border:1px solid #fecaca; border-radius:6px; margin-top:8px;">
        <strong class="rubric-miss">❌ LỖI CÚ PHÁP PYTHON (SyntaxError):</strong>
        <pre style="margin:6px 0 0; white-space:pre-wrap; font-size:0.85rem; color:#991b1b;">${pyRes.error}</pre>
      </div>`;
    }
    const rows = pyRes.results
      .map(
        (r) => `<div style="margin-top:6px; padding:8px 10px; background:${r.error || !r.passed ? "#fef2f2" : "#ecfdf5"}; border-radius:6px; font-size:0.86rem;">
          <div><strong>${r.error || !r.passed ? "❌" : "✅"} ${r.desc}</strong></div>
          <div class="muted">Input: <code>${(r.stdin || "(trống)").replace(/\n/g, " ↵ ")}</code></div>
          ${r.error ? `<div class="rubric-miss">Lỗi chạy (Runtime): ${r.error}</div>` : `<div>Output: <code>${r.output || "(không in ra gì)"}</code></div>`}
        </div>`
      )
      .join("");
    return `<div style="margin-top:8px;"><strong>✅ Cú pháp Python hợp lệ!</strong>${rows}</div>`;
  }

  function evaluateAnswer(question, answerText) {
    const norm = normalizeText(answerText);
    const wordCount = norm ? norm.split(" ").length : 0;
    let totalEarned = 0;
    const details = question.rubric.map((item) => {
      const matched = item.keywords.filter((kw) => norm.includes(kw.toLowerCase()));
      const ratio = item.keywords.length ? matched.length / item.keywords.length : 0;
      let earned = 0;
      if (wordCount >= 15) {
        if (ratio >= 0.5) earned = item.weight;
        else if (ratio > 0) earned = Math.round(item.weight * 0.5 * 10) / 10;
      }
      totalEarned += earned;
      return {
        label: item.label,
        weight: item.weight,
        earned,
        matched,
        missing: item.keywords.filter((kw) => !norm.includes(kw.toLowerCase()))
      };
    });
    return {
      score: Math.round(totalEarned * 10) / 10,
      max: question.points,
      wordCount,
      details
    };
  }

  function renderFeedbackHTML(result) {
    const pct = Math.round((result.score / result.max) * 100);
    let html = `<div><strong>Điểm ước lượng theo Rubric: ${result.score} / ${result.max} điểm (${pct}%)</strong> • Độ dài: ${result.wordCount} từ</div>`;
    if (result.wordCount < 15) {
      html += `<p class="rubric-miss">Bài làm quá ngắn (dưới 15 từ). Hãy viết đầy đủ các ý theo khung chuẩn để được chấm chi tiết.</p>`;
    }
    html += `<div style="margin-top:8px;">`;
    result.details.forEach((d) => {
      const ok = d.earned >= d.weight * 0.8;
      html += `<div class="rubric-item">
        <span>${d.label}${d.missing.length ? ` <em class="muted">(Từ khóa gợi ý chưa thấy: ${d.missing.slice(0, 3).join(", ")})</em>` : ""}</span>
        <span class="${ok ? "rubric-pass" : "rubric-miss"}">${d.earned}/${d.weight}đ</span>
      </div>`;
    });
    html += `</div>`;
    return html;
  }

  // ==================== TAB 3: PRACTICE ====================
  const partSel = document.getElementById("part-select");
  const qSel = document.getElementById("question-select");
  const qBox = document.getElementById("practice-question-box");
  const ansBox = document.getElementById("practice-answer");
  const fbBox = document.getElementById("practice-feedback");
  const sampleBox = document.getElementById("practice-sample");

  function populateQuestions() {
    const list = bank[partSel.value] || [];
    qSel.innerHTML = "";
    list.forEach((q, idx) => {
      const opt = document.createElement("option");
      opt.value = idx;
      opt.textContent = `Bài ${idx + 1}: ${q.source} (${q.points}đ)`;
      qSel.appendChild(opt);
    });
    renderCurrentQuestion();
  }

  function getCurrentQuestion() {
    const list = bank[partSel.value] || [];
    return list[Number(qSel.value) || 0];
  }

  const btnRunPy = document.getElementById("btn-run-python");
  const pyInputWrap = document.getElementById("python-custom-input-wrap");
  const pyInputBox = document.getElementById("python-custom-input");
  const pyOutBox = document.getElementById("python-run-output");

  function renderCurrentQuestion() {
    const q = getCurrentQuestion();
    if (!q) return;
    qBox.innerHTML = `<div class="question-meta">${q.source} • ${q.points} điểm</div>${q.prompt}`;
    sampleBox.textContent = q.sampleAnswer;
    sampleBox.classList.add("hidden");
    fbBox.classList.add("hidden");
    pyOutBox.classList.add("hidden");
    const isCodePart = partSel.value === "cau1_lap_trinh";
    btnRunPy.classList.toggle("hidden", !isCodePart);
    pyInputWrap.classList.toggle("hidden", !isCodePart);
  }

  partSel.addEventListener("change", populateQuestions);
  qSel.addEventListener("change", renderCurrentQuestion);

  document.getElementById("btn-insert-template").addEventListener("click", () => {
    ansBox.value = TEMPLATES[partSel.value] || "";
  });

  document.getElementById("btn-toggle-sample").addEventListener("click", () => {
    sampleBox.classList.toggle("hidden");
  });

  btnRunPy.addEventListener("click", async () => {
    const q = getCurrentQuestion();
    pyOutBox.innerHTML = "⏳ Đang tải trình chạy Python (lần đầu ~3–5 giây) và kiểm tra cú pháp...";
    pyOutBox.classList.remove("hidden");
    try {
      const pyRes = await runPythonWithTests(ansBox.value, q.testCases, pyInputBox.value);
      pyOutBox.innerHTML = renderPythonCheckHTML(pyRes);
    } catch (e) {
      pyOutBox.innerHTML = `<span class="rubric-miss">${e.message}</span>`;
    }
  });

  document.getElementById("btn-grade-single").addEventListener("click", async () => {
    const q = getCurrentQuestion();
    const res = evaluateAnswer(q, ansBox.value);
    let extraHtml = "";
    if (partSel.value === "cau1_lap_trinh") {
      fbBox.innerHTML = "⏳ Đang chạy kiểm tra cú pháp &amp; test case Python...";
      fbBox.classList.remove("hidden");
      try {
        const pyRes = await runPythonWithTests(ansBox.value, q.testCases, "");
        extraHtml = renderPythonCheckHTML(pyRes);
        if (!pyRes.syntaxOk) {
          res.score = Math.max(0, Math.round((res.score - 5) * 10) / 10);
        } else if (pyRes.ok) {
          res.score = Math.min(res.max, Math.round((res.score + 2) * 10) / 10);
        }
      } catch (e) {
        extraHtml = `<div class="muted" style="margin-top:8px;">(Không chạy được trình kiểm tra Python: ${e.message})</div>`;
      }
    }
    fbBox.innerHTML = renderFeedbackHTML(res) + extraHtml;
    fbBox.classList.remove("hidden");
  });

  populateQuestions();

  // ==================== TAB 4: RANDOM EXAM (50 - 30 - 20) & HISTORY ====================
  let currentExam = null;
  let timerSeconds = 180 * 60;
  let timerInterval = null;

  function pickRandom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderHistory() {
    const box = document.getElementById("exam-history-list");
    let items = [];
    try {
      items = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
    } catch (_) {}
    if (!items.length) {
      box.innerHTML = "Chưa có lượt làm bài nào được lưu.";
      return;
    }
    box.innerHTML = items
      .slice(0, 10)
      .map(
        (it) => `<div class="rubric-item">
          <span><strong>${it.date}</strong> • I.1: ${it.s0}/25đ | I.2: ${it.s1}/25đ | II: ${it.s2}/30đ | III: ${it.s3}/20đ</span>
          <span class="${it.total >= 50 ? "rubric-pass" : "rubric-miss"}">${it.total}/100đ (${it.rank})</span>
        </div>`
      )
      .join("");
  }

  document.getElementById("btn-clear-history").addEventListener("click", () => {
    localStorage.removeItem(HISTORY_KEY);
    renderHistory();
  });

  function renderRandomExam() {
    currentExam = [
      { key: "cau1_ly_thuyet_thcs", title: "CÂU I.1 (25 điểm) – KIẾN THỨC CHUYÊN MÔN TIN HỌC 6–7–8", q: pickRandom(bank.cau1_ly_thuyet_thcs) },
      { key: "cau1_lap_trinh", title: "CÂU I.2 (25 điểm) – LẬP TRÌNH TIN HỌC 9 (PYTHON / C++)", q: pickRandom(bank.cau1_lap_trinh) },
      { key: "cau2_nghiep_vu", title: "CÂU II (30 điểm) – KIẾN THỨC NGHIỆP VỤ & KẾ HOẠCH BÀI DẠY (CV 5512)", q: pickRandom(bank.cau2_nghiep_vu) },
      { key: "cau3_tinh_huong", title: "CÂU III (20 điểm) – KỸ NĂNG XỬ LÝ TÌNH HUỐNG SƯ PHẠM", q: pickRandom(bank.cau3_tinh_huong) }
    ];

    const container = document.getElementById("random-exam-container");
    container.innerHTML = "";
    currentExam.forEach((sec, idx) => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h2>${sec.title}</h2>
        <div class="question-box">
          <div class="question-meta">${sec.q.source}</div>${sec.q.prompt}
        </div>
        <div class="action-row">
          <button class="btn btn-secondary btn-scaffold" data-idx="${idx}">Chèn khung chuẩn</button>
        </div>
        <textarea id="exam-ans-${idx}" rows="9" placeholder="Nhập bài làm phần ${idx + 1}..."></textarea>
        <div id="exam-sample-${idx}" class="sample-box hidden">${sec.q.sampleAnswer}</div>
      `;
      container.appendChild(card);
    });

    container.querySelectorAll(".btn-scaffold").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.idx);
        const key = currentExam[idx].key;
        document.getElementById(`exam-ans-${idx}`).value = TEMPLATES[key] || "";
      });
    });

    document.getElementById("full-exam-report").classList.add("hidden");
  }

  document.getElementById("btn-random-exam").addEventListener("click", renderRandomExam);

  document.getElementById("btn-show-all-samples").addEventListener("click", () => {
    currentExam.forEach((_, idx) => {
      document.getElementById(`exam-sample-${idx}`).classList.toggle("hidden");
    });
  });

  document.getElementById("btn-grade-full").addEventListener("click", () => {
    let total = 0;
    let html = "";
    const scores = [];
    currentExam.forEach((sec, idx) => {
      const ans = document.getElementById(`exam-ans-${idx}`).value;
      const res = evaluateAnswer(sec.q, ans);
      total += res.score;
      scores.push(res.score);
      html += `<div style="margin-bottom:14px;"><strong>${sec.title}: ${res.score}/${res.max}đ</strong>${renderFeedbackHTML(res)}</div>`;
    });

    total = Math.round(total * 10) / 10;
    let rank = "Không đạt";
    if (total >= 85) rank = "Loại Giỏi";
    else if (total >= 70) rank = "Loại Khá";
    else if (total >= 50) rank = "Đạt yêu cầu";

    const report = document.getElementById("full-exam-report");
    report.innerHTML = `<h3 style="margin-top:0;">BÁO CÁO CHẤM ĐỀ THI: ${total} / 100 điểm — ${rank}</h3>` + html;
    report.classList.remove("hidden");

    try {
      const hist = JSON.parse(localStorage.getItem(HISTORY_KEY) || "[]");
      hist.unshift({
        date: new Date().toLocaleString("vi-VN"),
        s0: scores[0],
        s1: scores[1],
        s2: scores[2],
        s3: scores[3],
        total,
        rank
      });
      localStorage.setItem(HISTORY_KEY, JSON.stringify(hist.slice(0, 20)));
      renderHistory();
    } catch (_) {}
  });

  const timerDisplay = document.getElementById("timer-display");
  const timerToggle = document.getElementById("btn-timer-toggle");

  timerToggle.addEventListener("click", () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
      timerToggle.textContent = "Tiếp tục";
    } else {
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
          timerSeconds--;
          timerDisplay.textContent = formatTime(timerSeconds);
        } else {
          clearInterval(timerInterval);
          timerInterval = null;
          alert("Hết giờ làm bài 180 phút!");
        }
      }, 1000);
      timerToggle.textContent = "Tạm dừng";
    }
  });

  document.getElementById("btn-timer-reset").addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerSeconds = 180 * 60;
    timerDisplay.textContent = formatTime(timerSeconds);
    timerToggle.textContent = "Bắt đầu";
  });

  renderRandomExam();
  renderHistory();
})();
