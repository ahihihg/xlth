(function () {
  const STORAGE_KEY = 'it4172_quiz_ch12_v2';
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  const chapters = window.CHAPTERS || [];
  const allQuestions = window.QUESTIONS || [];

  // Persistent state
  let state = {
    activeChapter: 1, // 0 = all (4 chapters), 1..4 = Ch 1..4
    activeSection: 'all', // 'all' | '1.1'..'4.4'
    filterStatus: 'all', // all | unanswered | wrong | bookmarked
    filterDifficulty: 'all', // all | easy | medium | hard
    searchQuery: '',
    viewMode: 'list', // list | focus
    focusIndex: 0,
    revealAll: false,
    shuffledOrder: null, // array of question IDs when shuffled
    answers: {}, // { [questionId]: selectedOptionIndex }
    bookmarks: {}, // { [questionId]: true }
    openExplanations: {}, // { [questionId]: true }
    theme: 'light',

    // Exam mode state (in-memory)
    exam: null, // { questions, answers, startedAt, durationSec, remainingSec, submitted, timerId }
  };

  function loadPersistedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.answers && typeof saved.answers === 'object') state.answers = saved.answers;
      if (saved.bookmarks && typeof saved.bookmarks === 'object') state.bookmarks = saved.bookmarks;
      if (saved.theme === 'dark' || saved.theme === 'light') state.theme = saved.theme;
      if (typeof saved.activeChapter === 'number' && (saved.activeChapter === 0 || chapters.some((c) => c.id === saved.activeChapter))) {
        state.activeChapter = saved.activeChapter;
      }
      if (saved.viewMode === 'list' || saved.viewMode === 'focus') state.viewMode = saved.viewMode;
    } catch (_) {
      // Ignore storage errors
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          answers: state.answers,
          bookmarks: state.bookmarks,
          theme: state.theme,
          activeChapter: state.activeChapter,
          viewMode: state.viewMode,
        })
      );
    } catch (_) {
      // Ignore storage errors
    }
  }

  function applyTheme() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const sun = document.getElementById('themeIconSun');
    const moon = document.getElementById('themeIconMoon');
    if (sun && moon) {
      sun.style.display = state.theme === 'dark' ? 'block' : 'none';
      moon.style.display = state.theme === 'dark' ? 'none' : 'block';
    }
  }

  // Safe inline markdown formatter that NEVER touches math convolution `*` or conjugate `^*`
  function formatRichText(text) {
    if (!text) return '';
    return text
      .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*\((.+?)\)\*/g, '<em class="note-italic">($1)</em>');
  }

  function renderMath(container) {
    if (!container) return;
    if (typeof window.renderMathInElement === 'function') {
      window.renderMathInElement(container, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true },
        ],
        throwOnError: false,
        strict: false,
      });
    }
  }

  function getChapterById(id) {
    return chapters.find((c) => c.id === id);
  }

  const DIFF_META = {
    easy: { label: 'Dễ', cls: 'diff-easy', color: 'var(--success)' },
    medium: { label: 'Trung bình', cls: 'diff-medium', color: 'var(--warning)' },
    hard: { label: 'Khó', cls: 'diff-hard', color: 'var(--danger)' },
  };

  function getQuestionDifficulty(q) {
    if (q.difficulty === 'easy' || q.difficulty === 'medium' || q.difficulty === 'hard') {
      return q.difficulty;
    }
    const exp = q.explanation || '';
    const topicAndQ = `${q.topic || ''} ${q.question || ''}`;
    if (
      (q.diagram && q.diagram !== 'continuousSine') ||
      /BT Kiểm tra quá trình|Slide BT/i.test(q.source || '') ||
      (exp.includes('$$') && exp.length > 300) ||
      /tổng chập|sơ đồ|lọc nhiễu|phương pháp cửa sổ|bất biến xung|ngược|tích phân/i.test(q.topic || '')
    ) {
      return 'hard';
    }
    if (
      (q.options && q.options.length === 2) ||
      (!exp.includes('$$') &&
        /định nghĩa|khái niệm|đặc điểm|phân loại|lý tưởng|tính chất|công thức|ký hiệu|điểm cực|phần tử/i.test(topicAndQ))
    ) {
      return 'easy';
    }
    return 'medium';
  }

  function getFilteredQuestions() {
    let list = allQuestions.slice();

    if (state.shuffledOrder) {
      const orderMap = new Map(state.shuffledOrder.map((id, idx) => [id, idx]));
      list.sort((a, b) => (orderMap.get(a.id) ?? 9999) - (orderMap.get(b.id) ?? 9999));
    }

    if (state.activeChapter !== 0) {
      list = list.filter((q) => q.chapter === state.activeChapter);
      if (state.activeSection !== 'all') {
        list = list.filter((q) => q.section === state.activeSection);
      }
    }

    if (state.filterStatus === 'unanswered') {
      list = list.filter((q) => state.answers[q.id] === undefined);
    } else if (state.filterStatus === 'wrong') {
      list = list.filter((q) => state.answers[q.id] !== undefined && state.answers[q.id] !== q.correct);
    } else if (state.filterStatus === 'bookmarked') {
      list = list.filter((q) => !!state.bookmarks[q.id]);
    }

    if (state.filterDifficulty !== 'all') {
      list = list.filter((q) => getQuestionDifficulty(q) === state.filterDifficulty);
    }

    const qStr = state.searchQuery.trim().toLowerCase();
    if (qStr) {
      list = list.filter((q) => {
        const hay = [q.id, q.source, q.topic, q.question, q.explanation, ...q.options]
          .join(' ')
          .toLowerCase();
        return hay.includes(qStr);
      });
    }

    return list;
  }

  function updateSidebarStats() {
    const total = allQuestions.length;
    let correct = 0;
    let wrong = 0;
    let bookmarked = 0;

    for (const q of allQuestions) {
      if (state.bookmarks[q.id]) bookmarked++;
      const ans = state.answers[q.id];
      if (ans !== undefined) {
        if (ans === q.correct) correct++;
        else wrong++;
      }
    }

    const answered = correct + wrong;
    const pct = total > 0 ? Math.round((answered / total) * 100) : 0;

    document.getElementById('overallPercent').textContent = `${pct}% (${answered}/${total})`;
    document.getElementById('overallProgressBar').style.width = `${pct}%`;
    document.getElementById('statCorrect').textContent = correct;
    document.getElementById('statWrong').textContent = wrong;
    document.getElementById('statBookmarked').textContent = bookmarked;
  }

  function renderSidebar() {
    updateSidebarStats();
    const nav = document.getElementById('chapterNav');

    const totalAnswered = allQuestions.filter((q) => state.answers[q.id] !== undefined).length;
    const totalPct = Math.round((totalAnswered / Math.max(allQuestions.length, 1)) * 100);

    let html = `<div class="nav-section-label">Danh mục chương</div>`;

    // All chapters button
    html += `
      <button class="chapter-btn ${!state.exam && state.activeChapter === 0 ? 'active' : ''}" data-chapter="0">
        <div class="chapter-btn-top">
          <span class="chapter-btn-title">
            <span class="chapter-dot" style="background: var(--primary)"></span>
            Tất cả các chương
          </span>
          <span class="chapter-count">${allQuestions.length}</span>
        </div>
        <div class="chapter-btn-bar">
          <div class="chapter-btn-bar-fill" style="width:${totalPct}%; background: var(--primary)"></div>
        </div>
      </button>
    `;

    for (const ch of chapters) {
      const chQs = allQuestions.filter((q) => q.chapter === ch.id);
      const chDone = chQs.filter((q) => state.answers[q.id] !== undefined).length;
      const chCorrect = chQs.filter((q) => state.answers[q.id] === q.correct).length;
      const pct = chQs.length ? Math.round((chDone / chQs.length) * 100) : 0;

      html += `
        <button class="chapter-btn ${!state.exam && state.activeChapter === ch.id ? 'active' : ''}" data-chapter="${ch.id}">
          <div class="chapter-btn-top">
            <span class="chapter-btn-title">
              <span class="chapter-dot" style="background: ${ch.color}"></span>
              <span>${ch.shortTitle}: ${ch.title}</span>
            </span>
            <span class="chapter-count" title="${chCorrect}/${chQs.length} câu đúng">${chQs.length}</span>
          </div>
          <div class="chapter-btn-bar">
            <div class="chapter-btn-bar-fill" style="width:${pct}%; background:${ch.color}"></div>
          </div>
        </button>
      `;
    }

    nav.innerHTML = html;

    nav.querySelectorAll('.chapter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (state.exam && !state.exam.submitted) {
          if (!confirm('Bạn đang trong bài thi thử. Bạn có chắc muốn thoát bài thi để quay lại ôn tập?')) {
            return;
          }
          stopExam();
        } else if (state.exam) {
          stopExam();
        }
        state.activeChapter = Number(btn.dataset.chapter);
        state.activeSection = 'all';
        state.focusIndex = 0;
        saveState();
        closeMobileSidebar();
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function renderQuestionCard(q, indexInList, options = {}) {
    const { isExam = false, examSubmitted = false } = options;
    const ch = getChapterById(q.chapter);
    const chosen = isExam ? state.exam.answers[q.id] : state.answers[q.id];
    const hasAnswered = chosen !== undefined;
    const isCorrect = hasAnswered && chosen === q.correct;
    const isBookmarked = !!state.bookmarks[q.id];

    const showFeedback = isExam ? examSubmitted : hasAnswered || state.revealAll;
    const showExplanation = isExam
      ? examSubmitted
      : state.revealAll || hasAnswered || !!state.openExplanations[q.id];

    let cardClass = 'q-card';
    if (showFeedback && hasAnswered) {
      cardClass += isCorrect ? ' is-correct' : ' is-wrong';
    }

    const diagramHtml =
      q.diagram && window.DIAGRAMS && typeof window.DIAGRAMS[q.diagram] === 'function'
        ? window.DIAGRAMS[q.diagram]()
        : '';

    const optionsHtml = q.options
      .map((optText, idx) => {
        let optClass = 'option-btn';
        let statusIcon = '';

        if (isExam && !examSubmitted) {
          if (chosen === idx) optClass += ' selected-neutral';
        } else if (showFeedback) {
          if (idx === q.correct) {
            optClass += ' opt-correct';
            statusIcon = '<span class="option-status-icon" style="color:var(--success)">✓</span>';
          } else if (chosen === idx && idx !== q.correct) {
            optClass += ' opt-wrong';
            statusIcon = '<span class="option-status-icon" style="color:var(--danger)">✕</span>';
          }
        }

        const disabled = isExam ? examSubmitted : hasAnswered || state.revealAll;

        return `
          <button class="${optClass}" data-qid="${q.id}" data-opt="${idx}" ${disabled ? 'disabled' : ''}>
            <span class="option-letter">${LETTERS[idx]}</span>
            <span class="option-body">${formatRichText(optText)}</span>
            ${statusIcon}
          </button>
        `;
      })
      .join('');

    let expClass = 'explanation-box';
    let expHeading = 'Giải thích đáp án';
    if (showFeedback && hasAnswered) {
      expClass += isCorrect ? ' exp-correct' : ' exp-wrong';
      expHeading = isCorrect
        ? `Chính xác! Đáp án ${LETTERS[q.correct]} — Giải thích chi tiết`
        : `Chưa chính xác (Đáp án đúng: ${LETTERS[q.correct]}) — Giải thích chi tiết`;
    } else if (showExplanation) {
      expHeading = `Đáp án đúng: ${LETTERS[q.correct]} — Giải thích chi tiết`;
    }

    const footerHtml = isExam
      ? ''
      : `
        <div class="q-footer">
          <button class="explain-toggle-btn" data-toggle-exp="${q.id}">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>
            </svg>
            ${showExplanation ? 'Ẩn giải thích' : 'Xem giải thích đáp án'}
          </button>
          ${
            hasAnswered && !state.revealAll
              ? `<button class="retry-btn" data-retry="${q.id}">Chọn lại câu này</button>`
              : ''
          }
        </div>
      `;

    const dm = DIFF_META[getQuestionDifficulty(q)];

    return `
      <article class="${cardClass}" id="card-${q.id}">
        <div class="q-meta">
          <div class="q-tags">
            <span class="q-num-badge" style="background:${ch ? ch.color : 'var(--primary)'}">
              Câu ${indexInList + 1}
            </span>
            <span class="diff-tag ${dm.cls}">${dm.label}</span>
            <span class="q-topic-tag">${ch ? ch.shortTitle : ''} • ${q.topic}</span>
            <span class="q-source-tag">${q.source}</span>
          </div>
          <div class="q-actions">
            <button class="bookmark-btn ${isBookmarked ? 'bookmarked' : ''}" data-bookmark="${q.id}" title="${isBookmarked ? 'Bỏ đánh dấu' : 'Đánh dấu để ôn lại'}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="${isBookmarked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </button>
          </div>
        </div>

        <div class="q-text">${formatRichText(q.question)}</div>
        ${diagramHtml}
        <div class="options-grid">${optionsHtml}</div>
        ${footerHtml}
        ${
          showExplanation
            ? `
          <div class="${expClass}">
            <div class="explanation-title">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>
              </svg>
              ${expHeading}
            </div>
            <div class="explanation-content">${formatRichText(q.explanation)}</div>
          </div>
        `
            : ''
        }
      </article>
    `;
  }

  function renderPracticeWorkspace() {
    const workspace = document.getElementById('workspace');
    const toolbar = document.getElementById('practiceToolbar');
    if (toolbar) toolbar.style.display = 'flex';

    const revealBtn = document.getElementById('revealAllBtn');
    if (revealBtn) {
      revealBtn.classList.toggle('active-toggle', state.revealAll);
      revealBtn.lastChild.textContent = state.revealAll ? ' Ẩn đáp án' : ' Hiện tất cả đáp án';
    }

    const ch = state.activeChapter === 0 ? null : getChapterById(state.activeChapter);
    const fullChapterPool =
      state.activeChapter === 0
        ? allQuestions
        : allQuestions.filter((q) => q.chapter === state.activeChapter);
    const chapterPool =
      ch && state.activeSection !== 'all'
        ? fullChapterPool.filter((q) => q.section === state.activeSection)
        : fullChapterPool;

    const filtered = getFilteredQuestions();
    if (state.focusIndex >= filtered.length) state.focusIndex = Math.max(0, filtered.length - 1);

    const chDone = chapterPool.filter((q) => state.answers[q.id] !== undefined).length;
    const chCorrect = chapterPool.filter((q) => state.answers[q.id] === q.correct).length;
    const chWrong = chDone - chCorrect;
    const chBookmarked = chapterPool.filter((q) => state.bookmarks[q.id]).length;
    const diffCounts = { easy: 0, medium: 0, hard: 0 };
    for (const q of chapterPool) diffCounts[getQuestionDifficulty(q)]++;

    const badgeColor = ch ? ch.color : '#2563eb';
    const heroHtml = `
      <section class="chapter-hero">
        <div>
          <div class="hero-badge" style="background:${badgeColor}18; color:${badgeColor}">
            ${ch ? `${ch.shortTitle} • ${fullChapterPool.length} câu hỏi trắc nghiệm` : `Tổng hợp 4 chương (Lecture Note) • ${fullChapterPool.length} câu`}
          </div>
          <h1 class="hero-title">${ch ? ch.title : 'Ngân hàng câu hỏi Xử lý tín hiệu (IT4172)'}</h1>
          <p class="hero-subtitle">
            ${
              ch
                ? ch.subtitle
                : `Toàn bộ ${allQuestions.length} câu hỏi trắc nghiệm phủ đủ 4 chương trong Bài giảng học phần IT4172 — kèm hình vẽ và giải thích đáp án chi tiết từng bước.`
            }
          </p>
        </div>
        <div class="hero-controls">
          <div class="view-switcher" role="tablist" aria-label="Chế độ hiển thị">
            <button class="view-btn ${state.viewMode === 'list' ? 'active' : ''}" data-view="list">Danh sách</button>
            <button class="view-btn ${state.viewMode === 'focus' ? 'active' : ''}" data-view="focus">Từng câu</button>
          </div>
        </div>
      </section>
    `;

    let sectionHtml = '';
    if (ch && Array.isArray(ch.sections) && ch.sections.length > 0) {
      const secButtons = ch.sections
        .map((sec) => {
          const secCount = fullChapterPool.filter((q) => q.section === sec.id).length;
          return `<button class="section-chip ${state.activeSection === sec.id ? 'active' : ''}" data-section="${sec.id}">${sec.label} (${secCount})</button>`;
        })
        .join('');
      sectionHtml = `
        <div class="section-bar" role="group" aria-label="Lọc theo mục bài giảng">
          <button class="section-chip ${state.activeSection === 'all' ? 'active' : ''}" data-section="all">Tất cả mục (${fullChapterPool.length})</button>
          ${secButtons}
        </div>
      `;
    }

    const filterHtml = `
      <div class="filter-bar">
        <div class="filter-pills">
          <button class="pill ${state.filterStatus === 'all' ? 'active' : ''}" data-filter="all">
            Tất cả (${chapterPool.length})
          </button>
          <button class="pill ${state.filterStatus === 'unanswered' ? 'active' : ''}" data-filter="unanswered">
            Chưa làm (${chapterPool.length - chDone})
          </button>
          <button class="pill ${state.filterStatus === 'wrong' ? 'active' : ''}" data-filter="wrong">
            Làm sai (${chWrong})
          </button>
          <button class="pill ${state.filterStatus === 'bookmarked' ? 'active' : ''}" data-filter="bookmarked">
            Đã đánh dấu ★ (${chBookmarked})
          </button>
          <select id="difficultyFilterSelect" class="diff-select" aria-label="Lọc theo mức độ">
            <option value="all" ${state.filterDifficulty === 'all' ? 'selected' : ''}>Mức độ: Tất cả</option>
            <option value="easy" ${state.filterDifficulty === 'easy' ? 'selected' : ''}>Dễ (${diffCounts.easy})</option>
            <option value="medium" ${state.filterDifficulty === 'medium' ? 'selected' : ''}>Trung bình (${diffCounts.medium})</option>
            <option value="hard" ${state.filterDifficulty === 'hard' ? 'selected' : ''}>Khó (${diffCounts.hard})</option>
          </select>
        </div>
        <div style="font-size:12.5px; color:var(--text-muted); font-weight:600">
          Hiển thị ${filtered.length} câu • Đúng ${chCorrect}/${chDone} câu đã làm
        </div>
      </div>
    `;

    let bodyHtml = '';
    if (filtered.length === 0) {
      bodyHtml = `
        <div class="empty-state">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <h3>Không tìm thấy câu hỏi phù hợp</h3>
          <p>Hãy thử đổi bộ lọc hoặc xóa từ khóa tìm kiếm để xem đầy đủ câu hỏi trong chương.</p>
          <button class="btn btn-primary" id="clearFiltersBtn">Xem tất cả câu hỏi</button>
        </div>
      `;
    } else if (state.viewMode === 'focus') {
      const palItems = filtered
        .map((q, i) => {
          const ans = state.answers[q.id];
          let cls = 'pal-item';
          if (i === state.focusIndex) cls += ' current';
          else if (ans !== undefined) cls += ans === q.correct ? ' correct' : ' wrong';
          return `<button class="${cls}" data-focus-idx="${i}">${i + 1}</button>`;
        })
        .join('');

      const q = filtered[state.focusIndex];
      bodyHtml = `
        <div class="palette-card">
          <div class="palette-header">
            <span>Bảng câu hỏi (${state.focusIndex + 1}/${filtered.length})</span>
            <span style="font-weight:500; color:var(--text-muted)">Phím tắt: ← / → để chuyển câu</span>
          </div>
          <div class="palette-grid">${palItems}</div>
        </div>
        <div class="question-list">
          ${renderQuestionCard(q, state.focusIndex)}
        </div>
        <div class="focus-nav">
          <button class="btn" id="prevFocusBtn" ${state.focusIndex === 0 ? 'disabled' : ''}>← Câu trước</button>
          <span style="font-size:13px; color:var(--text-muted); font-weight:600">Câu ${state.focusIndex + 1} / ${filtered.length}</span>
          <button class="btn btn-primary" id="nextFocusBtn" ${state.focusIndex >= filtered.length - 1 ? 'disabled' : ''}>Câu tiếp theo →</button>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="question-list">
          ${filtered.map((q, i) => renderQuestionCard(q, i)).join('')}
        </div>
      `;
    }

    workspace.innerHTML = heroHtml + sectionHtml + filterHtml + bodyHtml;
    attachWorkspaceHandlers(workspace, filtered, false);
    renderMath(workspace);
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function renderExamWorkspace() {
    const workspace = document.getElementById('workspace');
    const toolbar = document.getElementById('practiceToolbar');
    if (toolbar) toolbar.style.display = 'none';

    const exam = state.exam;
    const answeredCount = Object.keys(exam.answers).length;
    const total = exam.questions.length;

    let topHtml = '';
    if (!exam.submitted) {
      topHtml = `
        <div class="exam-bar">
          <div>
            <div style="font-size:12px; opacity:0.85; font-weight:600; text-transform:uppercase; letter-spacing:0.05em">Chế độ Thi thử</div>
            <div style="font-size:18px; font-weight:800; margin-top:2px">${exam.title} (${answeredCount}/${total} câu đã chọn)</div>
          </div>
          <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap">
            <div class="exam-timer ${exam.remainingSec <= 120 ? 'urgent' : ''}" id="examTimerDisplay">${formatTime(exam.remainingSec)}</div>
            <button class="btn" style="background:#fff; color:#1e3a8a; border:none" id="submitExamBtn">Nộp bài</button>
            <button class="btn" style="background:rgba(255,255,255,0.16); color:#fff; border-color:rgba(255,255,255,0.28)" id="exitExamBtn">Thoát</button>
          </div>
        </div>
      `;
    } else {
      let correct = 0;
      const byChapter = {};
      const byDiff = { easy: { total: 0, correct: 0 }, medium: { total: 0, correct: 0 }, hard: { total: 0, correct: 0 } };
      for (const q of exam.questions) {
        if (!byChapter[q.chapter]) byChapter[q.chapter] = { total: 0, correct: 0 };
        byChapter[q.chapter].total++;
        const dk = getQuestionDifficulty(q);
        byDiff[dk].total++;
        if (exam.answers[q.id] === q.correct) {
          correct++;
          byChapter[q.chapter].correct++;
          byDiff[dk].correct++;
        }
      }
      const score10 = ((correct / Math.max(total, 1)) * 10).toFixed(2);
      const timeUsed = formatTime(exam.durationSec - exam.remainingSec);

      const breakdownHtml = Object.keys(byChapter)
        .map((chId) => {
          const ch = getChapterById(Number(chId));
          const b = byChapter[chId];
          return `
            <div class="breakdown-item">
              <div class="breakdown-title">${ch.shortTitle}: ${ch.title}</div>
              <div class="breakdown-val" style="color:${ch.color}">${b.correct} / ${b.total} câu đúng</div>
            </div>
          `;
        })
        .join('');

      const diffBreakdownHtml = ['easy', 'medium', 'hard']
        .filter((k) => byDiff[k].total > 0)
        .map((k) => {
          const dm = DIFF_META[k];
          const b = byDiff[k];
          return `
            <div class="breakdown-item">
              <div class="breakdown-title">Mức độ: ${dm.label}</div>
              <div class="breakdown-val" style="color:${dm.color}">${b.correct} / ${b.total} câu đúng</div>
            </div>
          `;
        })
        .join('');

      topHtml = `
        <div class="exam-result-card">
          <div class="result-hero">
            <div>
              <div style="font-size:12px; font-weight:700; text-transform:uppercase; color:var(--text-muted); letter-spacing:0.05em">Kết quả bài thi thử</div>
              <div class="result-score-big">${score10} / 10 điểm</div>
              <div style="font-size:14px; color:var(--text-secondary); margin-top:4px">
                Trả lời đúng <strong>${correct}/${total}</strong> câu • Thời gian làm bài: <strong>${timeUsed}</strong>
              </div>
            </div>
            <div style="display:flex; gap:8px; flex-wrap:wrap">
              <button class="btn btn-primary" id="newExamAgainBtn">Tạo đề mới</button>
              <button class="btn" id="exitExamBtn">Quay về ôn tập</button>
            </div>
          </div>
          <div class="result-breakdown">${breakdownHtml}</div>
          <div class="result-diff-breakdown">${diffBreakdownHtml}</div>
        </div>
      `;
    }

    const palItems = exam.questions
      .map((q, i) => {
        const ans = exam.answers[q.id];
        let cls = 'pal-item';
        if (exam.submitted) {
          if (ans === q.correct) cls += ' correct';
          else cls += ' wrong';
        } else if (ans !== undefined) {
          cls += ' answered';
        }
        return `<button class="${cls}" data-scroll-qid="${q.id}">${i + 1}</button>`;
      })
      .join('');

    const paletteHtml = `
      <div class="palette-card">
        <div class="palette-header">
          <span>Danh sách câu hỏi đề thi (${total} câu)</span>
          <span style="font-weight:500; color:var(--text-muted)">Bấm số để nhảy nhanh tới câu</span>
        </div>
        <div class="palette-grid">${palItems}</div>
      </div>
    `;

    const questionsHtml = `
      <div class="question-list">
        ${exam.questions
          .map((q, i) => renderQuestionCard(q, i, { isExam: true, examSubmitted: exam.submitted }))
          .join('')}
      </div>
    `;

    workspace.innerHTML = topHtml + paletteHtml + questionsHtml;
    attachWorkspaceHandlers(workspace, exam.questions, true);
    renderMath(workspace);
  }

  function attachWorkspaceHandlers(workspace, visibleQuestions, isExam) {
    // View switcher
    workspace.querySelectorAll('[data-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.viewMode = btn.dataset.view;
        state.focusIndex = 0;
        saveState();
        renderPracticeWorkspace();
      });
    });

    // Section filter chips
    workspace.querySelectorAll('[data-section]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeSection = btn.dataset.section;
        state.focusIndex = 0;
        renderPracticeWorkspace();
      });
    });

    // Status filter pills
    workspace.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.filterStatus = btn.dataset.filter;
        state.focusIndex = 0;
        renderPracticeWorkspace();
      });
    });

    // Difficulty filter select
    const diffSelect = document.getElementById('difficultyFilterSelect');
    if (diffSelect) {
      diffSelect.addEventListener('change', (e) => {
        state.filterDifficulty = e.target.value;
        state.focusIndex = 0;
        renderPracticeWorkspace();
      });
    }

    // Clear filters button
    const clearBtn = document.getElementById('clearFiltersBtn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.activeSection = 'all';
        state.filterStatus = 'all';
        state.filterDifficulty = 'all';
        state.searchQuery = '';
        document.getElementById('searchInput').value = '';
        renderPracticeWorkspace();
      });
    }

    // Focus palette jump
    workspace.querySelectorAll('[data-focus-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.focusIndex = Number(btn.dataset.focusIdx);
        renderPracticeWorkspace();
      });
    });

    const prevBtn = document.getElementById('prevFocusBtn');
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (state.focusIndex > 0) {
          state.focusIndex--;
          renderPracticeWorkspace();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }

    const nextBtn = document.getElementById('nextFocusBtn');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (state.focusIndex < visibleQuestions.length - 1) {
          state.focusIndex++;
          renderPracticeWorkspace();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }

    // Exam palette scroll
    workspace.querySelectorAll('[data-scroll-qid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const el = document.getElementById(`card-${btn.dataset.scrollQid}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });

    // Option clicks
    workspace.querySelectorAll('.option-btn[data-qid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        const optIdx = Number(btn.dataset.opt);
        if (isExam) {
          if (state.exam.submitted) return;
          state.exam.answers[qid] = optIdx;
          renderExamWorkspace();
        } else {
          state.answers[qid] = optIdx;
          state.openExplanations[qid] = true;
          saveState();
          renderSidebar();
          rerenderSingleCard(qid, visibleQuestions);
        }
      });
    });

    // Toggle explanation
    workspace.querySelectorAll('[data-toggle-exp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.toggleExp;
        const hasAnswered = state.answers[qid] !== undefined;
        if (state.revealAll) {
          state.revealAll = false;
          state.openExplanations[qid] = false;
          renderPracticeWorkspace();
          return;
        }
        if (hasAnswered && state.openExplanations[qid] === undefined) {
          state.openExplanations[qid] = false;
        } else {
          state.openExplanations[qid] = !state.openExplanations[qid];
        }
        rerenderSingleCard(qid, visibleQuestions);
      });
    });

    // Retry single question
    workspace.querySelectorAll('[data-retry]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.retry;
        delete state.answers[qid];
        delete state.openExplanations[qid];
        saveState();
        renderSidebar();
        rerenderSingleCard(qid, visibleQuestions);
      });
    });

    // Bookmark toggle
    workspace.querySelectorAll('[data-bookmark]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.bookmark;
        if (state.bookmarks[qid]) delete state.bookmarks[qid];
        else state.bookmarks[qid] = true;
        saveState();
        renderSidebar();
        if (isExam) {
          renderExamWorkspace();
        } else {
          rerenderSingleCard(qid, visibleQuestions);
        }
      });
    });

    // Exam controls
    const submitExamBtn = document.getElementById('submitExamBtn');
    if (submitExamBtn) {
      submitExamBtn.addEventListener('click', () => {
        const unanswered = state.exam.questions.length - Object.keys(state.exam.answers).length;
        const msg =
          unanswered > 0
            ? `Bạn còn ${unanswered} câu chưa chọn đáp án. Bạn vẫn muốn nộp bài ngay bây giờ?`
            : 'Bạn đã hoàn thành tất cả câu hỏi. Nộp bài để xem điểm và giải thích chi tiết?';
        if (confirm(msg)) {
          submitExam();
        }
      });
    }

    const exitExamBtn = document.getElementById('exitExamBtn');
    if (exitExamBtn) {
      exitExamBtn.addEventListener('click', () => {
        if (!state.exam.submitted && !confirm('Thoát bài thi thử hiện tại?')) return;
        stopExam();
        renderAll();
      });
    }

    const newExamAgainBtn = document.getElementById('newExamAgainBtn');
    if (newExamAgainBtn) {
      newExamAgainBtn.addEventListener('click', () => {
        document.getElementById('examModal').classList.add('open');
      });
    }
  }

  // Re-render only the interacted question card in List mode so scroll position stays rock-solid
  function rerenderSingleCard(qid, visibleQuestions) {
    if (state.viewMode === 'focus') {
      renderPracticeWorkspace();
      return;
    }
    const idx = visibleQuestions.findIndex((q) => q.id === qid);
    const oldEl = document.getElementById(`card-${qid}`);
    if (idx === -1 || !oldEl) {
      renderPracticeWorkspace();
      return;
    }
    const wrapper = document.createElement('div');
    wrapper.innerHTML = renderQuestionCard(visibleQuestions[idx], idx).trim();
    const newEl = wrapper.firstElementChild;
    oldEl.replaceWith(newEl);

    // Update filter counts bar smoothly without losing scroll
    updateFilterCountsText();
    attachCardHandlers(newEl, visibleQuestions);
    renderMath(newEl);
  }

  function attachCardHandlers(cardEl, visibleQuestions) {
    cardEl.querySelectorAll('.option-btn[data-qid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.qid;
        const optIdx = Number(btn.dataset.opt);
        state.answers[qid] = optIdx;
        state.openExplanations[qid] = true;
        saveState();
        renderSidebar();
        rerenderSingleCard(qid, visibleQuestions);
      });
    });

    cardEl.querySelectorAll('[data-toggle-exp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.toggleExp;
        if (state.revealAll) {
          state.revealAll = false;
          state.openExplanations[qid] = false;
          renderPracticeWorkspace();
          return;
        }
        state.openExplanations[qid] = !state.openExplanations[qid];
        rerenderSingleCard(qid, visibleQuestions);
      });
    });

    cardEl.querySelectorAll('[data-retry]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.retry;
        delete state.answers[qid];
        delete state.openExplanations[qid];
        saveState();
        renderSidebar();
        rerenderSingleCard(qid, visibleQuestions);
      });
    });

    cardEl.querySelectorAll('[data-bookmark]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const qid = btn.dataset.bookmark;
        if (state.bookmarks[qid]) delete state.bookmarks[qid];
        else state.bookmarks[qid] = true;
        saveState();
        renderSidebar();
        rerenderSingleCard(qid, visibleQuestions);
      });
    });
  }

  function updateFilterCountsText() {
    let chapterPool =
      state.activeChapter === 0
        ? allQuestions
        : allQuestions.filter((q) => q.chapter === state.activeChapter);
    if (state.activeChapter !== 0 && state.activeSection !== 'all') {
      chapterPool = chapterPool.filter((q) => q.section === state.activeSection);
    }
    const chDone = chapterPool.filter((q) => state.answers[q.id] !== undefined).length;
    const chCorrect = chapterPool.filter((q) => state.answers[q.id] === q.correct).length;
    const chWrong = chDone - chCorrect;
    const chBookmarked = chapterPool.filter((q) => state.bookmarks[q.id]).length;
    const diffCounts = { easy: 0, medium: 0, hard: 0 };
    for (const q of chapterPool) diffCounts[getQuestionDifficulty(q)]++;

    const pillAll = document.querySelector('[data-filter="all"]');
    const pillUn = document.querySelector('[data-filter="unanswered"]');
    const pillWrong = document.querySelector('[data-filter="wrong"]');
    const pillBm = document.querySelector('[data-filter="bookmarked"]');

    if (pillAll) pillAll.textContent = `Tất cả (${chapterPool.length})`;
    if (pillUn) pillUn.textContent = `Chưa làm (${chapterPool.length - chDone})`;
    if (pillWrong) pillWrong.textContent = `Làm sai (${chWrong})`;
    if (pillBm) pillBm.textContent = `Đã đánh dấu ★ (${chBookmarked})`;
  }

  function shuffleArray(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function pickBalancedExam(pool, chaptersList, targetCount, difficultyMode) {
    if (targetCount >= pool.length) {
      return shuffleArray(pool);
    }
    if (difficultyMode === 'random') {
      return shuffleArray(pool).slice(0, targetCount);
    }
    if (difficultyMode === 'hard') {
      const hard = shuffleArray(pool.filter((q) => getQuestionDifficulty(q) === 'hard'));
      const med = shuffleArray(pool.filter((q) => getQuestionDifficulty(q) === 'medium'));
      const easy = shuffleArray(pool.filter((q) => getQuestionDifficulty(q) === 'easy'));
      return shuffleArray([...hard, ...med, ...easy].slice(0, targetCount));
    }

    // Stratified balanced selection by chapter and Easy (35%) / Medium (40%) / Hard (25%)
    const quotas = {};
    const sortedCh = chaptersList.slice().sort((a, b) => a - b);
    if (targetCount === 40 && sortedCh.join(',') === '1,2,4') {
      quotas[1] = 18;
      quotas[2] = 12;
      quotas[4] = 10;
    } else {
      let assigned = 0;
      for (const chId of chaptersList) {
        const chSize = pool.filter((q) => q.chapter === chId).length;
        const quota = Math.min(chSize, Math.floor((targetCount * chSize) / pool.length));
        quotas[chId] = quota;
        assigned += quota;
      }
      // Distribute remainder across chapters with spare capacity
      let idx = 0;
      while (assigned < targetCount) {
        const chId = chaptersList[idx % chaptersList.length];
        const chSize = pool.filter((q) => q.chapter === chId).length;
        if ((quotas[chId] || 0) < chSize) {
          quotas[chId] = (quotas[chId] || 0) + 1;
          assigned++;
        }
        idx++;
        if (idx > targetCount * 10) break;
      }
    }

    const picked = [];
    for (const chId of chaptersList) {
      const chQuota = quotas[chId] || 0;
      if (chQuota <= 0) continue;
      const chPool = pool.filter((q) => q.chapter === chId);
      const buckets = {
        easy: shuffleArray(chPool.filter((q) => getQuestionDifficulty(q) === 'easy')),
        medium: shuffleArray(chPool.filter((q) => getQuestionDifficulty(q) === 'medium')),
        hard: shuffleArray(chPool.filter((q) => getQuestionDifficulty(q) === 'hard')),
      };

      const wantEasy = Math.round(chQuota * 0.35);
      const wantHard = Math.round(chQuota * 0.25);
      const wantMed = Math.max(0, chQuota - wantEasy - wantHard);

      const chChosen = [];
      const chosenIds = new Set();
      const takeFrom = (arr, n) => {
        for (const item of arr) {
          if (n <= 0) break;
          if (!chosenIds.has(item.id)) {
            chChosen.push(item);
            chosenIds.add(item.id);
            n--;
          }
        }
      };

      takeFrom(buckets.easy, wantEasy);
      takeFrom(buckets.medium, wantMed);
      takeFrom(buckets.hard, wantHard);

      if (chChosen.length < chQuota) {
        takeFrom(shuffleArray(chPool), chQuota - chChosen.length);
      }
      picked.push(...chChosen);
    }

    return shuffleArray(picked);
  }

  function startExam(scope, count, minutes, difficultyMode = 'balanced') {
    stopExam();
    const chaptersList =
      scope === 'all'
        ? chapters.map((c) => c.id)
        : scope.includes(',')
          ? scope.split(',').map((s) => Number(s.trim()))
          : [Number(scope)];

    const rawPool = allQuestions.filter((q) => chaptersList.includes(q.chapter));
    const targetCount = Math.min(count, rawPool.length);
    const pool = pickBalancedExam(rawPool, chaptersList, targetCount, difficultyMode);

    let title = 'Đề thi tổng hợp IT4172';
    if (scope === '1,2,4') {
      title = 'Đề thi Chương 1, 2 & 4 (IT4172)';
    } else if (chaptersList.length === 1) {
      const ch = getChapterById(chaptersList[0]);
      if (ch) title = `Đề thi ${ch.shortTitle}: ${ch.title}`;
    }

    const durationSec = minutes * 60;
    state.exam = {
      title,
      questions: pool,
      answers: {},
      durationSec,
      remainingSec: durationSec,
      submitted: false,
      timerId: null,
    };

    state.exam.timerId = setInterval(() => {
      if (!state.exam || state.exam.submitted) return;
      state.exam.remainingSec--;
      const timerEl = document.getElementById('examTimerDisplay');
      if (timerEl) {
        timerEl.textContent = formatTime(Math.max(0, state.exam.remainingSec));
        if (state.exam.remainingSec <= 120) timerEl.classList.add('urgent');
      }
      if (state.exam.remainingSec <= 0) {
        submitExam();
      }
    }, 1000);

    closeMobileSidebar();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function submitExam() {
    if (!state.exam || state.exam.submitted) return;
    if (state.exam.timerId) {
      clearInterval(state.exam.timerId);
      state.exam.timerId = null;
    }
    state.exam.submitted = true;

    // Also sync exam answers into main progress so user can review wrong answers later
    for (const q of state.exam.questions) {
      const chosen = state.exam.answers[q.id];
      if (chosen !== undefined) {
        state.answers[q.id] = chosen;
      }
    }
    saveState();
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function stopExam() {
    if (state.exam && state.exam.timerId) {
      clearInterval(state.exam.timerId);
    }
    state.exam = null;
  }

  function renderAll() {
    renderSidebar();
    if (state.exam) renderExamWorkspace();
    else renderPracticeWorkspace();
  }

  function closeMobileSidebar() {
    document.getElementById('sidebar').classList.remove('open');
    document.getElementById('sidebarOverlay').classList.remove('open');
  }

  function bindGlobalEvents() {
    // Theme toggle
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      applyTheme();
      saveState();
    });

    // Mobile sidebar
    document.getElementById('mobileMenuBtn').addEventListener('click', () => {
      document.getElementById('sidebar').classList.add('open');
      document.getElementById('sidebarOverlay').classList.add('open');
    });
    document.getElementById('sidebarOverlay').addEventListener('click', closeMobileSidebar);

    // Search
    document.getElementById('searchInput').addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      state.focusIndex = 0;
      if (!state.exam) renderPracticeWorkspace();
    });

    // Reveal all toggle
    document.getElementById('revealAllBtn').addEventListener('click', () => {
      state.revealAll = !state.revealAll;
      renderPracticeWorkspace();
    });

    // Shuffle button
    document.getElementById('shuffleBtn').addEventListener('click', () => {
      state.shuffledOrder = shuffleArray(allQuestions.map((q) => q.id));
      state.focusIndex = 0;
      renderPracticeWorkspace();
    });

    // Reset progress
    document.getElementById('resetProgressBtn').addEventListener('click', () => {
      const ch = state.activeChapter === 0 ? null : getChapterById(state.activeChapter);
      const label = ch ? `${ch.shortTitle}: ${ch.title}` : 'TOÀN BỘ 4 chương';
      if (!confirm(`Xóa lịch sử chọn đáp án của ${label} để làm lại từ đầu?`)) return;

      const targets =
        state.activeChapter === 0
          ? allQuestions
          : allQuestions.filter((q) => q.chapter === state.activeChapter);

      for (const q of targets) {
        delete state.answers[q.id];
        delete state.openExplanations[q.id];
      }
      state.revealAll = false;
      saveState();
      renderAll();
    });

    // Exam modal
    const modal = document.getElementById('examModal');
    document.getElementById('openExamModalBtn').addEventListener('click', () => {
      const scopeEl = document.getElementById('examScope');
      scopeEl.value = state.activeChapter === 0 ? '1,2,4' : String(state.activeChapter);
      modal.classList.add('open');
    });
    document.getElementById('quickExam40Btn').addEventListener('click', () => {
      modal.classList.remove('open');
      startExam('1,2,4', 40, 45, 'balanced');
    });
    document.getElementById('closeExamModalBtn').addEventListener('click', () => {
      modal.classList.remove('open');
    });
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
    document.getElementById('startExamBtn').addEventListener('click', () => {
      const scope = document.getElementById('examScope').value;
      const count = Number(document.getElementById('examCount').value);
      const minutes = Number(document.getElementById('examTime').value);
      const difficultyMode = document.getElementById('examDifficulty').value;
      modal.classList.remove('open');
      startExam(scope, count, minutes, difficultyMode);
    });

    // Keyboard navigation in Focus Mode
    document.addEventListener('keydown', (e) => {
      if (state.exam || state.viewMode !== 'focus') return;
      if (document.activeElement && ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
      const filtered = getFilteredQuestions();
      if (e.key === 'ArrowRight' && state.focusIndex < filtered.length - 1) {
        state.focusIndex++;
        renderPracticeWorkspace();
      } else if (e.key === 'ArrowLeft' && state.focusIndex > 0) {
        state.focusIndex--;
        renderPracticeWorkspace();
      }
    });
  }

  function init() {
    loadPersistedState();
    applyTheme();
    bindGlobalEvents();
    renderAll();

    // Ensure KaTeX renders once deferred script finishes loading
    window.addEventListener('load', () => {
      renderMath(document.getElementById('workspace'));
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
