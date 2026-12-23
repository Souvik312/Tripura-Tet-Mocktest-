/*
 * Tripura TET Mocktest — Client-Side Application Logic
 * No backend, no database, no login, no personal data storage.
 */

(function () {
  "use strict";

  const OPTION_LETTERS = ["A", "B", "C", "D"];
  const MINUTES_PER_QUESTION = 1;

  // Application State (stored only in memory)
  const state = {
    currentView: "home",
    activeQuestions: [],
    activeTitle: "Paper I Mock Test",
    currentIndex: 0,
    userAnswers: {},
    timerId: null,
    secondsRemaining: 0
  };

  // DOM Elements
  const views = document.querySelectorAll(".view");
  const navLinks = document.querySelectorAll(".nav-link");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  const searchStatus = document.getElementById("searchStatus");
  const categoriesGrid = document.getElementById("categoriesGrid");
  const startFullTestBtn = document.getElementById("startFullTestBtn");

  const testTitle = document.getElementById("test-title");
  const testSubtitle = document.getElementById("testSubtitle");
  const timerBox = document.querySelector(".timer-box");
  const timerDisplay = document.getElementById("timerDisplay");
  const progressText = document.getElementById("progressText");
  const answeredCountText = document.getElementById("answeredCountText");
  const progressBar = document.getElementById("progressBar");

  const questionCategoryBadge = document.getElementById("questionCategoryBadge");
  const questionNumberLabel = document.getElementById("questionNumberLabel");
  const questionText = document.getElementById("questionText");
  const optionsContainer = document.getElementById("optionsContainer");

  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const submitTestBtn = document.getElementById("submitTestBtn");
  const questionPalette = document.getElementById("questionPalette");

  const scoreValue = document.getElementById("scoreValue");
  const percentageValue = document.getElementById("percentageValue");
  const correctCountValue = document.getElementById("correctCountValue");
  const wrongCountValue = document.getElementById("wrongCountValue");
  const reviewContainer = document.getElementById("reviewContainer");
  const retakeTestBtn = document.getElementById("retakeTestBtn");
  const backHomeBtn = document.getElementById("backHomeBtn");

  const submitModal = document.getElementById("submitModal");
  const modalMessage = document.getElementById("modalMessage");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const cancelSubmitBtn = document.getElementById("cancelSubmitBtn");
  const confirmSubmitBtn = document.getElementById("confirmSubmitBtn");

  // Navigation Helper
  function switchView(viewName) {
    state.currentView = viewName;

    views.forEach((v) => {
      v.classList.toggle("active", v.id === `view-${viewName}`);
    });

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.view === viewName);
    });

    // Close mobile menu after navigating
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Render Subject Categories on Homepage
  function renderCategories(filterText = "") {
    const query = filterText.trim().toLowerCase();

    const filtered = SUBJECT_CATEGORIES.filter((cat) => {
      if (!query) return true;
      return (
        cat.name.toLowerCase().includes(query) ||
        cat.description.toLowerCase().includes(query) ||
        cat.shortCode.toLowerCase().includes(query)
      );
    });

    clearSearchBtn.classList.toggle("hidden", query.length === 0);

    if (filtered.length === 0) {
      searchStatus.textContent = "No matching categories found";
      categoriesGrid.innerHTML = `
        <div class="content-card" style="grid-column: 1 / -1; text-align: center;">
          <p>No subject category matched "<strong>${escapeHtml(filterText)}</strong>".</p>
          <button type="button" class="btn btn-secondary btn-sm" id="resetFilterBtn">Show All Categories</button>
        </div>
      `;
      const resetBtn = document.getElementById("resetFilterBtn");
      if (resetBtn) {
        resetBtn.addEventListener("click", () => {
          searchInput.value = "";
          renderCategories("");
        });
      }
      return;
    }

    searchStatus.textContent = `${filtered.length} ${filtered.length === 1 ? "category" : "categories"} available`;

    categoriesGrid.innerHTML = filtered
      .map((cat) => {
        const count =
          cat.id === "mock"
            ? DEMO_QUESTIONS.length
            : DEMO_QUESTIONS.filter((q) => q.categoryId === cat.id).length;

        const label = cat.id === "mock" ? "Full Mock Test" : "Practice Subject";

        return `
          <article class="category-card">
            <div>
              <div class="category-card-top">
                <div class="category-icon" aria-hidden="true">${cat.shortCode}</div>
                <span class="badge">${cat.id === "mock" ? "Timed" : "Demo"}</span>
              </div>
              <h3 style="margin-top: 0.75rem;">${escapeHtml(cat.name)}</h3>
              <p>${escapeHtml(cat.description)}</p>
            </div>
            <div class="category-meta">
              <span class="category-count">${count} Demo Qs</span>
              <button
                type="button"
                class="btn btn-primary btn-sm start-category-btn"
                data-category-id="${cat.id}"
              >
                ${label}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    document.querySelectorAll(".start-category-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        startTest(btn.dataset.categoryId);
      });
    });
  }

  // Start a Mock Test (Full 20Q or Subject-Specific)
  function startTest(categoryId = "mock") {
    stopTimer();

    if (categoryId === "mock") {
      state.activeQuestions = [...DEMO_QUESTIONS];
      state.activeTitle = "Paper I Full Mock Test";
    } else {
      const cat = SUBJECT_CATEGORIES.find((c) => c.id === categoryId);
      state.activeQuestions = DEMO_QUESTIONS.filter((q) => q.categoryId === categoryId);
      state.activeTitle = cat ? `${cat.name} Practice` : "Subject Practice";
    }

    state.currentIndex = 0;
    state.userAnswers = {};
    state.secondsRemaining = state.activeQuestions.length * MINUTES_PER_QUESTION * 60;

    testTitle.textContent = state.activeTitle;
    testSubtitle.textContent = `${state.activeQuestions.length} original demonstration questions • ${state.activeQuestions.length * MINUTES_PER_QUESTION} minutes`;

    renderPalette();
    renderQuestion();
    startTimer();
    switchView("test");
  }

  // Timer Logic
  function startTimer() {
    updateTimerDisplay();
    state.timerId = setInterval(() => {
      state.secondsRemaining -= 1;
      if (state.secondsRemaining <= 0) {
        state.secondsRemaining = 0;
        updateTimerDisplay();
        stopTimer();
        submitTest();
        return;
      }
      updateTimerDisplay();
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId !== null) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function updateTimerDisplay() {
    const mins = Math.floor(state.secondsRemaining / 60);
    const secs = state.secondsRemaining % 60;
    timerDisplay.textContent = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    timerBox.classList.toggle("low-time", state.secondsRemaining <= 60);
  }

  // Render Current Question
  function renderQuestion() {
    const total = state.activeQuestions.length;
    const q = state.activeQuestions[state.currentIndex];
    if (!q) return;

    const answeredCount = Object.keys(state.userAnswers).length;
    const progressPercent = ((state.currentIndex + 1) / total) * 100;

    progressText.textContent = `Question ${state.currentIndex + 1} of ${total}`;
    answeredCountText.textContent = `${answeredCount} / ${total} answered`;
    progressBar.style.width = `${progressPercent}%`;

    questionCategoryBadge.textContent = q.category;
    questionNumberLabel.textContent = `Q${state.currentIndex + 1}`;
    questionText.textContent = q.question;

    const selectedOption = state.userAnswers[q.id];

    optionsContainer.innerHTML = q.options
      .map((optText, idx) => {
        const isSelected = selectedOption === idx;
        return `
          <button
            type="button"
            class="option-btn ${isSelected ? "selected" : ""}"
            role="radio"
            aria-checked="${isSelected ? "true" : "false"}"
            data-option-index="${idx}"
          >
            <span class="option-letter">${OPTION_LETTERS[idx]}</span>
            <span>${escapeHtml(optText)}</span>
          </button>
        `;
      })
      .join("");

    optionsContainer.querySelectorAll(".option-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosenIdx = Number(btn.dataset.optionIndex);
        state.userAnswers[q.id] = chosenIdx;
        renderQuestion();
        renderPalette();
      });
    });

    prevBtn.disabled = state.currentIndex === 0;
    nextBtn.disabled = state.currentIndex === total - 1;
    updatePaletteActiveState();
  }

  // Render Question Navigation Palette
  function renderPalette() {
    questionPalette.innerHTML = state.activeQuestions
      .map((q, idx) => {
        const isAnswered = state.userAnswers[q.id] !== undefined;
        const isCurrent = idx === state.currentIndex;
        const classes = ["palette-btn"];
        if (isAnswered) classes.push("answered");
        if (isCurrent) classes.push("current");

        return `
          <button
            type="button"
            class="${classes.join(" ")}"
            data-q-index="${idx}"
            aria-label="Go to question ${idx + 1}"
          >
            ${idx + 1}
          </button>
        `;
      })
      .join("");

    questionPalette.querySelectorAll(".palette-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.currentIndex = Number(btn.dataset.qIndex);
        renderQuestion();
      });
    });
  }

  function updatePaletteActiveState() {
    questionPalette.querySelectorAll(".palette-btn").forEach((btn) => {
      const idx = Number(btn.dataset.qIndex);
      const q = state.activeQuestions[idx];
      btn.classList.toggle("current", idx === state.currentIndex);
      btn.classList.toggle("answered", q && state.userAnswers[q.id] !== undefined);
    });
  }

  // Submit Modal
  function openSubmitModal() {
    const total = state.activeQuestions.length;
    const answered = Object.keys(state.userAnswers).length;
    const unanswered = total - answered;

    if (unanswered > 0) {
      modalMessage.textContent = `You have answered ${answered} out of ${total} questions (${unanswered} unanswered). Submit anyway?`;
    } else {
      modalMessage.textContent = `You have answered all ${total} questions. Ready to view your score and explanations?`;
    }
    submitModal.classList.remove("hidden");
  }

  function closeSubmitModal() {
    submitModal.classList.add("hidden");
  }

  // Calculate & Show Results Immediately
  function submitTest() {
    stopTimer();
    closeSubmitModal();

    const total = state.activeQuestions.length;
    let correctCount = 0;

    reviewContainer.innerHTML = state.activeQuestions
      .map((q, idx) => {
        const userIdx = state.userAnswers[q.id];
        const isCorrect = userIdx === q.answerIndex;
        if (isCorrect) correctCount += 1;

        const userAnswerText =
          userIdx !== undefined
            ? `${OPTION_LETTERS[userIdx]}. ${escapeHtml(q.options[userIdx])}`
            : "Not answered";

        const correctAnswerText = `${OPTION_LETTERS[q.answerIndex]}. ${escapeHtml(q.options[q.answerIndex])}`;

        return `
          <article class="review-card ${isCorrect ? "is-correct" : "is-wrong"}">
            <div class="question-meta">
              <span class="badge">${escapeHtml(q.category)}</span>
              <span class="review-status ${isCorrect ? "correct" : "wrong"}">
                ${isCorrect ? "Correct" : userIdx === undefined ? "Skipped" : "Incorrect"}
              </span>
            </div>
            <p class="review-question">Q${idx + 1}. ${escapeHtml(q.question)}</p>
            <div class="review-answers">
              <p><strong>Your Answer:</strong> ${userAnswerText}</p>
              <p><strong>Correct Answer:</strong> ${correctAnswerText}</p>
            </div>
            <div class="explanation-box">
              <strong>Explanation:</strong> ${escapeHtml(q.explanation)}
            </div>
          </article>
        `;
      })
      .join("");

    const wrongOrSkipped = total - correctCount;
    const percentage = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    scoreValue.textContent = `${correctCount} / ${total}`;
    percentageValue.textContent = `${percentage}%`;
    correctCountValue.textContent = String(correctCount);
    wrongCountValue.textContent = String(wrongOrSkipped);

    switchView("results");
  }

  // Basic HTML Escaping Utility
  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  // Event Listeners
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll("[data-view]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const target = el.dataset.view;
      if (target === "test" && state.activeQuestions.length === 0) {
        startTest("mock");
        return;
      }
      if (target !== "test") {
        stopTimer();
      }
      switchView(target);
    });
  });

  searchInput.addEventListener("input", () => {
    renderCategories(searchInput.value);
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    renderCategories("");
    searchInput.focus();
  });

  startFullTestBtn.addEventListener("click", () => startTest("mock"));

  prevBtn.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex -= 1;
      renderQuestion();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (state.currentIndex < state.activeQuestions.length - 1) {
      state.currentIndex += 1;
      renderQuestion();
    }
  });

  submitTestBtn.addEventListener("click", openSubmitModal);
  cancelSubmitBtn.addEventListener("click", closeSubmitModal);
  modalBackdrop.addEventListener("click", closeSubmitModal);
  confirmSubmitBtn.addEventListener("click", submitTest);

  retakeTestBtn.addEventListener("click", () => {
    const isFull = state.activeQuestions.length === DEMO_QUESTIONS.length;
    if (isFull) {
      startTest("mock");
    } else if (state.activeQuestions.length > 0) {
      startTest(state.activeQuestions[0].categoryId);
    } else {
      startTest("mock");
    }
  });

  backHomeBtn.addEventListener("click", () => switchView("home"));

  // Initial Render
  renderCategories("");
})();
