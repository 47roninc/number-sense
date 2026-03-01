// ============================================================
// Number Sense UIL Practice – App Logic
// ============================================================

(function () {
  'use strict';

  // ── DOM refs ──
  const homeScreen    = document.getElementById('home-screen');
  const practiceScreen= document.getElementById('practice-screen');
  const topicTree     = document.getElementById('topic-tree');
  const categoryTitle = document.getElementById('category-title');
  const scoreEl       = document.getElementById('score');
  const totalEl       = document.getElementById('total');
  const timerNum      = document.getElementById('timer-num');
  const timerArc      = document.getElementById('timer-arc');
  const timerRing     = document.getElementById('timer-ring');
  const problemText   = document.getElementById('problem-text');
  const answerInput   = document.getElementById('answer-input');
  const submitBtn     = document.getElementById('submit-btn');
  const skipBtn       = document.getElementById('skip-btn');
  const feedbackCard  = document.getElementById('feedback-card');
  const feedbackMsg   = document.getElementById('feedback-msg');
  const trickText     = document.getElementById('trick-text');
  const nextBtn       = document.getElementById('next-btn');
  const backBtn       = document.getElementById('back-btn');

  // ── State ──
  let activeCategory = null;   // { id, name, trick, problems }
  let shuffledProblems = [];
  let problemIndex = 0;
  let score = 0;
  let total = 0;
  let timerInterval = null;
  let timeLeft = 20;
  const TIMER_DURATION = 20;
  const CIRCUMFERENCE = 327; // matches CSS stroke-dasharray (≈ 2π × 52)

  // ── Build topic tree ──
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

  // ── Shuffle helper ──
  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // ── Start Practice ──
  function startPractice(cat) {
    activeCategory = cat;
    shuffledProblems = shuffle(cat.problems);
    problemIndex = 0;
    score = 0;
    total = 0;

    categoryTitle.textContent = `${cat.id} – ${cat.name}`;
    scoreEl.textContent = '0';
    totalEl.textContent = '0';

    homeScreen.classList.remove('active');
    practiceScreen.classList.add('active');

    loadProblem();
  }

  // ── Load Problem ──
  function loadProblem() {
    if (problemIndex >= shuffledProblems.length) {
      // Wrap around (infinite practice)
      shuffledProblems = shuffle(activeCategory.problems);
      problemIndex = 0;
    }

    const prob = shuffledProblems[problemIndex];
    problemText.textContent = prob.q;
    answerInput.value = '';

    feedbackCard.classList.add('hidden');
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

      if (timeLeft <= 5 && timeLeft > 0) timerRing.className = 'timer-danger';
      else if (timeLeft <= 10) timerRing.className = 'timer-warn';

      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        showFeedback('timeout', null);
      }
    }, 1000);
  }

  function updateTimerDisplay() {
    timerNum.textContent = timeLeft;
    const fraction = timeLeft / TIMER_DURATION;
    const offset = CIRCUMFERENCE * (1 - fraction);
    timerArc.style.strokeDashoffset = offset;
  }

  function stopTimer() {
    clearInterval(timerInterval);
  }

  // ── Check Answer ──
  function checkAnswer() {
    stopTimer();
    const raw = answerInput.value.trim();
    const prob = shuffledProblems[problemIndex];

    // Normalize answers: strip spaces, handle fractions
    const normalize = (v) => String(v).replace(/\s/g, '').toLowerCase();

    const isCorrect = normalize(raw) === normalize(prob.a);
    showFeedback(isCorrect ? 'correct' : 'wrong', prob.a);
  }

  // ── Show Feedback ──
  function showFeedback(type, correctAnswer) {
    total++;
    totalEl.textContent = total;

    const prob = shuffledProblems[problemIndex];

    if (type === 'correct') {
      score++;
      scoreEl.textContent = score;
      feedbackMsg.textContent = 'Correct! 🎉';
    } else if (type === 'wrong') {
      feedbackMsg.textContent = `Wrong. Correct answer: ${prob.a}`;
    } else {
      feedbackMsg.textContent = `Time's up! Answer: ${prob.a}`;
    }

    trickText.innerHTML = activeCategory.trick;

    document.getElementById('problem-card').style.display = 'none';
    feedbackCard.classList.remove('hidden');
    feedbackCard.className = type; // correct / wrong / timeout
  }

  // ── Next Problem ──
  function nextProblem() {
    problemIndex++;
    loadProblem();
  }

  // ── Event Listeners ──
  submitBtn.addEventListener('click', checkAnswer);
  answerInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') checkAnswer();
  });
  skipBtn.addEventListener('click', () => {
    stopTimer();
    showFeedback('timeout', null);
  });
  nextBtn.addEventListener('click', nextProblem);
  backBtn.addEventListener('click', () => {
    stopTimer();
    practiceScreen.classList.remove('active');
    homeScreen.classList.add('active');
  });

  // ── Init ──
  buildTree();
})();
