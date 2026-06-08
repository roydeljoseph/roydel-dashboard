/*
  ROYDEL SCHOOL DASHBOARD SCRIPT

  Controls:
  1. Current date
  2. Sidebar page switching without reload
  3. Dashboard view
  4. Daily Tracker view
  5. Weekly Review view
  6. Saving Daily Tracker and Weekly Review data to localStorage
*/

// -----------------------------
// Basic App Data
// -----------------------------

const subjects = [
  "Walk with GOD",
  "Music",
  "IT",
  "Architecture",
  "Administration",
  "Business",
  "Finance",
  "Language"
];

const stages = [
  "Stage 1 - Foundation",
  "Stage 2 - Core Skills",
  "Stage 3 - Applied Practice",
  "Stage 4 - Advanced Understanding",
  "Stage 5 - Mastery & Integration"
];

const setupChecklistItems = [
  {
    id: "masterFolder",
    label: "Create master folder"
  },
  {
    id: "subjectFolders",
    label: "Create subject folders"
  },
  {
    id: "masterTracker",
    label: "Master tracker"
  },
  {
    id: "resourceTab",
    label: "Resource tab"
  },
  {
    id: "assessmentTab",
    label: "Assessment tab"
  },
  {
    id: "blockCalendar",
    label: "Block calendar"
  },
  {
    id: "chooseResources",
    label: "Choose resources"
  },
  {
    id: "saturdayTemplate",
    label: "Saturday template"
  },
  {
    id: "portfolioFolder",
    label: "Portfolio folder"
  }
]; 

const weeklySchedule = {
  Sunday: {
    morning: "Rest",
    afternoon: "Walk with GOD"
  },
  Monday: {
    morning: "IT",
    afternoon: "Administration"
  },
  Tuesday: {
    morning: "Walk with GOD",
    afternoon: "Language"
  },
  Wednesday: {
    morning: "Architecture",
    afternoon: "Finance"
  },
  Thursday: {
    morning: "Music",
    afternoon: "Business"
  },
  Friday: {
    morning: "Walk with GOD",
    afternoon: "IT"
  },
  Saturday: {
    morning: "Review / Catch Up",
    afternoon: "Review / Catch Up"
  }
};

const weeklyReviewQuestions = [
  {
    key: "completed",
    label: "What did I complete this week?"
  },
  {
    key: "struggled",
    label: "What did I struggle with?"
  },
  {
    key: "repetition",
    label: "What needs more repetition?"
  },
  {
    key: "distracted",
    label: "What distracted me?"
  },
  {
    key: "improve",
    label: "What should improve next week?"
  },
  {
    key: "fastest",
    label: "Which field is progressing the fastest?"
  },
  {
    key: "weakest",
    label: "Which field is weakest?"
  },
  {
    key: "monday",
    label: "What is the first action for Monday?"
  }
];

const defaultAssessmentTasks = {
  "Walk with GOD": {
    stage: "Stage 1 - Foundation",
    task: ""
  },
  "Music": {
    stage: "Stage 1 - Foundation",
    task: ""
  },
  "IT": {
    stage: "Stage 1 - Foundation",
    task: ""
  },
  "Architecture": {
    stage: "Stage 1 - Foundation",
    task: ""
  },
  "Administration": {
    stage: "Stage 1 - Foundation",
    task: ""
  },
  "Business": {
    stage: "Stage 1 - Foundation",
    task: ""
  },
  "Finance": {
    stage: "Stage 1 - Foundation",
    task: ""
  },
  "Language": {
    stage: "Stage 1 - Foundation",
    task: ""
  }
};

const defaultResourceLibrary = {
  "Walk with GOD": {
    mainResource: "",
    practiceMethod: "",
    proofOfSkill: "",
    link: ""
  },
  "Music": {
    mainResource: "",
    practiceMethod: "",
    proofOfSkill: "",
    link: ""
  },
  "IT": {
    mainResource: "",
    practiceMethod: "",
    proofOfSkill: "",
    link: ""
  },
  "Architecture": {
    mainResource: "",
    practiceMethod: "",
    proofOfSkill: "",
    link: ""
  },
  "Administration": {
    mainResource: "",
    practiceMethod: "",
    proofOfSkill: "",
    link: ""
  },
  "Business": {
    mainResource: "",
    practiceMethod: "",
    proofOfSkill: "",
    link: ""
  },
  "Finance": {
    mainResource: "",
    practiceMethod: "",
    proofOfSkill: "",
    link: ""
  },
  "Language": {
    mainResource: "",
    practiceMethod: "",
    proofOfSkill: "",
    link: ""
  }
};

// localStorage keys
const DAILY_TRACKER_KEY = "roydelDailyTrackerLogs";
const WEEKLY_REVIEW_KEY = "roydelWeeklyReviewCurrent";
const ASSESSMENT_LOGS_KEY = "roydelAssessmentLogs";
const RESOURCE_LIBRARY_KEY = "roydelResourceLibrary";
const MONTHLY_EVALUATION_KEY = "roydelMonthlyEvaluation";
const ROYDEL_STORAGE_PREFIX = "roydel";
const BACKUP_FILE_VERSION = 1;
const ASSESSMENT_TASKS_KEY = "roydelAssessmentTasks";
const SETUP_CHECKLIST_KEY = "roydelSetupChecklist";

// -----------------------------
// Date Setup
// -----------------------------

const today = new Date();

const currentDateElement = document.getElementById("currentDate");

currentDateElement.textContent = today.toLocaleDateString("en-US", {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric"
});

const dayName = today.toLocaleDateString("en-US", {
  weekday: "long"
});

const todaySchedule = weeklySchedule[dayName];

// -----------------------------
// Main Page Rendering
// -----------------------------

const contentArea = document.getElementById("contentArea");
const menuItems = document.querySelectorAll(".menu-item");

function setActiveMenu(pageName) {
  menuItems.forEach((item) => {
    item.classList.toggle("active", item.dataset.page === pageName);
  });
}

function renderPage(pageName) {
  setActiveMenu(pageName);

  if (pageName === "Dashboard") {
    renderDashboard();
    return;
  }

  if (pageName === "Daily Tracker") {
    renderDailyTracker();
    return;
  }

  if (pageName === "Resource Library") {
    renderResourceLibrary();
    return;
  }

  if (pageName === "Weekly Review") {
    renderWeeklyReview();
    return;
  }

    if (pageName === "Monthly Evaluation") {
    renderMonthlyEvaluation();
    return;
  }

    if (pageName === "Assessment Bank") {
    renderAssessmentBank();
    return;
  }

  renderComingSoonPage(pageName);
}

menuItems.forEach((item) => {
  item.addEventListener("click", () => {
    renderPage(item.dataset.page);
  });
});

attachBackupHandlers();

// Load Dashboard first when the page opens.
renderDashboard();

function getSavedSetupChecklistState() {
  const savedState = localStorage.getItem(SETUP_CHECKLIST_KEY);

  if (!savedState) {
    return {};
  }

  try {
    return JSON.parse(savedState);
  } catch (error) {
    console.error("Could not read setup checklist:", error);
    return {};
  }
}

function saveSetupChecklistState(setupState) {
  localStorage.setItem(SETUP_CHECKLIST_KEY, JSON.stringify(setupState));
}

function calculateSetupProgress(setupState) {
  const total = setupChecklistItems.length;

  const completed = setupChecklistItems.filter((item) => {
    return setupState[item.id] === true;
  }).length;

  const percent = Math.round((completed / total) * 100);

  return {
    total: total,
    completed: completed,
    percent: percent
  };
}

function attachSetupChecklistHandlers() {
  const checkboxes = document.querySelectorAll(".setup-check-input");

  checkboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      const setupState = getSavedSetupChecklistState();

      setupState[checkbox.dataset.setupId] = checkbox.checked;

      saveSetupChecklistState(setupState);
      updateSetupProgressDisplay(setupState);
    });
  });
}

function updateSetupProgressDisplay(setupState) {
  const setupProgress = calculateSetupProgress(setupState);

  const percentElement = document.getElementById("setupProgressPercent");
  const textElement = document.getElementById("setupProgressText");
  const fillElement = document.getElementById("setupProgressFill");

  if (!percentElement || !textElement || !fillElement) {
    return;
  }

  percentElement.textContent = `${setupProgress.percent}%`;

  textElement.textContent = `${setupProgress.completed} of ${setupProgress.total} completed (${setupProgress.percent}%)`;

  fillElement.style.width = `${setupProgress.percent}%`;
}

// -----------------------------
// Dashboard View
// -----------------------------

function renderDashboard() {
  const setupState = getSavedSetupChecklistState();
  const setupProgress = calculateSetupProgress(setupState);

  const setupChecklistHtml = setupChecklistItems
    .map((item) => {
      const isChecked = setupState[item.id] ? "checked" : "";

      return `
        <label class="setup-check-item">
          <input 
            type="checkbox" 
            class="setup-check-input" 
            data-setup-id="${item.id}" 
            ${isChecked}
          />
          <span>${item.label}</span>
        </label>
      `;
    })
    .join("");

  contentArea.innerHTML = `
    <div class="page-title-row">
      <div>
        <p class="eyebrow">Active Page</p>
        <h3>Dashboard</h3>
      </div>

      <span class="status-pill">Week 1 Setup Mode</span>
    </div>

    <div class="control-panel-grid">
      <article class="control-card mission-card">
        <div class="card-header">
          <div>
            <p class="card-kicker">Mission Control</p>
            <h4>Current Week Mission</h4>
          </div>
          <span class="card-icon">🎯</span>
        </div>

        <textarea class="mission-textarea" rows="6">Build the operating system: tracker, folders, resources, assessment bank, and calendar blocks.</textarea>
      </article>

      <article class="control-card sessions-card">
        <div class="card-header">
          <div>
            <p class="card-kicker">Daily Schedule</p>
            <h4>Today's Sessions</h4>
          </div>
          <span class="card-icon">📅</span>
        </div>

        <div class="session-list">
          <div class="session-row">
            <span class="session-label">Morning</span>
            <strong>${todaySchedule.morning}</strong>
          </div>

          <div class="session-row">
            <span class="session-label">Afternoon</span>
            <strong>${todaySchedule.afternoon}</strong>
          </div>
        </div>

        <p class="small-note">
          ${dayName}'s schedule is loaded from the Roydel School weekly structure.
        </p>
      </article>

    <article class="control-card progress-card">
        <div class="card-header">
          <div>
            <p class="card-kicker">Week 1 Setup</p>
            <h4>Setup Progress</h4>
          </div>
          <span class="card-icon">⚙️</span>
        </div>

        <div class="progress-summary">
          <span id="setupProgressPercent">${setupProgress.percent}%</span>
          <p id="setupProgressText">
            ${setupProgress.completed} of ${setupProgress.total} completed (${setupProgress.percent}%)
          </p>
        </div>

        <div class="progress-track">
          <div 
            class="progress-fill" 
            id="setupProgressFill" 
            style="width: ${setupProgress.percent}%;"
          ></div>
        </div>

        <div class="setup-checklist">
          ${setupChecklistHtml}
        </div>
      </article>

      <article class="control-card gatekeeper-card">
        <div class="card-header">
          <div>
            <p class="card-kicker">Advancement Rule</p>
            <h4>Gatekeeper Standards</h4>
          </div>
          <span class="card-icon">🛡️</span>
        </div>

        <div class="gatekeeper-steps">
          <div class="gatekeeper-step">
            <span>01</span>
            <div>
              <strong>Explain</strong>
              <p>Can I explain the concept clearly without reading notes?</p>
            </div>
          </div>

          <div class="gatekeeper-step">
            <span>02</span>
            <div>
              <strong>Apply</strong>
              <p>Can I use it in a real task, project, scenario, or problem?</p>
            </div>
          </div>

          <div class="gatekeeper-step">
            <span>03</span>
            <div>
              <strong>Reproduce</strong>
              <p>Can I repeat the workflow without guidance?</p>
            </div>
          </div>
        </div>
      </article>
    </div>
  `;

  attachSetupChecklistHandlers();
}

// -----------------------------
// Daily Tracker View
// -----------------------------

function renderDailyTracker() {
  const subjectOptions = subjects
    .map((subject) => `<option value="${subject}">${subject}</option>`)
    .join("");

  const stageOptions = stages
    .map((stage) => `<option value="${stage}">${stage}</option>`)
    .join("");

  contentArea.innerHTML = `
    <div class="page-title-row">
      <div>
        <p class="eyebrow">Active Page</p>
        <h3>Daily Tracker</h3>
      </div>

      <span class="status-pill">Saved Locally</span>
    </div>

    <div class="tracker-layout">
      <article class="tracker-card">
        <div class="card-header">
          <div>
            <p class="card-kicker">Today's Checklist</p>
            <h4>Log a Study Session</h4>
          </div>
          <span class="card-icon">✅</span>
        </div>

        <p class="tracker-intro">
          Log one session at a time. Every session must include the Core Standard:
          Learning, Practice, Notes, Review, and Tracking.
        </p>

        <div class="today-session-strip">
          <div class="today-session-box">
            <span>Morning Session</span>
            <strong>${todaySchedule.morning}</strong>
          </div>

          <div class="today-session-box">
            <span>Afternoon Session</span>
            <strong>${todaySchedule.afternoon}</strong>
          </div>
        </div>

        <form class="tracker-form" id="dailyTrackerForm">
          <div class="form-grid">
            <div class="form-field">
              <label for="sessionTime">Session</label>
              <select id="sessionTime" required>
                <option value="Morning">Morning</option>
                <option value="Afternoon">Afternoon</option>
              </select>
            </div>

            <div class="form-field">
              <label for="subject">Subject</label>
              <select id="subject" required>
                ${subjectOptions}
              </select>
            </div>

            <div class="form-field">
              <label for="stage">Stage</label>
              <select id="stage" required>
                ${stageOptions}
              </select>
            </div>

            <div class="form-field">
              <label for="weakArea">Weak Area</label>
              <input 
                type="text" 
                id="weakArea" 
                placeholder="Example: Linux commands, timing, prayer consistency"
              />
            </div>

            <div class="form-field">
              <label for="nextAction">Next Action</label>
              <input 
                type="text" 
                id="nextAction" 
                placeholder="Example: Repeat lesson, practice 20 minutes, review notes"
              />
            </div>
          </div>

          <div>
            <p class="checklist-label">Core Standard Checklist</p>

            <div class="checkbox-grid">
              <label class="checkbox-card">
                <input type="checkbox" id="learningDone" />
                <span>Learning Done</span>
              </label>

              <label class="checkbox-card">
                <input type="checkbox" id="practiceDone" />
                <span>Practice Done</span>
              </label>

              <label class="checkbox-card">
                <input type="checkbox" id="notesDone" />
                <span>Notes Done</span>
              </label>

              <label class="checkbox-card">
                <input type="checkbox" id="reviewDone" />
                <span>Review Done</span>
              </label>

              <label class="checkbox-card">
                <input type="checkbox" id="trackingDone" />
                <span>Tracking Done</span>
              </label>
            </div>
          </div>

          <div class="tracker-actions">
            <button type="submit" class="primary-btn">Log Session</button>
            <span class="save-message" id="saveMessage"></span>
          </div>
        </form>
      </article>

      <aside class="logs-card">
        <div class="card-header">
          <div>
            <p class="card-kicker">Saved History</p>
            <h4>Recent Session Logs</h4>
          </div>
          <span class="card-icon">📚</span>
        </div>

        <p class="logs-subtitle">
          These logs are saved in your browser using localStorage.
        </p>

        <div class="logs-list" id="logsList"></div>
      </aside>
    </div>
  `;

  setDefaultSubjectForSession();
  attachDailyTrackerFormHandler();
  renderSavedLogs();
}

function setDefaultSubjectForSession() {
  const sessionTimeSelect = document.getElementById("sessionTime");
  const subjectSelect = document.getElementById("subject");

  function updateSubjectFromSession() {
    const selectedSession = sessionTimeSelect.value;

    if (selectedSession === "Morning") {
      subjectSelect.value = normalizeSubject(todaySchedule.morning);
    }

    if (selectedSession === "Afternoon") {
      subjectSelect.value = normalizeSubject(todaySchedule.afternoon);
    }
  }

  sessionTimeSelect.addEventListener("change", updateSubjectFromSession);
  updateSubjectFromSession();
}

function normalizeSubject(subjectName) {
  if (subjectName === "Review / Catch Up" || subjectName === "Rest") {
    return "Walk with GOD";
  }

  return subjectName;
}

function attachDailyTrackerFormHandler() {
  const form = document.getElementById("dailyTrackerForm");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    saveDailyTrackerSession();
  });
}

function saveDailyTrackerSession() {
  const sessionLog = {
    id: createId(),
    date: today.toLocaleDateString("en-US"),
    day: dayName,
    timeSaved: new Date().toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit"
    }),
    session: document.getElementById("sessionTime").value,
    subject: document.getElementById("subject").value,
    stage: document.getElementById("stage").value,
    weakArea: document.getElementById("weakArea").value.trim(),
    nextAction: document.getElementById("nextAction").value.trim(),
    standards: {
      learning: document.getElementById("learningDone").checked,
      practice: document.getElementById("practiceDone").checked,
      notes: document.getElementById("notesDone").checked,
      review: document.getElementById("reviewDone").checked,
      tracking: document.getElementById("trackingDone").checked
    }
  };

  const existingLogs = getSavedLogs();

  existingLogs.unshift(sessionLog);

  localStorage.setItem(DAILY_TRACKER_KEY, JSON.stringify(existingLogs));

  document.getElementById("dailyTrackerForm").reset();
  document.getElementById("saveMessage").textContent = "Session saved.";

  setDefaultSubjectForSession();
  renderSavedLogs();

  setTimeout(() => {
    const message = document.getElementById("saveMessage");

    if (message) {
      message.textContent = "";
    }
  }, 2500);
}

function getSavedLogs() {
  const savedLogs = localStorage.getItem(DAILY_TRACKER_KEY);

  if (!savedLogs) {
    return [];
  }

  try {
    return JSON.parse(savedLogs);
  } catch (error) {
    console.error("Could not read Daily Tracker logs:", error);
    return [];
  }
}

function renderSavedLogs() {
  const logsList = document.getElementById("logsList");
  const savedLogs = getSavedLogs();

  if (!logsList) {
    return;
  }

  if (savedLogs.length === 0) {
    logsList.innerHTML = `
      <p class="no-logs">
        No sessions logged yet. Complete the checklist and press “Log Session.”
      </p>
    `;
    return;
  }

  logsList.innerHTML = savedLogs
    .map((log) => {
      return `
        <div class="log-entry">
          <div class="log-entry-top">
            <strong>${escapeHtml(log.subject)}</strong>
            <span class="log-date">${escapeHtml(log.date)}</span>
          </div>

          <p class="log-meta">
            ${escapeHtml(log.day)} • ${escapeHtml(log.session)} • ${escapeHtml(log.stage)}<br />
            Saved at ${escapeHtml(log.timeSaved)}
          </p>

          <p class="log-meta">
            <strong>Weak Area:</strong> ${escapeHtml(log.weakArea || "Not entered")}<br />
            <strong>Next Action:</strong> ${escapeHtml(log.nextAction || "Not entered")}
          </p>

          <div class="standard-pills">
            ${standardPill("Learning", log.standards.learning)}
            ${standardPill("Practice", log.standards.practice)}
            ${standardPill("Notes", log.standards.notes)}
            ${standardPill("Review", log.standards.review)}
            ${standardPill("Tracking", log.standards.tracking)}
          </div>
        </div>
      `;
    })
    .join("");
}

function standardPill(label, isDone) {
  return `<span class="${isDone ? "done" : "missing"}">${isDone ? "✓" : "×"} ${label}</span>`;
}

// -----------------------------
// Weekly Review View
// -----------------------------

function renderWeeklyReview() {
  const savedReview = getSavedWeeklyReview();
  const answers = savedReview?.answers || {};
  const summaryRows = savedReview?.subjectSummary || buildSubjectSummaryFromDailyLogs();

  const questionsHtml = weeklyReviewQuestions
    .map((question, index) => {
      const savedAnswer = answers[question.key] || "";

      return `
        <div class="weekly-question">
          <label for="weekly_${question.key}">
            ${index + 1}. ${question.label}
          </label>

          <textarea 
            id="weekly_${question.key}" 
            data-question-key="${question.key}"
            placeholder="Type your weekly reflection here..."
          >${escapeHtml(savedAnswer)}</textarea>
        </div>
      `;
    })
    .join("");

  const summaryRowsHtml = summaryRows
    .map((row) => {
      return `
        <div class="weekly-summary-row">
          <input 
            type="text" 
            class="weekly-subject-input" 
            value="${escapeHtml(row.subject)}"
            aria-label="Subject"
          />

          <input 
            type="number" 
            class="weekly-sessions-input" 
            min="0"
            value="${Number(row.sessionsLogged) || 0}"
            aria-label="Sessions Logged"
          />

          <input 
            type="number" 
            class="weekly-complete-input" 
            min="0"
            value="${Number(row.completeSessions) || 0}"
            aria-label="Complete Sessions"
          />

          <input 
            type="text" 
            class="weekly-weak-input" 
            value="${escapeHtml(row.mainWeakArea || "")}"
            placeholder="Main weak area"
            aria-label="Main Weak Area"
          />
        </div>
      `;
    })
    .join("");

  const lastSavedText = savedReview?.dateSaved
    ? `Last saved: ${escapeHtml(savedReview.dateSaved)}`
    : "No weekly review saved yet.";

  contentArea.innerHTML = `
    <div class="page-title-row">
      <div>
        <p class="eyebrow">Active Page</p>
        <h3>Weekly Review</h3>
      </div>

      <span class="status-pill">Saturday Correction System</span>
    </div>

    <form id="weeklyReviewForm" class="weekly-review-layout">
      <article class="weekly-review-card">
        <div class="card-header">
          <div>
            <p class="card-kicker">Reflection Questions</p>
            <h4>Weekly Review Checklist</h4>
          </div>
          <span class="card-icon">🧭</span>
        </div>

        <p class="weekly-review-intro">
          Use this section to review completion, struggles, distractions, weak areas,
          and your first action for Monday.
        </p>

        <div class="weekly-questions-grid">
          ${questionsHtml}
        </div>
      </article>

      <article class="weekly-summary-card">
        <div class="weekly-summary-header">
          <div>
            <p class="card-kicker">Subject Review</p>
            <h4>Weekly Subject Summary</h4>
            <p>
              This table is editable. It auto-suggests numbers from your Daily Tracker logs,
              but you can correct the rows before saving.
            </p>
          </div>

          <span class="card-icon">📊</span>
        </div>

        <div class="weekly-summary-table-wrap">
          <div class="weekly-summary-grid">
            <div class="weekly-summary-head">
              <span>Subject</span>
              <span>Sessions Logged</span>
              <span>Complete Sessions</span>
              <span>Main Weak Area</span>
            </div>

            ${summaryRowsHtml}
          </div>
        </div>

        <div class="weekly-actions">
          <button type="submit" class="primary-btn">Save Weekly Review</button>
          <span class="weekly-save-message" id="weeklySaveMessage"></span>
        </div>

        <p class="last-saved-note" id="weeklyLastSaved">${lastSavedText}</p>
      </article>
    </form>
  `;

  attachWeeklyReviewFormHandler();
}

function attachWeeklyReviewFormHandler() {
  const form = document.getElementById("weeklyReviewForm");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    saveWeeklyReview();
  });
}

function saveWeeklyReview() {
  const answers = {};

  weeklyReviewQuestions.forEach((question) => {
    const textarea = document.getElementById(`weekly_${question.key}`);
    answers[question.key] = textarea.value.trim();
  });

  const summaryRows = Array.from(document.querySelectorAll(".weekly-summary-row")).map((row) => {
    return {
      subject: row.querySelector(".weekly-subject-input").value.trim(),
      sessionsLogged: Number(row.querySelector(".weekly-sessions-input").value) || 0,
      completeSessions: Number(row.querySelector(".weekly-complete-input").value) || 0,
      mainWeakArea: row.querySelector(".weekly-weak-input").value.trim()
    };
  });

  const savedData = {
    id: createId(),
    dateSaved: new Date().toLocaleString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    }),
    answers: answers,
    subjectSummary: summaryRows
  };

  localStorage.setItem(WEEKLY_REVIEW_KEY, JSON.stringify(savedData));

  const message = document.getElementById("weeklySaveMessage");
  const lastSaved = document.getElementById("weeklyLastSaved");

  message.textContent = "Weekly review saved.";
  lastSaved.textContent = `Last saved: ${savedData.dateSaved}`;

  setTimeout(() => {
    const currentMessage = document.getElementById("weeklySaveMessage");

    if (currentMessage) {
      currentMessage.textContent = "";
    }
  }, 2500);
}

function getSavedWeeklyReview() {
  const savedReview = localStorage.getItem(WEEKLY_REVIEW_KEY);

  if (!savedReview) {
    return null;
  }

  try {
    return JSON.parse(savedReview);
  } catch (error) {
    console.error("Could not read Weekly Review:", error);
    return null;
  }
}

function buildSubjectSummaryFromDailyLogs() {
  const savedLogs = getSavedLogs();

  const summary = subjects.map((subject) => {
    const subjectLogs = savedLogs.filter((log) => log.subject === subject);

    const completeSessions = subjectLogs.filter((log) => {
      return (
        log.standards?.learning &&
        log.standards?.practice &&
        log.standards?.notes &&
        log.standards?.review &&
        log.standards?.tracking
      );
    }).length;

    const weakAreas = subjectLogs
      .map((log) => log.weakArea)
      .filter((weakArea) => weakArea && weakArea.trim() !== "");

    return {
      subject: subject,
      sessionsLogged: subjectLogs.length,
      completeSessions: completeSessions,
      mainWeakArea: findMostRepeatedText(weakAreas)
    };
  });

  return summary;
}

function findMostRepeatedText(items) {
  if (items.length === 0) {
    return "";
  }

  const counts = {};

  items.forEach((item) => {
    const cleanItem = item.trim();
    counts[cleanItem] = (counts[cleanItem] || 0) + 1;
  });

  return Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
}

// -----------------------------
// Assessment Bank View
// -----------------------------

function renderAssessmentBank() {
  const subjectOptions = subjects
    .map((subject) => `<option value="${subject}">${subject}</option>`)
    .join("");

  contentArea.innerHTML = `
    <div class="page-title-row">
      <div>
        <p class="eyebrow">Active Page</p>
        <h3>Assessment Bank</h3>
      </div>

      <span class="status-pill">Stage Advancement Control</span>
    </div>

    <div class="assessment-layout">
      <article class="assessment-card">
        <div class="card-header">
          <div>
            <p class="card-kicker">Gatekeeper Assessment</p>
            <h4>Stage 1 - Foundation Check</h4>
          </div>
          <span class="card-icon">🛡️</span>
        </div>

        <p class="assessment-intro">
          Use this section only when you are ready to test functional mastery.
          Passing requires proof that you can explain, apply, and reproduce the skill.
        </p>

        <form class="assessment-form" id="assessmentForm">
          <div class="form-field">
            <label for="assessmentSubject">Subject</label>
            <select id="assessmentSubject" required>
              ${subjectOptions}
            </select>
          </div>

          <div class="assessment-task-card">
            <h5 id="assessmentStageLabel">Stage 1 - Foundation</h5>
            <h4 id="assessmentTaskTitle">Assessment Task</h4>

            <textarea 
                id="assessmentTaskText"
                class="assessment-task-textarea"
                placeholder="Type the Stage 1 gatekeeper assessment task for this subject here..."
            ></textarea>

            <p class="small-note">
                This task description auto-saves when you type.
            </p>
         </div>

          <div>
            <p class="checklist-label">Required Gatekeeper Proof</p>

            <div class="gatekeeper-checkboxes">
              <label class="gatekeeper-check-card">
                <input type="checkbox" id="assessmentExplain" />
                <span>
                  <strong>Explain</strong>
                  Can explain clearly without notes.
                </span>
              </label>

              <label class="gatekeeper-check-card">
                <input type="checkbox" id="assessmentApply" />
                <span>
                  <strong>Apply</strong>
                  Used in a practical task or project.
                </span>
              </label>

              <label class="gatekeeper-check-card">
                <input type="checkbox" id="assessmentReproduce" />
                <span>
                  <strong>Reproduce</strong>
                  Can repeat the workflow without help.
                </span>
              </label>
            </div>
          </div>

          <div class="form-field">
            <label for="portfolioLink">Portfolio Link</label>
            <input
              type="url"
              id="portfolioLink"
              placeholder="Paste link to proof: project, recording, document, screenshot, etc."
            />
          </div>

          <div class="form-field">
            <label for="assessmentStatus">Assessment Status</label>
            <select id="assessmentStatus" class="assessment-status-select" required>
              <option value="Repeat">Repeat</option>
              <option value="Pass">Pass</option>
            </select>
          </div>

          <p class="assessment-warning" id="assessmentWarning"></p>

          <div class="tracker-actions">
            <button type="submit" class="primary-btn">Log Assessment</button>
            <span class="assessment-save-message" id="assessmentSaveMessage"></span>
          </div>
        </form>
      </article>

      <aside class="assessment-history-card">
        <div class="card-header">
          <div>
            <p class="card-kicker">Saved History</p>
            <h4>Assessment Logs</h4>
          </div>
          <span class="card-icon">📁</span>
        </div>

        <p class="logs-subtitle">
          These assessment records are saved in your browser using localStorage.
        </p>

        <div class="assessment-history-list" id="assessmentHistoryList"></div>
      </aside>
    </div>
  `;

  updateAssessmentTaskCard();
  attachAssessmentBankHandlers();
  renderAssessmentLogs();
}

function attachAssessmentBankHandlers() {
  const subjectSelect = document.getElementById("assessmentSubject");
  const taskTextarea = document.getElementById("assessmentTaskText");
  const form = document.getElementById("assessmentForm");

  subjectSelect.addEventListener("change", updateAssessmentTaskCard);

  taskTextarea.addEventListener("input", () => {
    const selectedSubject = subjectSelect.value;
    saveAssessmentTaskText(selectedSubject, taskTextarea.value);
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    saveAssessmentLog();
  });
}

function updateAssessmentTaskCard() {
  const selectedSubject = document.getElementById("assessmentSubject").value;
  const taskData = getAssessmentTaskData(selectedSubject);

  document.getElementById("assessmentStageLabel").textContent = taskData.stage;
  document.getElementById("assessmentTaskTitle").textContent = `${selectedSubject} Assessment`;
  document.getElementById("assessmentTaskText").value = taskData.task;
}

function getAssessmentTaskData(subject) {
  const savedTasks = getSavedAssessmentTasks();
  const taskData = savedTasks[subject] || defaultAssessmentTasks[subject];

  return {
    stage: taskData.stage || "Stage 1 - Foundation",
    task: removePlaceholderText(taskData.task || "")
  };
}

function getSavedAssessmentTasks() {
  const savedTasks = localStorage.getItem(ASSESSMENT_TASKS_KEY);

  if (!savedTasks) {
    return defaultAssessmentTasks;
  }

  try {
    return {
      ...defaultAssessmentTasks,
      ...JSON.parse(savedTasks)
    };
  } catch (error) {
    console.error("Could not read Assessment Tasks:", error);
    return defaultAssessmentTasks;
  }
}

function saveAssessmentTaskText(subject, taskText) {
  const savedTasks = getSavedAssessmentTasks();

  savedTasks[subject] = {
    stage: "Stage 1 - Foundation",
    task: taskText.trim()
  };

  localStorage.setItem(ASSESSMENT_TASKS_KEY, JSON.stringify(savedTasks));
}

function saveAssessmentLog() {
  const selectedSubject = document.getElementById("assessmentSubject").value;
  const taskData = getAssessmentTaskData(selectedSubject);

  // This grabs the newest text typed in the assessment box
  const currentTaskText = document.getElementById("assessmentTaskText").value.trim();

  // This saves the newest typed assessment task before logging
  saveAssessmentTaskText(selectedSubject, currentTaskText);

  const explain = document.getElementById("assessmentExplain").checked;
  const apply = document.getElementById("assessmentApply").checked;
  const reproduce = document.getElementById("assessmentReproduce").checked;
  const portfolioLink = document.getElementById("portfolioLink").value.trim();
  const status = document.getElementById("assessmentStatus").value;

  const warning = document.getElementById("assessmentWarning");
  const message = document.getElementById("assessmentSaveMessage");

  warning.classList.remove("show");
  warning.textContent = "";
  message.textContent = "";

  if (status === "Pass" && (!explain || !apply || !reproduce)) {
    warning.textContent =
      "Cannot mark Pass yet. Explain, Apply, and Reproduce must all be checked before stage advancement.";
    warning.classList.add("show");
    return;
  }

  if (status === "Pass" && portfolioLink === "") {
    warning.textContent =
      "Cannot mark Pass yet. Add a Portfolio Link showing proof of the completed assessment.";
    warning.classList.add("show");
    return;
  }

  const assessmentLog = {
    id: createId(),
    dateSaved: new Date().toLocaleString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    }),
    subject: selectedSubject,
    stage: taskData.stage,

    // This saves the actual text you typed, not placeholder text
    task: currentTaskText,

    proof: {
      explain: explain,
      apply: apply,
      reproduce: reproduce
    },
    portfolioLink: portfolioLink,
    status: status
  };

  const existingLogs = getSavedAssessmentLogs();

  existingLogs.unshift(assessmentLog);

  localStorage.setItem(ASSESSMENT_LOGS_KEY, JSON.stringify(existingLogs));

  document.getElementById("assessmentForm").reset();

  updateAssessmentTaskCard();

  message.textContent = "Assessment logged.";
  renderAssessmentLogs();

  setTimeout(() => {
    const currentMessage = document.getElementById("assessmentSaveMessage");

    if (currentMessage) {
      currentMessage.textContent = "";
    }
  }, 2500);
}

function getSavedAssessmentLogs() {
  const savedLogs = localStorage.getItem(ASSESSMENT_LOGS_KEY);

  if (!savedLogs) {
    return [];
  }

  try {
    return JSON.parse(savedLogs);
  } catch (error) {
    console.error("Could not read Assessment Logs:", error);
    return [];
  }
}

function renderAssessmentLogs() {
  const historyList = document.getElementById("assessmentHistoryList");
  const savedLogs = getSavedAssessmentLogs();

  if (!historyList) {
    return;
  }

  if (savedLogs.length === 0) {
    historyList.innerHTML = `
      <p class="no-logs">
        No assessments logged yet. Select a subject, complete the gatekeeper proof, and press “Log Assessment.”
      </p>
    `;
    return;
  }

  historyList.innerHTML = savedLogs
    .map((log) => {
      const statusClass = log.status === "Pass" ? "pass" : "repeat";

      const portfolioHtml = log.portfolioLink
        ? `<a href="${escapeHtml(log.portfolioLink)}" target="_blank" rel="noopener noreferrer">Open proof</a>`
        : "No portfolio link";

      return `
        <div class="assessment-log-entry">
          <div class="assessment-log-top">
            <strong>${escapeHtml(log.subject)}</strong>
            <span class="assessment-status-pill ${statusClass}">
              ${escapeHtml(log.status)}
            </span>
          </div>

          <p class="assessment-log-meta">
            ${escapeHtml(log.stage)}<br />
            Saved: ${escapeHtml(log.dateSaved)}
          </p>

          <div class="standard-pills">
            ${standardPill("Explain", log.proof.explain)}
            ${standardPill("Apply", log.proof.apply)}
            ${standardPill("Reproduce", log.proof.reproduce)}
          </div>

          <p class="assessment-log-meta" style="margin-top: 10px;">
            <strong>Portfolio:</strong> ${portfolioHtml}
          </p>
        </div>
      `;
    })
    .join("");
}

// -----------------------------
// Resource Library View
// -----------------------------

function renderResourceLibrary() {
  const savedLibrary = getSavedResourceLibrary();

  const resourceCardsHtml = subjects
    .map((subject) => {
      const resource = savedLibrary[subject] || defaultResourceLibrary[subject];

      return `
        <article class="resource-card" data-resource-subject="${escapeHtml(subject)}">
          <div class="resource-card-header">
            <div>
              <p class="card-kicker">Subject Resource</p>
              <h4>${escapeHtml(subject)}</h4>
              <p class="resource-subtitle">One main resource. One practice method. One proof of skill.</p>
            </div>

            <span class="card-icon">🔗</span>
          </div>

          <div class="resource-fields">
            <div class="resource-field">
              <label>Main Resource</label>
              <textarea 
                class="resource-main-input autosave-resource"
                placeholder="Type your main resource here: course, book, app, website, teacher, or guide"
              >${escapeHtml(resource.mainResource)}</textarea>
            </div>

            <div class="resource-field">
              <label>Practice Method</label>
              <textarea 
                class="resource-practice-input autosave-resource"
                placeholder="Type your practice method here: exercise, drill, project, scenario, recording, or repetition"
              >${escapeHtml(resource.practiceMethod)}</textarea>
            </div>

            <div class="resource-field">
              <label>Proof of Skill</label>
              <textarea 
                class="resource-proof-input autosave-resource"
                placeholder="Type your proof of skill here: assessment, project, recording, document, spreadsheet, design, or portfolio artifact"
              >${escapeHtml(resource.proofOfSkill)}</textarea>
            </div>

            <div class="resource-field">
              <label>Resource Link</label>

              <div class="resource-link-row">
                <input 
                  type="url"
                  class="resource-link-input autosave-resource"
                  value="${escapeHtml(resource.link || "")}"
                  placeholder="Paste Google Drive folder, website, course, or document link"
                />

                <button type="button" class="secondary-btn open-resource-link-btn">
                  Open
                </button>
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  contentArea.innerHTML = `
    <div class="page-title-row">
      <div>
        <p class="eyebrow">Active Page</p>
        <h3>Resource Library</h3>
      </div>

      <span class="status-pill">Auto-Saved</span>
    </div>

    <div class="resource-library-layout">
      <article class="resource-library-intro-card">
        <div class="card-header">
          <div>
            <p class="card-kicker">Resource Control Rule</p>
            <h4>Keep resources simple and useful.</h4>
          </div>
          <span class="card-icon">📚</span>
        </div>

        <p>
          Type directly into each subject card. Your edits are automatically saved in this browser.
        </p>

        <div class="resource-actions">
          <button type="button" class="primary-btn" id="saveResourceLibraryBtn">
            Save Resource Library
          </button>

          <span class="resource-save-message" id="resourceSaveMessage"></span>
        </div>
      </article>

      <div class="resource-grid">
        ${resourceCardsHtml}
      </div>
    </div>
  `;

  attachResourceLibraryHandlers();
}

function attachResourceLibraryHandlers() {
  const saveButton = document.getElementById("saveResourceLibraryBtn");
  const openButtons = document.querySelectorAll(".open-resource-link-btn");
  const autosaveFields = document.querySelectorAll(".autosave-resource");

  saveButton.addEventListener("click", () => {
    saveResourceLibrary(false);
  });

  autosaveFields.forEach((field) => {
    field.addEventListener("input", () => {
      saveResourceLibrary(true);
    });
  });

  openButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".resource-card");
      const linkInput = card.querySelector(".resource-link-input");
      const url = linkInput.value.trim();

      if (url === "") {
        alert("Paste a resource link first.");
        return;
      }

      window.open(url, "_blank", "noopener,noreferrer");
    });
  });
}

function saveResourceLibrary(isAutoSave = false) {
  const resourceCards = document.querySelectorAll(".resource-card");
  const resourceLibrary = {};

  resourceCards.forEach((card) => {
    const subject = card.dataset.resourceSubject;

    resourceLibrary[subject] = {
      mainResource: card.querySelector(".resource-main-input").value.trim(),
      practiceMethod: card.querySelector(".resource-practice-input").value.trim(),
      proofOfSkill: card.querySelector(".resource-proof-input").value.trim(),
      link: card.querySelector(".resource-link-input").value.trim()
    };
  });

  localStorage.setItem(RESOURCE_LIBRARY_KEY, JSON.stringify(resourceLibrary));

  if (!isAutoSave) {
    const message = document.getElementById("resourceSaveMessage");
    message.textContent = "Resource Library saved.";

    setTimeout(() => {
      const currentMessage = document.getElementById("resourceSaveMessage");

      if (currentMessage) {
        currentMessage.textContent = "";
      }
    }, 2500);
  }
}

function getSavedResourceLibrary() {
  const savedLibrary = localStorage.getItem(RESOURCE_LIBRARY_KEY);

  if (!savedLibrary) {
    return defaultResourceLibrary;
  }

  try {
    const parsedLibrary = JSON.parse(savedLibrary);
    const cleanedLibrary = {};

    subjects.forEach((subject) => {
      const savedSubject = parsedLibrary[subject] || {};
      const defaultSubject = defaultResourceLibrary[subject];

      cleanedLibrary[subject] = {
        mainResource: removePlaceholderText(savedSubject.mainResource || defaultSubject.mainResource),
        practiceMethod: removePlaceholderText(savedSubject.practiceMethod || defaultSubject.practiceMethod),
        proofOfSkill: removePlaceholderText(savedSubject.proofOfSkill || defaultSubject.proofOfSkill),
        link: savedSubject.link || defaultSubject.link
      };
    });

    return cleanedLibrary;
  } catch (error) {
    console.error("Could not read Resource Library:", error);
    return defaultResourceLibrary;
  }
}

// -----------------------------
// Monthly Evaluation View
// -----------------------------

function renderMonthlyEvaluation() {
  const savedMonthlyData = getSavedMonthlyEvaluation();
  const monthlyRows = savedMonthlyData?.rows || buildDefaultMonthlyRows();

  const rowsHtml = monthlyRows
    .map((row) => {
      return `
        <div class="monthly-table-row" data-monthly-field="${escapeHtml(row.field)}">
          <div class="monthly-field-name">${escapeHtml(row.field)}</div>

          <select class="monthly-stage-input">
            ${stages
              .map((stage) => {
                const selected = row.currentStage === stage ? "selected" : "";

                return `<option value="${escapeHtml(stage)}" ${selected}>${escapeHtml(stage)}</option>`;
              })
              .join("")}
          </select>

          <div class="progress-control">
            <input 
              type="range" 
              class="monthly-progress-range" 
              min="0" 
              max="100" 
              value="${Number(row.progress) || 0}"
            />

            <input 
              type="number" 
              class="monthly-progress-number" 
              min="0" 
              max="100" 
              value="${Number(row.progress) || 0}"
            />
          </div>

          <input 
            type="text" 
            class="monthly-strength-input" 
            value="${escapeHtml(row.strength || "")}"
            placeholder="Strongest area"
          />

          <input 
            type="text" 
            class="monthly-weakness-input" 
            value="${escapeHtml(row.weakness || "")}"
            placeholder="Weakest area"
          />

          <input 
            type="text" 
            class="monthly-next-goal-input" 
            value="${escapeHtml(row.nextGoal || "")}"
            placeholder="Next monthly goal"
          />
        </div>
      `;
    })
    .join("");

  const lastSavedText = savedMonthlyData?.dateSaved
    ? `Last saved: ${escapeHtml(savedMonthlyData.dateSaved)}`
    : "No monthly evaluation saved yet.";

  contentArea.innerHTML = `
    <div class="page-title-row">
      <div>
        <p class="eyebrow">Active Page</p>
        <h3>Monthly Evaluation</h3>
      </div>

      <span class="status-pill">End-of-Month Review</span>
    </div>

    <div class="monthly-evaluation-layout">
      <article class="monthly-evaluation-card">
        <div class="card-header">
          <div>
            <p class="card-kicker">Monthly Progress Check</p>
            <h4>Evaluate all 8 fields.</h4>
          </div>
          <span class="card-icon">📈</span>
        </div>

        <p class="monthly-intro">
          Use this table at the end of each month to record your current stage,
          progress percentage, strength, weakness, and next goal for every Roydel School subject.
        </p>

        <div class="monthly-table-wrap">
          <div class="monthly-table">
            <div class="monthly-table-head">
              <span>Field</span>
              <span>Current Stage</span>
              <span>Progress %</span>
              <span>Strength</span>
              <span>Weakness</span>
              <span>Next Goal</span>
            </div>

            ${rowsHtml}
          </div>
        </div>

        <div class="monthly-actions">
          <button type="button" class="primary-btn" id="saveMonthlyDataBtn">
            Save Monthly Data
          </button>

          <span class="monthly-save-message" id="monthlySaveMessage"></span>
        </div>

        <p class="monthly-last-saved" id="monthlyLastSaved">${lastSavedText}</p>
      </article>
    </div>
  `;

  attachMonthlyEvaluationHandlers();
}

function attachMonthlyEvaluationHandlers() {
  const saveButton = document.getElementById("saveMonthlyDataBtn");
  const monthlyRows = document.querySelectorAll(".monthly-table-row");

  saveButton.addEventListener("click", saveMonthlyEvaluation);

  monthlyRows.forEach((row) => {
    const rangeInput = row.querySelector(".monthly-progress-range");
    const numberInput = row.querySelector(".monthly-progress-number");

    rangeInput.addEventListener("input", () => {
      numberInput.value = rangeInput.value;
    });

    numberInput.addEventListener("input", () => {
      let value = Number(numberInput.value);

      if (value < 0) {
        value = 0;
      }

      if (value > 100) {
        value = 100;
      }

      numberInput.value = value;
      rangeInput.value = value;
    });
  });
}

function saveMonthlyEvaluation() {
  const monthlyRows = Array.from(document.querySelectorAll(".monthly-table-row"));

  const rows = monthlyRows.map((row) => {
    return {
      field: row.dataset.monthlyField,
      currentStage: row.querySelector(".monthly-stage-input").value,
      progress: Number(row.querySelector(".monthly-progress-number").value) || 0,
      strength: row.querySelector(".monthly-strength-input").value.trim(),
      weakness: row.querySelector(".monthly-weakness-input").value.trim(),
      nextGoal: row.querySelector(".monthly-next-goal-input").value.trim()
    };
  });

  const savedData = {
    id: createId(),
    dateSaved: new Date().toLocaleString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit"
    }),
    rows: rows
  };

  localStorage.setItem(MONTHLY_EVALUATION_KEY, JSON.stringify(savedData));

  const message = document.getElementById("monthlySaveMessage");
  const lastSaved = document.getElementById("monthlyLastSaved");

  message.textContent = "Monthly data saved.";
  lastSaved.textContent = `Last saved: ${savedData.dateSaved}`;

  setTimeout(() => {
    const currentMessage = document.getElementById("monthlySaveMessage");

    if (currentMessage) {
      currentMessage.textContent = "";
    }
  }, 2500);
}

function getSavedMonthlyEvaluation() {
  const savedData = localStorage.getItem(MONTHLY_EVALUATION_KEY);

  if (!savedData) {
    return null;
  }

  try {
    return JSON.parse(savedData);
  } catch (error) {
    console.error("Could not read Monthly Evaluation:", error);
    return null;
  }
}

function buildDefaultMonthlyRows() {
  return subjects.map((subject) => {
    return {
      field: subject,
      currentStage: "Stage 1 - Foundation",
      progress: 0,
      strength: "",
      weakness: "",
      nextGoal: ""
    };
  });
}

// -----------------------------
// Placeholder for Future Pages
// -----------------------------

function renderComingSoonPage(pageName) {
  contentArea.innerHTML = `
    <div class="page-title-row">
      <div>
        <p class="eyebrow">Active Page</p>
        <h3>${pageName}</h3>
      </div>

      <span class="status-pill">Coming Soon</span>
    </div>

    <article class="empty-page-card">
      <div class="card-header">
        <div>
          <p class="card-kicker">Future Component</p>
          <h4>${pageName} will be built later.</h4>
        </div>
        <span class="card-icon">🧱</span>
      </div>

      <p>
        This section is not active yet. We are building Roydel School one piece at a time.
        Dashboard, Daily Tracker, and Weekly Review are now connected.
      </p>
    </article>
  `;
}

// -----------------------------
// Settings / Backup Functions
// -----------------------------

function attachBackupHandlers() {
  const exportButton = document.getElementById("exportDataBtn");
  const importButton = document.getElementById("importDataBtn");
  const importInput = document.getElementById("importDataInput");

  if (!exportButton || !importButton || !importInput) {
    return;
  }

  exportButton.addEventListener("click", exportRoydelData);

  importButton.addEventListener("click", () => {
    importInput.click();
  });

  importInput.addEventListener("change", importRoydelData);
}

function getRoydelLocalStorageData() {
  const backupData = {};

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);

    // Only export data that belongs to this dashboard.
    if (key && key.startsWith(ROYDEL_STORAGE_PREFIX)) {
      backupData[key] = localStorage.getItem(key);
    }
  }

  return backupData;
}

function exportRoydelData() {
  const backupPackage = {
    appName: "Roydel School Operating System",
    version: BACKUP_FILE_VERSION,
    exportedAt: new Date().toISOString(),
    localStorage: getRoydelLocalStorageData()
  };

  const jsonText = JSON.stringify(backupPackage, null, 2);
  const blob = new Blob([jsonText], { type: "application/json" });

  const downloadUrl = URL.createObjectURL(blob);

  const todayStamp = new Date().toISOString().slice(0, 10);
  const fileName = `roydel-school-backup-${todayStamp}.json`;

  const downloadLink = document.createElement("a");
  downloadLink.href = downloadUrl;
  downloadLink.download = fileName;

  document.body.appendChild(downloadLink);
  downloadLink.click();
  document.body.removeChild(downloadLink);

  URL.revokeObjectURL(downloadUrl);
}

function importRoydelData(event) {
  const file = event.target.files[0];

  if (!file) {
    return;
  }

  const confirmImport = confirm(
    "Importing this backup will replace your current Roydel School saved data. Continue?"
  );

  if (!confirmImport) {
    event.target.value = "";
    return;
  }

  const reader = new FileReader();

  reader.onload = function () {
    try {
      const importedPackage = JSON.parse(reader.result);

      if (!importedPackage.localStorage) {
        alert("Invalid backup file. No localStorage data found.");
        event.target.value = "";
        return;
      }

      // Remove old Roydel dashboard data first.
      const keysToRemove = [];

      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);

        if (key && key.startsWith(ROYDEL_STORAGE_PREFIX)) {
          keysToRemove.push(key);
        }
      }

      keysToRemove.forEach((key) => localStorage.removeItem(key));

      // Restore imported Roydel dashboard data.
      Object.entries(importedPackage.localStorage).forEach(([key, value]) => {
        if (key.startsWith(ROYDEL_STORAGE_PREFIX)) {
          localStorage.setItem(key, value);
        }
      });

      alert("Backup imported successfully. The dashboard will refresh now.");
      window.location.reload();
    } catch (error) {
      console.error("Import failed:", error);
      alert("Import failed. Please select a valid Roydel School backup JSON file.");
    }

    event.target.value = "";
  };

  reader.readAsText(file);
}

// -----------------------------
// Utility Helpers
// -----------------------------

function createId() {
  if (window.crypto && crypto.randomUUID) {
    return crypto.randomUUID();
  }

  return `id-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function removePlaceholderText(value) {
  if (!value) {
    return "";
  }

  if (String(value).includes("PLACEHOLDER:")) {
    return "";
  }

  return value;
}
// ============================
// Mobile Hamburger Sidebar Menu
// ============================

const hamburgerBtn = document.getElementById("hamburgerBtn");
const sidebar = document.getElementById("sidebar");
const sidebarOverlay = document.getElementById("sidebarOverlay");
const closeSidebarBtn = document.getElementById("closeSidebarBtn");

function openSidebar() {
  sidebar.classList.add("sidebar-open");
  sidebarOverlay.classList.add("active");
  document.body.classList.add("menu-open");
  hamburgerBtn.setAttribute("aria-expanded", "true");
}

function closeSidebar() {
  sidebar.classList.remove("sidebar-open");
  sidebarOverlay.classList.remove("active");
  document.body.classList.remove("menu-open");
  hamburgerBtn.setAttribute("aria-expanded", "false");
}

if (hamburgerBtn && sidebar && sidebarOverlay && closeSidebarBtn) {
  hamburgerBtn.addEventListener("click", openSidebar);
  closeSidebarBtn.addEventListener("click", closeSidebar);
  sidebarOverlay.addEventListener("click", closeSidebar);

  // Close menu when pressing Escape
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeSidebar();
    }
  });

  // Close menu after clicking a sidebar link
  const sidebarLinks = sidebar.querySelectorAll("a");

  sidebarLinks.forEach(function (link) {
    link.addEventListener("click", closeSidebar);
  });
}