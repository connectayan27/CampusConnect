
/* Student portal interactions */

let studentUser, studentPage = "overview";

document.addEventListener("DOMContentLoaded", () => {
  studentUser = ccRequireRole("student");
  if (!studentUser) return;

  renderStudentShell();
  showStudentPage("overview");
});

function renderStudentShell() {
  const d = ccGet();
  const unread = d.notifications.filter(
    n => n.userId === studentUser.id && !n.read
  ).length;

  document.getElementById("app").innerHTML = `
  <div class="app-layout">
    <aside class="sidebar" id="sidebar">
      <div class="brand">
        <span class="brand-mark">CC</span>
        <span>CampusConnect</span>
      </div>

      <div class="side-user">
        <div class="avatar">${ccInitials(studentUser.name)}</div>
        <div>
          <strong>${studentUser.name}</strong>
          <small>Student · ${studentUser.id}</small>
        </div>
      </div>

      <nav class="nav-menu">
        <span class="nav-label">WORKSPACE</span>
        ${navItem("overview", "▦", "Home Dashboard")}
        ${navItem("ai", "✧", "AI Doubt Assistant")}
        ${navItem("ask", "＋", "Ask a Doubt")}
        ${navItem("teachers", "♙", "Find Teachers")}
        ${navItem("doubts", "▤", "My Doubts")}
        ${navItem("ratings", "☆", "Teacher Ratings")}
        ${navItem("notifications", "♧", `Notifications <i class="nav-count">${unread || ""}</i>`)}
        ${navItem("resources", "▣", "Study Resources")}
        ${navItem("profile", "◉", "Profile")}
      </nav>

      <div class="sidebar-bottom">
        <button class="nav-link" onclick="ccToggleTheme()">
          ◐ <span>Toggle theme</span>
        </button>
        <button class="nav-link" onclick="ccReset()">
          ↻ <span>Reset demo data</span>
        </button>
        <button class="nav-link logout-link" onclick="ccLogout()">
          ⇥ <span>Logout</span>
        </button>
      </div>
    </aside>

    <main class="main-area">
      <header class="topbar">
        <button class="mobile-menu icon-btn"
          onclick="document.getElementById('sidebar').classList.toggle('open')">
          ☰
        </button>

        <div>
          <span class="eyebrow">STUDENT PORTAL</span>
          <h2 id="pageTitle">Home Dashboard</h2>
        </div>

        <div class="top-actions">
          <button class="icon-btn" title="Notifications"
            onclick="showStudentPage('notifications')">♧</button>
          <div class="top-avatar">${ccInitials(studentUser.name)}</div>
        </div>
      </header>

      <section class="page-content" id="pageContent"></section>

      <footer class="app-footer">
        CampusConnect · Frontend demonstration · Your progress is saved in this browser
      </footer>
    </main>
  </div>`;

  document.body.dataset.theme = ccGet().theme || "light";
}

function navItem(key, icon, label) {
  return `
    <button class="nav-link ${studentPage === key ? "selected" : ""}"
      data-page="${key}"
      onclick="showStudentPage('${key}')">
      <span class="nav-icon">${icon}</span>
      <span>${label}</span>
    </button>`;
}

function setTitle(title) {
  document.getElementById("pageTitle").textContent = title;
}

/* CORRECTED PAGE NAVIGATION */

function showStudentPage(page) {
  studentPage = page;

  document.querySelectorAll(".nav-link[data-page]").forEach(b =>
    b.classList.toggle("selected", b.dataset.page === page)
  );

  const titles = {
    overview: "Home Dashboard",
    ai: "AI Doubt Assistant",
    ask: "Ask a Doubt",
    teachers: "Find Teachers",
    doubts: "My Doubts",
    ratings: "Teacher Ratings",
    notifications: "Notifications",
    resources: "Study Resources",
    profile: "My Profile"
  };

  setTitle(titles[page] || "Dashboard");

  // AI assistant uses bindAI(), not the undefined studentAI()
  if (page === "ai") {
    bindAI();
    return;
  }

  const views = {
    overview: studentOverview,
    ask: studentAsk,
    teachers: studentTeachers,
    doubts: studentDoubts,
    ratings: studentRatings,
    notifications: studentNotifications,
    resources: studentResources,
    profile: studentProfile
  };

  const pageContent = document.getElementById("pageContent");

  if (views[page]) {
    pageContent.innerHTML = views[page]();
  } else {
    pageContent.innerHTML = emptyState(
      "Page not found",
      "Please select another dashboard page."
    );
  }
}

/* HOME DASHBOARD */

function studentOverview() {
  const d = ccGet();
  const mine = d.doubts.filter(x => x.studentId === studentUser.id);
  const solved = mine.filter(x => x.status === "Resolved").length;
  const ratings = d.doubts
    .filter(x => x.studentId === studentUser.id && x.rating !== null)
    .map(x => x.rating);

  return `
  <div class="welcome-row">
    <div>
      <span class="eyebrow">YOUR LEARNING SPACE</span>
      <h1>Good day, ${studentUser.name.split(" ")[0]} 👋</h1>
      <p>Keep your learning moving forward. What would you like help with today?</p>
    </div>
    <button class="btn btn-primary" onclick="showStudentPage('ask')">
      ＋ Ask a doubt
    </button>
  </div>

  <div class="stats-grid">
    ${statCard("Total doubts", mine.length, "▤", "blue")}
    ${statCard("Solved doubts", solved, "✓", "green")}
    ${statCard("Pending doubts", mine.length - solved, "◷", "orange")}
    ${statCard("Your ratings given", ratings.length, "☆", "purple")}
  </div>

  <div class="content-grid">
    <section class="panel">
      <div class="panel-head">
        <div>
          <h3>Recent doubts</h3>
          <p>Your latest questions and their progress</p>
        </div>
        <button class="text-btn" onclick="showStudentPage('doubts')">
          View all →
        </button>
      </div>
      ${mine.length
        ? mine.slice().reverse().slice(0, 4).map(doubtRow).join("")
        : emptyState("No doubts yet", "Submit your first question to get started.")}
    </section>

    <section class="panel">
      <div class="panel-head">
        <div>
          <h3>Quick actions</h3>
          <p>Get help without losing momentum</p>
        </div>
      </div>

      <button class="quick-action" onclick="showStudentPage('ai')">
        <span class="quick-icon">✧</span>
        <span><b>Ask AI assistant</b><small>Get a quick concept explanation</small></span>
        <span>→</span>
      </button>

      <button class="quick-action" onclick="showStudentPage('teachers')">
        <span class="quick-icon">♙</span>
        <span><b>Find a teacher</b><small>Browse subject experts</small></span>
        <span>→</span>
      </button>

      <button class="quick-action" onclick="showStudentPage('resources')">
        <span class="quick-icon">▣</span>
        <span><b>Study resources</b><small>Explore useful learning links</small></span>
        <span>→</span>
      </button>
    </section>
  </div>

  <section class="panel announcement-panel">
    <div class="panel-head">
      <div>
        <h3>Campus announcements</h3>
        <p>Updates shared by your teachers</p>
      </div>
    </div>
    ${announcementList(d)}
  </section>`;
}

function statCard(label, value, icon, color) {
  return `
  <div class="stat-card">
    <div class="stat-top">
      <span>${label}</span>
      <span class="stat-icon ${color}">${icon}</span>
    </div>
    <strong>${value}</strong>
    <small>Updated from your activity</small>
  </div>`;
}

function emptyState(title, desc) {
  return `
  <div class="empty-state">
    <span>◇</span>
    <b>${title}</b>
    <p>${desc}</p>
  </div>`;
}

function doubtRow(x) {
  return `
  <div class="doubt-row">
    <div class="doubt-symbol">?</div>
    <div class="doubt-main">
      <b>${escapeHTML(x.title)}</b>
      <small>${escapeHTML(x.subject)} · ${ccDate(x.createdAt)}</small>
    </div>
    <span class="status ${x.status === "Resolved" ? "resolved" : "pending"}">
      ${x.status}
    </span>
    <button class="icon-btn" onclick="openStudentDoubt('${x.id}')">→</button>
  </div>`;
}

/* ASK A DOUBT */

function studentAsk() {
  const d = ccGet();
  const subjects = [
    ...new Set(
      d.users
        .filter(u => u.role === "teacher")
        .flatMap(t => (t.subjects || []).map(s => s.name))
    )
  ].sort();

  return `
  <div class="page-intro">
    <h1>Ask a doubt</h1>
    <p>Choose a subject and an available teacher who can help you.</p>
  </div>

  <div class="panel form-panel">
    <form id="doubtForm" class="form-stack">

      <label>Subject
        <select id="doubtSubject" required>
          <option value="">Select subject</option>
          ${subjects.map(s => `<option>${escapeHTML(s)}</option>`).join("")}
          ${CC_SUBJECTS.filter(s => !subjects.includes(s)).map(s => `<option>${s}</option>`).join("")}
        </select>
      </label>

      <div id="teacherChoices" class="teacher-choice-box">
        ${emptyState("Choose a subject", "Available teachers will appear here.")}
      </div>

      <label>Question title
        <input id="doubtTitle" required maxlength="100"
          placeholder="Summarize your question">
      </label>

      <label>Explain your doubt
        <textarea id="doubtQuestion" rows="5" required
          placeholder="Include what you have tried and where you got stuck..."></textarea>
      </label>

      <div class="form-row">
        <label>Priority
          <select id="doubtPriority">
            <option>Normal</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </label>

        <label>Academic level
          <input value="${escapeHTML(studentUser.semester || "Not specified")}" disabled>
        </label>
      </div>

      <button class="btn btn-primary" type="submit">Submit doubt →</button>
      <p id="doubtMessage" class="form-message"></p>
    </form>
  </div>`;
}

/* FIND TEACHERS */

function studentTeachers() {
  const d = ccGet();
  const teachers = d.users.filter(u => u.role === "teacher");

  return `
  <div class="page-intro">
    <h1>Meet your teachers</h1>
    <p>Find the right subject expert and send them a question.</p>
  </div>

  <div class="toolbar">
    <input id="teacherSearch"
      placeholder="Search teacher, ID, department or subject..."
      oninput="filterTeacherCards()">

    <select id="teacherFilter" onchange="filterTeacherCards()">
      <option value="">All subjects</option>
      ${[...new Set(teachers.flatMap(t => (t.subjects || []).map(s => s.name)))]
        .sort()
        .map(s => `<option>${escapeHTML(s)}</option>`).join("")}
    </select>
  </div>

  <div class="teacher-grid" id="teacherGrid">
    ${teachers.map(teacherCard).join("")}
  </div>`;
}

function teacherCard(t) {
  const d = ccGet();
  const stats = ccTeacherStats(d, t.id);
  const subjects = t.subjects || [];
  const available = subjects.filter(s => s.available);

  return `
  <article class="teacher-card"
    data-search="${escapeHTML((t.name + " " + t.id + " " + t.department + " " + subjects.map(s => s.name).join(" ")).toLowerCase())}"
    data-subjects="${escapeHTML(subjects.map(s => s.name).join("|"))}">

    <div class="teacher-card-top">
      <div class="avatar avatar-large">${ccInitials(t.name)}</div>
      <span class="availability ${available.length ? "online" : "offline"}">
        ${available.length ? "Available" : "Unavailable"}
      </span>
    </div>

    <h3>${escapeHTML(t.name)}</h3>
    <p class="teacher-dept">
      ${escapeHTML(t.department)} · ${escapeHTML(t.id)}
    </p>

    <div class="subject-tags">
      ${subjects.map(s => `
        <span class="tag ${s.available ? "" : "tag-muted"}">
          ${escapeHTML(s.name)}
        </span>`).join("") || "No subjects added"}
    </div>

    <div class="teacher-metrics">
      <span><b>${stats.total}</b><small>Doubts</small></span>
      <span><b>${stats.solved}</b><small>Solved</small></span>
      <span><b>${stats.rating ? stats.rating.toFixed(1) : "—"} ★</b><small>Rating</small></span>
    </div>

    <div class="card-actions">
      <button class="btn btn-outline btn-small"
        onclick="viewTeacher('${t.id}')">View profile</button>
      <button class="btn btn-primary btn-small"
        onclick="startDoubtFor('${t.id}')">Ask doubt</button>
    </div>
  </article>`;
}

/* MY DOUBTS */

function studentDoubts() {
  const mine = ccGet().doubts
    .filter(x => x.studentId === studentUser.id)
    .slice().reverse();

  return `
  <div class="page-intro">
    <h1>My doubts</h1>
    <p>Follow your questions, teacher replies and resolutions.</p>
  </div>

  <div class="panel">
    <div class="toolbar">
      <input id="doubtSearch" placeholder="Search your doubts..."
        oninput="filterMyDoubts()">
      <select id="doubtStatus" onchange="filterMyDoubts()">
        <option value="">All statuses</option>
        <option>Pending</option>
        <option>Resolved</option>
      </select>
    </div>

    <div id="myDoubtList">
      ${mine.map(doubtRow).join("") ||
        emptyState("Nothing here yet", "Your submitted doubts will appear here.")}
    </div>
  </div>`;
}

/* TEACHER RATINGS */

function studentRatings() {
  const d = ccGet();
  const mine = d.doubts.filter(x => x.studentId === studentUser.id);

  return `
  <div class="page-intro">
    <h1>Teacher ratings</h1>
    <p>Share feedback after a teacher has answered your doubt.</p>
  </div>

  <div class="panel">
    ${mine.map(x => {
      const t = d.users.find(u => u.id === x.teacherId);

      return `
      <div class="rating-row">
        <div>
          <b>${escapeHTML(t?.name || "Teacher")}</b>
          <small>${escapeHTML(x.title)} · ${x.status}</small>
        </div>

        ${x.status === "Resolved"
          ? (x.rating
            ? `<span class="rating-stars">
                ${"★".repeat(x.rating)}${"☆".repeat(5 - x.rating)}
                <small>${x.rating}/5</small>
              </span>`
            : `<button class="btn btn-primary btn-small"
                onclick="rateDoubt('${x.id}')">Rate teacher</button>`)
          : `<span class="muted">Available after reply</span>`}
      </div>`;
    }).join("") || emptyState("No ratings yet", "Resolve a doubt to rate the teacher.")}
  </div>`;
}

/* NOTIFICATIONS */

function studentNotifications() {
  const d = ccGet();
  const items = d.notifications.filter(n => n.userId === studentUser.id);

  ccUpdate(x => x.notifications.forEach(n => {
    if (n.userId === studentUser.id) n.read = true;
  }));

  return `
  <div class="page-intro">
    <h1>Notifications</h1>
    <p>Updates about your doubts and campus activity.</p>
  </div>

  <div class="panel">
    ${items.map(n => `
      <div class="notification-row">
        <span class="notification-dot ${n.read ? "read" : ""}"></span>
        <div>
          <b>${escapeHTML(n.text)}</b>
          <small>${ccDate(n.at)}</small>
        </div>
      </div>
    `).join("") || emptyState("You're all caught up", "New updates will appear here.")}
  </div>`;
}

/* STUDY RESOURCES */

function studentResources() {
  const d = ccGet();

  return `
  <div class="page-intro">
    <h1>Study resources</h1>
    <p>Useful subject-wise learning links shared for the demo.</p>
  </div>

  <div class="resource-grid">
    ${d.resources.map(r => `
      <article class="resource-card">
        <span class="resource-icon">▣</span>
        <span class="tag">${escapeHTML(r.subject)}</span>
        <h3>${escapeHTML(r.title)}</h3>
        <p>${escapeHTML(r.type)}</p>
        <a class="btn btn-outline btn-small"
          href="${r.url}" target="_blank" rel="noopener">
          Open resource ↗
        </a>
      </article>
    `).join("")}
  </div>`;
}

/* STUDENT PROFILE */

function studentProfile() {
  return `
  <div class="page-intro">
    <h1>My profile</h1>
    <p>Keep your student details up to date.</p>
  </div>

  <div class="panel form-panel">
    <form id="studentProfileForm" class="form-stack">

      <label>Full name
        <input name="name" required value="${escapeHTML(studentUser.name)}">
      </label>

      <label>Email
        <input name="email" type="email" required
          value="${escapeHTML(studentUser.email)}">
      </label>

      <label>Department
        <input name="department"
          value="${escapeHTML(studentUser.department || "")}">
      </label>

      <label>Semester
        <input name="semester"
          value="${escapeHTML(studentUser.semester || "")}">
      </label>

      <button class="btn btn-primary">Save profile</button>
      <p id="profileMessage" class="form-message"></p>
    </form>
  </div>`;
}

/* ANNOUNCEMENTS */

function announcementList(d) {
  return d.announcements.slice().reverse().map(a => `
    <div class="announcement-row">
      <span class="announcement-icon">✦</span>
      <div>
        <b>${escapeHTML(a.title)}</b>
        <p>${escapeHTML(a.body)}</p>
        <small>
          ${escapeHTML(a.subject)} · ${escapeHTML(a.teacherName)} · ${ccDate(a.at)}
        </small>
      </div>
    </div>
  `).join("") || emptyState("No announcements", "Teacher announcements will appear here.");
}

/* AI DOUBT ASSISTANT */

function bindAI() {
  const d = ccGet();
  const history = d.chats[studentUser.id] || [];

  const html = `
  <div class="page-intro">
    <h1>AI doubt assistant</h1>
    <p>
      Ask a quick academic question. This is a simulated assistant
      for the frontend demo.
    </p>
  </div>

  <div class="chat-layout">
    <aside class="chat-history panel">
      <div class="panel-head">
        <h3>Conversations</h3>
        <button class="text-btn" id="clearChat">Clear</button>
      </div>

      <div class="chat-history-item active">Current conversation</div>

      <p class="demo-disclaimer">
        Demo mode · Responses are sample guidance, not a live AI model.
      </p>
    </aside>

    <section class="chat-panel panel">
      <div class="chat-top">
        <div class="avatar">AI</div>
        <div>
          <b>CampusConnect Assistant</b>
          <small><span class="live-dot"></span> Demo assistant</small>
        </div>
      </div>

      <div class="chat-messages" id="chatMessages">
        ${history.map(m => `
          <div class="chat-bubble ${m.role}">
            ${escapeHTML(m.text).replace(/\n/g, "<br>")}
          </div>
        `).join("") || `
          <div class="assistant-welcome">
            <span>✧</span>
            <h3>What are you learning today?</h3>
            <p>Choose a subject, then ask your question.</p>
          </div>
        `}
      </div>

      <form id="chatForm" class="chat-compose">
        <select id="aiSubject">
          ${["Mathematics", "Physics", "Chemistry", "Computer Science", "Programming", "English"]
            .map(s => `<option>${s}</option>`).join("")}
        </select>

        <input id="aiQuestion"
          placeholder="Type your academic question..." required>

        <button class="btn btn-primary" type="submit">Send ↑</button>
      </form>
    </section>
  </div>`;

  document.getElementById("pageContent").innerHTML = html;

  document.getElementById("chatForm").onsubmit = e => {
    e.preventDefault();

    const q = document.getElementById("aiQuestion").value.trim();
    const subject = document.getElementById("aiSubject").value;

    if (!q) return;

    const answer = ccDemoAnswer(q, subject);

    ccUpdate(x => {
      x.chats[studentUser.id] = x.chats[studentUser.id] || [];
      x.chats[studentUser.id].push(
        { role: "user", text: q },
        { role: "assistant", text: answer }
      );
    });

    bindAI();
    document.getElementById("chatMessages").scrollTop = 99999;
  };

  document.getElementById("clearChat").onclick = () => {
    ccUpdate(x => delete x.chats[studentUser.id]);
    bindAI();
  };
}

/* SEARCH AND FILTER */

function filterTeacherCards() {
  const q = document.getElementById("teacherSearch").value.toLowerCase();
  const s = document.getElementById("teacherFilter").value;

  document.querySelectorAll(".teacher-card").forEach(c =>
    c.classList.toggle(
      "hidden",
      !(c.dataset.search.includes(q) &&
        (!s || c.dataset.subjects.split("|").includes(s)))
    )
  );
}

function filterMyDoubts() {
  const q = document.getElementById("doubtSearch").value.toLowerCase();
  const s = document.getElementById("doubtStatus").value;

  document.querySelectorAll("#myDoubtList .doubt-row").forEach(row =>
    row.classList.toggle(
      "hidden",
      !(row.textContent.toLowerCase().includes(q) &&
        (!s || row.textContent.includes(s)))
    )
  );
}

/* STUDENT ACTIONS */

function bindStudentActions() {
  const subject = document.getElementById("doubtSubject");

  if (subject) {
    subject.onchange = () => {
      const d = ccGet();

      const eligible = d.users.filter(t =>
        t.role === "teacher" &&
        (t.subjects || []).some(s =>
          s.name === subject.value && s.available
        )
      );

      document.getElementById("teacherChoices").innerHTML =
        eligible.length
          ? `
            <label>Choose an available teacher</label>
            <div class="teacher-radio-list">
              ${eligible.map(t => `
                <label>
                  <input type="radio" name="assignedTeacher"
                    value="${t.id}" required>
                  <span>
                    <b>${escapeHTML(t.name)}</b>
                    <small>
                      ${escapeHTML(t.department)} ·
                      ${(t.subjects || [])
                        .filter(s => s.name === subject.value)
                        .map(s => s.level).join(", ")}
                    </small>
                  </span>
                </label>
              `).join("")}
            </div>`
          : emptyState(
              "No available teacher",
              "Try another subject or contact your department."
            );
    };
  }

  const form = document.getElementById("doubtForm");

  if (form) {
    form.onsubmit = e => {
      e.preventDefault();

      const d = ccGet();

      const teacherId = document.querySelector(
        'input[name="assignedTeacher"]:checked'
      )?.value;

      const subject = document.getElementById("doubtSubject").value;
      const msg = document.getElementById("doubtMessage");

      if (!teacherId) {
        msg.textContent = "Select an available teacher for this subject.";
        msg.className = "form-message error";
        return;
      }

      const teacher = d.users.find(t => t.id === teacherId);

      if (!teacher?.subjects?.some(s =>
        s.name === subject && s.available
      )) {
        msg.textContent =
          "That teacher is not currently offering this subject. Refresh and choose again.";
        msg.className = "form-message error";
        return;
      }

      const item = {
        id: ccId("D"),
        studentId: studentUser.id,
        studentName: studentUser.name,
        teacherId,
        subject,
        title: document.getElementById("doubtTitle").value.trim(),
        question: document.getElementById("doubtQuestion").value.trim(),
        priority: document.getElementById("doubtPriority").value,
        status: "Pending",
        createdAt: new Date().toISOString(),
        replies: [],
        rating: null,
        feedback: ""
      };

      d.doubts.push(item);

      d.notifications.unshift({
        id: ccId("N"),
        userId: teacherId,
        text: `New ${item.priority.toLowerCase()} priority doubt from ${studentUser.name}: ${item.title}`,
        read: false,
        at: new Date().toISOString()
      });

      ccSave(d);
      showStudentPage("doubts");
    };
  }

  const pf = document.getElementById("studentProfileForm");

  if (pf) {
    pf.onsubmit = e => {
      e.preventDefault();

      const fd = new FormData(pf);

      ccUpdate(d => {
        const u = d.users.find(x => x.id === studentUser.id);

        u.name = fd.get("name");
        u.email = fd.get("email");
        u.department = fd.get("department");
        u.semester = fd.get("semester");
      });

      studentUser = ccCurrentUser();

      document.getElementById("profileMessage").textContent =
        "Profile saved.";
    };
  }
}

/* DOUBT DETAILS */

function openStudentDoubt(id) {
  const x = ccGet().doubts.find(d => d.id === id);
  if (!x) return;

  const t = ccGet().users.find(u => u.id === x.teacherId);

  document.getElementById("pageContent").innerHTML = `
  <button class="text-btn" onclick="showStudentPage('doubts')">
    ← Back to my doubts
  </button>

  <div class="panel detail-panel">
    <div class="detail-head">
      <div>
        <span class="tag">${escapeHTML(x.subject)}</span>
        <h2>${escapeHTML(x.title)}</h2>
        <small>To ${escapeHTML(t?.name || "Teacher")} · ${ccDate(x.createdAt)}</small>
      </div>

      <span class="status ${x.status === "Resolved" ? "resolved" : "pending"}">
        ${x.status}
      </span>
    </div>

    <h4>Your question</h4>
    <p class="detail-question">${escapeHTML(x.question)}</p>

    <h4>Conversation</h4>

    ${x.replies.map(r => `
      <div class="reply-card">
        <b>${escapeHTML(r.name)}</b>
        <small>${ccDate(r.at)}</small>
        <p>${escapeHTML(r.text)}</p>
      </div>
    `).join("") || emptyState("Waiting for a reply", "Your teacher's response will appear here.")}

    ${x.status === "Resolved" && !x.rating
      ? `
        <div class="feedback-box">
          <h4>Rate this response</h4>

          <div class="rating-select" id="ratingSelect">
            ${[1, 2, 3, 4, 5].map(n => `
              <button onclick="submitRating('${x.id}',${n})"
                aria-label="${n} stars">${n} ★</button>
            `).join("")}
          </div>

          <textarea id="feedbackText" rows="2"
            placeholder="Optional feedback for your teacher"></textarea>
        </div>`
      : x.rating
        ? `
          <p class="rating-stars">
            Your rating:
            ${"★".repeat(x.rating)}${"☆".repeat(5 - x.rating)} / 5
          </p>
          <p>${escapeHTML(x.feedback || "")}</p>`
        : ""}
  </div>`;
}

/* TEACHER PROFILE */

function viewTeacher(id) {
  const d = ccGet();
  const t = d.users.find(u => u.id === id);
  const s = ccTeacherStats(d, id);

  if (!t) return;

  document.getElementById("pageContent").innerHTML = `
  <button class="text-btn" onclick="showStudentPage('teachers')">
    ← Back to teachers
  </button>

  <div class="panel teacher-profile">
    <div class="avatar avatar-large">${ccInitials(t.name)}</div>

    <h2>${escapeHTML(t.name)}</h2>
    <p>${escapeHTML(t.department)} · ${escapeHTML(t.id)}</p>

    <p>
      ${escapeHTML(t.qualification || "")}
      ${t.experience ? "· " + escapeHTML(t.experience) : ""}
    </p>

    <div class="stats-grid compact">
      ${statCard("Doubts", s.total, "▤", "blue")}
      ${statCard("Solved", s.solved, "✓", "green")}
      ${statCard("Pending", s.pending, "◷", "orange")}
      ${statCard("Rating", s.rating ? s.rating.toFixed(1) + " ★" : "—", "☆", "purple")}
    </div>

    <h3>Subjects offered</h3>

    <div class="subject-tags">
      ${(t.subjects || []).map(a => `
        <span class="tag ${a.available ? "" : "tag-muted"}">
          ${escapeHTML(a.name)} · ${a.available ? "Available" : "Unavailable"}
        </span>
      `).join("")}
    </div>

    <button class="btn btn-primary"
      onclick="startDoubtFor('${t.id}')">Ask this teacher</button>
  </div>`;
}

/* START DOUBT WITH SELECTED TEACHER */

function startDoubtFor(id) {
  showStudentPage("ask");

  setTimeout(() => {
    const t = ccGet().users.find(u => u.id === id);
    const first = t?.subjects?.find(s => s.available);

    if (first) {
      document.getElementById("doubtSubject").value = first.name;

      document.getElementById("doubtSubject").dispatchEvent(
        new Event("change")
      );

      setTimeout(() => {
        const radio = document.querySelector(
          `input[name="assignedTeacher"][value="${id}"]`
        );

        if (radio) radio.checked = true;
      }, 0);
    }
  }, 0);
}

/* RATINGS */

function rateDoubt(id) {
  openStudentDoubt(id);
}

function submitRating(id, rating) {
  ccUpdate(d => {
    const x = d.doubts.find(z => z.id === id);

    if (
      x &&
      x.studentId === studentUser.id &&
      x.status === "Resolved"
    ) {
      x.rating = rating;
      x.feedback =
        document.getElementById("feedbackText")?.value || "";

      ccNotify(
        x.teacherId,
        `${studentUser.name} rated your response ${rating}/5.`
      );
    }
  });

  openStudentDoubt(id);
}

/* THEME */

function ccToggleTheme() {
  ccUpdate(d =>
    d.theme = d.theme === "dark" ? "light" : "dark"
  );

  document.body.dataset.theme = ccGet().theme;
}

/* HTML ESCAPING */

function escapeHTML(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[c]));
}

/* FINAL PAGE HANDLER */

const oldShowStudentPage = showStudentPage;

showStudentPage = function(page) {
  oldShowStudentPage(page);
  bindStudentActions();
};
