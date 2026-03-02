// ============================================================
// Number Sense UIL Practice – App Logic
// ============================================================

(function () {
  'use strict';

  // ── DOM refs ──
  const tabBar          = document.getElementById('tab-bar');
  const mixedScreen     = document.getElementById('mixed-screen');
  const homeScreen      = document.getElementById('home-screen');
  const practiceScreen  = document.getElementById('practice-screen');
  const topicTree       = document.getElementById('topic-tree');
  const topicFilters    = document.getElementById('topic-filters');
  const categoryTitle   = document.getElementById('category-title');
  const scoreEl         = document.getElementById('score');
  const totalEl         = document.getElementById('total');
  const timerNum        = document.getElementById('timer-num');
  const timerArc        = document.getElementById('timer-arc');
  const timerRing       = document.getElementById('timer-ring');
  const problemText     = document.getElementById('problem-text');
  const answerInput     = document.getElementById('answer-input');
  const submitBtn       = document.getElementById('submit-btn');
  const skipBtn         = document.getElementById('skip-btn');
  const feedbackCard    = document.getElementById('feedback-card');
  const feedbackMsg     = document.getElementById('feedback-msg');
  const feedbackQuestion= document.getElementById('feedback-question');
  const trickText       = document.getElementById('trick-text');
  const nextBtn         = document.getElementById('next-btn');
  const backBtn         = document.getElementById('back-btn');
  const startMixedBtn   = document.getElementById('start-mixed-btn');
  const tabBtns         = document.querySelectorAll('.tab-btn');

  // ── State ──
  let activeCategory    = null;
  let shuffledProblems  = [];
  let problemIndex      = 0;
  let score             = 0;
  let total             = 0;
  let timerInterval     = null;
  let timeLeft          = 20;
  let isMixedMode       = false;
  let allProblems       = [];
  let activeTab         = 'mixed';
  let currentTopicId    = null;

  const TIMER_DURATION  = 20;
  const CIRCUMFERENCE   = 327; // 2π × 52

  // ── Per-topic stats (session) ──
  const topicStats = {};
  TOPICS.forEach(t => { topicStats[t.id] = { correct: 0, total: 0 }; });

  // ── Enabled topics (all on by default) ──
  const enabledTopics = new Set(TOPICS.map(t => t.id));

  // ── Build flat problem pool (respects enabledTopics) ──
  function buildAllProblems() {
    allProblems = [];
    TOPICS.forEach(topic => {
      if (!enabledTopics.has(topic.id)) return;
      topic.subtopics.forEach(sub => {
        sub.categories.forEach(cat => {
          cat.problems.forEach(prob => {
            allProblems.push({ prob, cat, topicName: topic.name, topicId: topic.id });
          });
        });
      });
    });
  }

  // ── Build mixed screen: topic checkboxes + session stats ──
  function buildMixedScreen() {
    topicFilters.innerHTML = '';
    TOPICS.forEach(topic => {
      const st = topicStats[topic.id];
      let statsHtml;
      if (st.total === 0) {
        statsHtml = '<span class="tf-stats muted">—</span>';
      } else {
        const pct = st.correct / st.total;
        const cls = pct >= 0.8 ? 'good' : pct >= 0.5 ? 'ok' : 'bad';
        statsHtml = `<span class="tf-stats ${cls}">${st.correct}/${st.total}</span>`;
      }

      const row = document.createElement('label');
      row.className = 'topic-filter-row';
      row.innerHTML = `
        <input type="checkbox" class="topic-check" data-id="${topic.id}"${enabledTopics.has(topic.id) ? ' checked' : ''}>
        <span class="tf-num">${topic.id}</span>
        <span class="tf-name">${topic.name}</span>
        ${statsHtml}
      `;
      topicFilters.appendChild(row);
    });

    topicFilters.querySelectorAll('.topic-check').forEach(cb => {
      cb.addEventListener('change', () => {
        if (cb.checked) enabledTopics.add(cb.dataset.id);
        else enabledTopics.delete(cb.dataset.id);
      });
    });
  }

  // ── Tab switching ──
  function switchTab(tab) {
    activeTab = tab;
    tabBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tab));
    mixedScreen.classList.toggle('active', tab === 'mixed');
    homeScreen.classList.toggle('active', tab === 'topics');
  }
  tabBtns.forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));

  // ── Select All / None ──
  document.getElementById('select-all-btn').addEventListener('click', () => {
    TOPICS.forEach(t => enabledTopics.add(t.id));
    buildMixedScreen();
  });
  document.getElementById('select-none-btn').addEventListener('click', () => {
    enabledTopics.clear();
    buildMixedScreen();
  });

  // ── Build topic tree (Topic Browser tab) ──
  function buildTree() {
    topicTree.innerHTML = '';
    TOPICS.forEach(topic => {
      const section = document.createElement('div');
      section.className = 'topic-section';

      const header = document.createElement('div');
      header.className = 'topic-header';
      header.innerHTML = `
        <span class="topic-num">${topic.id}</span>
        <span class="topic-name">${topic.name}</span>
        <span class="topic-chevron">&#9654;</span>
      `;
      section.appendChild(header);

      const subtopicList = document.createElement('div');
      subtopicList.className = 'subtopic-list';

      topic.subtopics.forEach(sub => {
        const subSection = document.createElement('div');
        subSection.className = 'subtopic-section';

        const subHeader = document.createElement('div');
        subHeader.className = 'subtopic-header';
        subHeader.innerHTML = `
          <span class="subtopic-num">${sub.id}</span>
          <span class="subtopic-name">${sub.name}</span>
          <span class="subtopic-chevron">&#9654;</span>
        `;
        subSection.appendChild(subHeader);

        const catList = document.createElement('div');
        catList.className = 'category-list';

        sub.categories.forEach(cat => {
          const btn = document.createElement('button');
          btn.className = 'category-btn';
          btn.innerHTML = `
            <span class="cat-num">${cat.id}</span>
            <span class="cat-name">${cat.name}</span>
            <span class="cat-count">${cat.problems.length} problems</span>
          `;
          btn.addEventListener('click', () => startPractice(cat));
          catList.appendChild(btn);
        });

        subSection.appendChild(catList);
        subtopicList.appendChild(subSection);

        subHeader.addEventListener('click', () => {
          const open = catList.classList.toggle('open');
          subHeader.classList.toggle('open', open);
        });
      });

      section.appendChild(subtopicList);
      topicTree.appendChild(section);

      header.addEventListener('click', () => {
        const open = subtopicList.classList.toggle('open');
        header.classList.toggle('open', open);
      });
    });
  }

  // ── Shuffle ──
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ── Start category practice (Topic Browser) ──
  function startPractice(cat) {
    isMixedMode = false;
    activeCategory = cat;
    shuffledProblems = shuffle(cat.problems);
    problemIndex = 0;
    score = 0;
    total = 0;
    currentTopicId = null;

    categoryTitle.textContent = `${cat.id} – ${cat.name}`;
    scoreEl.textContent = '0';
    totalEl.textContent = '0';

    tabBar.style.display = 'none';
    homeScreen.classList.remove('active');
    practiceScreen.classList.add('active');
    loadProblem();
  }

  // ── Start mixed practice ──
  function startMixedPractice() {
    buildAllProblems();
    if (allProblems.length === 0) return;

    isMixedMode = true;
    score = 0;
    total = 0;
    scoreEl.textContent = '0';
    totalEl.textContent = '0';

    tabBar.style.display = 'none';
    mixedScreen.classList.remove('active');
    practiceScreen.classList.add('active');
    loadProblem();
  }

  // ── Load problem ──
  function loadProblem() {
    if (isMixedMode) {
      const item = allProblems[Math.floor(Math.random() * allProblems.length)];
      activeCategory = item.cat;
      shuffledProblems = [item.prob];
      problemIndex = 0;
      currentTopicId = item.topicId;
      categoryTitle.textContent = `Unit ${item.topicId}: ${item.topicName}  ›  ${item.cat.id} – ${item.cat.name}`;
    } else {
      if (problemIndex >= shuffledProblems.length) {
        shuffledProblems = shuffle(activeCategory.problems);
        problemIndex = 0;
      }
    }

    const prob = shuffledProblems[problemIndex];
    problemText.textContent = prob.q;
    answerInput.value = '';

    feedbackCard.className = 'hidden';
    document.getElementById('problem-card').style.display = '';
    answerInput.disabled = false;
    answerInput.focus();
    startTimer();
  }

  // ── Timer ──
  function startTimer() {
    clearInterval(timerInterval);
    timeLeft = TIMER_DURATION;
    updateTimerDisplay();
    timerRing.className = '';

    timerInterval = setInterval(() => {
      timeLeft--;
      updateTimerDisplay();
      if (timeLeft <= 5) timerRing.className = 'timer-danger';
      else if (timeLeft <= 10) timerRing.className = 'timer-warn';
      if (timeLeft <= 0) { clearInterval(timerInterval); showFeedback('timeout'); }
    }, 1000);
  }

  function updateTimerDisplay() {
    timerNum.textContent = timeLeft;
    timerArc.style.strokeDashoffset = CIRCUMFERENCE * (1 - timeLeft / TIMER_DURATION);
  }

  function stopTimer() { clearInterval(timerInterval); }

  // ── Check answer ──
  function checkAnswer() {
    stopTimer();
    const raw = answerInput.value.trim();
    const prob = shuffledProblems[problemIndex];
    const norm = v => String(v).replace(/\s/g, '').toLowerCase();
    showFeedback(norm(raw) === norm(prob.a) ? 'correct' : 'wrong');
  }

  // ── Show feedback ──
  function showFeedback(type) {
    const prob = shuffledProblems[problemIndex];

    total++;
    totalEl.textContent = total;

    // Track per-topic stats
    if (isMixedMode && currentTopicId) {
      topicStats[currentTopicId].total++;
      if (type === 'correct') topicStats[currentTopicId].correct++;
    }

    if (type === 'correct') {
      score++;
      scoreEl.textContent = score;
      feedbackMsg.textContent = 'Correct!';
    } else if (type === 'wrong') {
      feedbackMsg.textContent = `Wrong — answer: ${prob.a}`;
    } else {
      feedbackMsg.textContent = `Time's up — answer: ${prob.a}`;
    }

    // Show the question so the user remembers what was asked
    feedbackQuestion.textContent = prob.q;

    trickText.innerHTML = activeCategory.trick;

    document.getElementById('problem-card').style.display = 'none';
    feedbackCard.className = type;
  }

  // ── Next problem ──
  function nextProblem() {
    if (!isMixedMode) problemIndex++;
    loadProblem();
  }

  // ── Back button ──
  backBtn.addEventListener('click', () => {
    stopTimer();
    practiceScreen.classList.remove('active');
    tabBar.style.display = '';
    if (isMixedMode) {
      buildMixedScreen(); // refresh stats
      mixedScreen.classList.add('active');
    } else {
      homeScreen.classList.add('active');
    }
  });

  // ── Event listeners ──
  submitBtn.addEventListener('click', checkAnswer);
  answerInput.addEventListener('keydown', e => { if (e.key === 'Enter') checkAnswer(); });
  skipBtn.addEventListener('click', () => { stopTimer(); showFeedback('timeout'); });
  nextBtn.addEventListener('click', nextProblem);
  startMixedBtn.addEventListener('click', startMixedPractice);

  // ── Init ──
  buildAllProblems();
  buildMixedScreen();
  buildTree();
})();
