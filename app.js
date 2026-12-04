(() => {
  const STORAGE_KEY = "civicresolve_complaints_v2";
  const DEMO_USERS_KEY = "civicresolve_users_v2";
  const DEMO_SESSION_KEY = "civicresolve_session_v2";
  const DEMO_NOTIFS_KEY = "civicresolve_notifs_v2";
  const DEMO_CATS_KEY = "civicresolve_categories_v2";
  const DEMO_DEPTS_KEY = "civicresolve_departments_v2";
  const DEMO_CONTACT_KEY = "civicresolve_contact_v2";
  const REMEMBER_KEY = "civicresolve_remember_v2";

  const DEFAULT_DEPARTMENTS = [
    { id: 1, name: "Roads & Public Works", description: "Road repair, potholes, footpaths, and traffic signage.", contact_email: "roads@civicportal.org" },
    { id: 2, name: "Water & Sewerage Board", description: "Drinking water supply, pipeline leaks, and drainage maintenance.", contact_email: "water@civicportal.org" },
    { id: 3, name: "Electricity & Street Lighting", description: "Power distribution faults, street lighting, and electrical safety.", contact_email: "power@civicportal.org" },
    { id: 4, name: "Sanitation & Waste Management", description: "Waste collection, street sweeping, and public hygiene.", contact_email: "sanitation@civicportal.org" },
    { id: 5, name: "Public Safety & Civic Enforcement", description: "Neighborhood safety hazards and civic compliance.", contact_email: "safety@civicportal.org" },
    { id: 6, name: "Environmental & Noise Control", description: "Noise pollution monitoring and environmental concerns.", contact_email: "environment@civicportal.org" }
  ];

  const DEFAULT_CATEGORIES = [
    { id: 1, name: "Road and Transportation", default_department: "Roads & Public Works", is_active: 1 },
    { id: 2, name: "Water Supply", default_department: "Water & Sewerage Board", is_active: 1 },
    { id: 3, name: "Electricity", default_department: "Electricity & Street Lighting", is_active: 1 },
    { id: 4, name: "Garbage and Waste Management", default_department: "Sanitation & Waste Management", is_active: 1 },
    { id: 5, name: "Drainage and Sewage", default_department: "Water & Sewerage Board", is_active: 1 },
    { id: 6, name: "Street Lights", default_department: "Electricity & Street Lighting", is_active: 1 },
    { id: 7, name: "Public Safety", default_department: "Public Safety & Civic Enforcement", is_active: 1 },
    { id: 8, name: "Sanitation", default_department: "Sanitation & Waste Management", is_active: 1 },
    { id: 9, name: "Noise Pollution", default_department: "Environmental & Noise Control", is_active: 1 },
    { id: 10, name: "Other Issues", default_department: "Public Safety & Civic Enforcement", is_active: 1 }
  ];

  const SAMPLE_COMPLAINTS = [
    {
      id: "CR-2026-1001",
      userId: 2,
      title: "Street lights non-functional along Oakwood Avenue",
      category: "Street Lights",
      description: "Four consecutive street light poles near the Oakwood Avenue pedestrian crossing have been out for three nights, creating low visibility for commuters.",
      location: "Oakwood Avenue, Near Central Park Gate",
      city: "Metro City",
      pincode: "400002",
      incidentDate: "2026-11-18",
      contactNumber: "9876543210",
      priority: "High",
      reporter: "Aarav Mehta",
      status: "In Progress",
      department: "Electricity & Street Lighting",
      remark: "Field electrical crew dispatched to replace faulty feeder relay and LED drivers.",
      photo: "",
      isSample: true,
      createdAt: "18 Nov 2026, 10:15 AM",
      createdAtIso: "2026-11-18",
      history: [
        { status: "Submitted", department: "Pending Assignment", remark: "Complaint registered by citizen.", changedBy: "Aarav Mehta", date: "18 Nov 2026, 10:15 AM" },
        { status: "Under Review", department: "Electricity & Street Lighting", remark: "Reviewed and routed to Electricity & Street Lighting.", changedBy: "Civic Portal Administrator", date: "18 Nov 2026, 12:30 PM" },
        { status: "In Progress", department: "Electricity & Street Lighting", remark: "Field electrical crew dispatched to replace faulty feeder relay and LED drivers.", changedBy: "Civic Portal Administrator", date: "19 Nov 2026, 09:20 AM" }
      ]
    },
    {
      id: "CR-2026-1002",
      userId: 2,
      title: "Main water supply valve leakage near Greenview Apartments",
      category: "Water Supply",
      description: "Continuous clean water seepage from the underground junction valve causing water pooling along the residential service lane.",
      location: "14 Maple Street, Greenview Apartments",
      city: "Metro City",
      pincode: "400002",
      incidentDate: "2026-11-21",
      contactNumber: "9876543210",
      priority: "High",
      reporter: "Aarav Mehta",
      status: "Under Review",
      department: "Water & Sewerage Board",
      remark: "Assigned to Zone-2 water maintenance engineer for pressure inspection.",
      photo: "",
      isSample: true,
      createdAt: "21 Nov 2026, 08:40 AM",
      createdAtIso: "2026-11-21",
      history: [
        { status: "Submitted", department: "Pending Assignment", remark: "Complaint registered by citizen.", changedBy: "Aarav Mehta", date: "21 Nov 2026, 08:40 AM" },
        { status: "Under Review", department: "Water & Sewerage Board", remark: "Assigned to Zone-2 water maintenance engineer for pressure inspection.", changedBy: "Civic Portal Administrator", date: "21 Nov 2026, 11:05 AM" }
      ]
    },
    {
      id: "CR-2026-1003",
      userId: null,
      title: "Blocked roadside storm drain on Riverside Boulevard",
      category: "Drainage and Sewage",
      description: "Heavy silt and plastic debris blocking the stormwater grate near the Riverside bus stop, causing waterlogging after rain.",
      location: "Riverside Boulevard, Sector 4 Crossing",
      city: "Metro City",
      pincode: "400005",
      incidentDate: "2026-11-12",
      contactNumber: "9822334455",
      priority: "Medium",
      reporter: "Priya Nair",
      status: "Resolved",
      department: "Water & Sewerage Board",
      remark: "Drainage grate cleared, silt removed, and flow verified by inspection team.",
      photo: "",
      isSample: true,
      createdAt: "12 Nov 2026, 04:20 PM",
      createdAtIso: "2026-11-12",
      history: [
        { status: "Submitted", department: "Pending Assignment", remark: "Complaint registered by citizen.", changedBy: "Priya Nair", date: "12 Nov 2026, 04:20 PM" },
        { status: "In Progress", department: "Water & Sewerage Board", remark: "Desilting crew deployed to Riverside Boulevard.", changedBy: "Civic Portal Administrator", date: "13 Nov 2026, 09:00 AM" },
        { status: "Resolved", department: "Water & Sewerage Board", remark: "Drainage grate cleared, silt removed, and flow verified by inspection team.", changedBy: "Civic Portal Administrator", date: "14 Nov 2026, 03:45 PM" }
      ]
    },
    {
      id: "CR-2026-1004",
      userId: null,
      title: "Missed garbage collection pickup in Brookside Ward",
      category: "Garbage and Waste Management",
      description: "Door-to-door dry and wet waste collection vehicle skipped Brookside Lane 3 for two consecutive mornings.",
      location: "Brookside Lane 3, North Ward",
      city: "Metro City",
      pincode: "400008",
      incidentDate: "2026-11-25",
      contactNumber: "9811223344",
      priority: "Medium",
      reporter: "Vikram Kulkarni",
      status: "Submitted",
      department: "Pending Assignment",
      remark: "",
      photo: "",
      isSample: true,
      createdAt: "25 Nov 2026, 09:05 AM",
      createdAtIso: "2026-11-25",
      history: [
        { status: "Submitted", department: "Pending Assignment", remark: "Complaint registered by citizen.", changedBy: "Vikram Kulkarni", date: "25 Nov 2026, 09:05 AM" }
      ]
    },
    {
      id: "CR-2026-1005",
      userId: null,
      title: "Deep pothole near Westgate Market intersection",
      category: "Road and Transportation",
      description: "A wide pothole at the turn into Westgate Market is slowing traffic and posing a hazard to two-wheelers.",
      location: "Westgate Market Main Road",
      city: "Metro City",
      pincode: "400003",
      incidentDate: "2026-10-15",
      contactNumber: "9833445566",
      priority: "High",
      reporter: "Neha Sharma",
      status: "Resolved",
      department: "Roads & Public Works",
      remark: "Road patch resurfacing completed and cured; traffic flow restored.",
      photo: "",
      isSample: true,
      createdAt: "15 Oct 2026, 11:30 AM",
      createdAtIso: "2026-10-15",
      history: [
        { status: "Submitted", department: "Pending Assignment", remark: "Complaint registered by citizen.", changedBy: "Neha Sharma", date: "15 Oct 2026, 11:30 AM" },
        { status: "Resolved", department: "Roads & Public Works", remark: "Road patch resurfacing completed and cured; traffic flow restored.", changedBy: "Civic Portal Administrator", date: "17 Oct 2026, 05:10 PM" }
      ]
    }
  ];

  const DEFAULT_DEMO_USERS = [
    {
      id: 1,
      full_name: "Civic Portal Administrator",
      email: "admin@civicportal.org",
      mobile: "9800000001",
      password: "admin123",
      address: "120 Central Civic Complex",
      city: "Metro City",
      pincode: "400001",
      role: "admin"
    },
    {
      id: 2,
      full_name: "Aarav Mehta",
      email: "citizen@civicportal.org",
      mobile: "9876543210",
      password: "citizen123",
      address: "42 Oakwood Residency, Maple Street",
      city: "Metro City",
      pincode: "400002",
      role: "resident"
    }
  ];

  const DEFAULT_NOTIFICATIONS = [
    {
      id: 1,
      userId: 2,
      trackingCode: "CR-2026-1001",
      title: "Complaint In Progress (CR-2026-1001)",
      message: "Your complaint CR-2026-1001 has been assigned to Electricity & Street Lighting and is now In Progress.",
      isRead: false,
      createdAt: "19 Nov 2026, 09:20 AM"
    },
    {
      id: 2,
      userId: 2,
      trackingCode: "CR-2026-1002",
      title: "Complaint Under Review (CR-2026-1002)",
      message: "Your complaint CR-2026-1002 is currently Under Review by Water & Sewerage Board.",
      isRead: false,
      createdAt: "21 Nov 2026, 11:05 AM"
    }
  ];

  const pageName = document.body.dataset.page || "home";
  let usePhpBackend = false;
  let currentUser = null;
  let complaints = loadStore(STORAGE_KEY, SAMPLE_COMPLAINTS);
  let demoCategories = loadStore(DEMO_CATS_KEY, DEFAULT_CATEGORIES);
  let demoDepartments = loadStore(DEMO_DEPTS_KEY, DEFAULT_DEPARTMENTS);
  let demoNotifications = loadStore(DEMO_NOTIFS_KEY, DEFAULT_NOTIFICATIONS);
  let liveStats = null;
  let adminOverviewCache = null;

  function loadStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return structuredClone(fallback);
  }

  function saveStore(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
    } catch (_) {}
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(DEMO_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function saveSession(user) {
    try {
      if (user) localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(user));
      else localStorage.removeItem(DEMO_SESSION_KEY);
    } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function statusClassName(status) {
    if (status === "Under Review") return "status-under-review";
    if (status === "In Progress") return "status-in-progress";
    if (status === "Resolved") return "status-resolved";
    return "status-submitted";
  }

  function priorityClassName(priority) {
    if (priority === "High") return "priority-high";
    if (priority === "Low") return "priority-low";
    return "priority-medium";
  }

  function formatNow() {
    const now = new Date();
    return now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) +
      ", " + now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  }

  function setToast(el, msg, isError = false) {
    if (!el) return;
    el.textContent = msg;
    el.classList.toggle("error", Boolean(isError));
  }

  // --- Shared Navigation & Password Toggles ---
  function initPasswordToggles() {
    document.querySelectorAll(".toggle-pass-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.dataset.toggleTarget;
        const input = targetId ? document.getElementById(targetId) : null;
        if (!input) return;
        const isPass = input.type === "password";
        input.type = isPass ? "text" : "password";
        btn.setAttribute("aria-label", isPass ? "Hide password" : "Show password");
      });
    });
  }

  async function performLogout() {
    if (usePhpBackend) {
      try {
        await fetch("php/auth.php?action=logout", { method: "POST", credentials: "same-origin" });
      } catch (_) {}
    }
    currentUser = null;
    saveSession(null);
    syncNavbarAuth();
    window.location.href = "index.html";
  }

  function initNavigation() {
    const navToggle = document.getElementById("navToggle");
    const mainNav = document.getElementById("mainNav");
    navToggle?.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    document.getElementById("navLogoutBtn")?.addEventListener("click", performLogout);
    document.getElementById("sidebarLogoutBtn")?.addEventListener("click", performLogout);
    document.getElementById("adminSidebarLogout")?.addEventListener("click", performLogout);
  }

  function syncNavbarAuth() {
    const userBadge = document.getElementById("navUserBadge");
    const loginLink = document.getElementById("navLoginLink");
    const registerLink = document.getElementById("navRegisterLink");
    const logoutBtn = document.getElementById("navLogoutBtn");
    const dashLink = document.getElementById("navDashboardLink");
    const modeBadge = document.getElementById("backendModeBadge");

    if (modeBadge) {
      modeBadge.textContent = usePhpBackend ? "Live Mode: PHP + MySQL" : "Demo Mode: Local Storage";
      modeBadge.classList.toggle("live", usePhpBackend);
    }

    if (currentUser) {
      if (userBadge) {
        const label = currentUser.role === "admin" ? "Admin" : "Citizen";
        userBadge.textContent = `${currentUser.full_name} (${label})`;
        userBadge.classList.remove("hidden");
      }
      if (dashLink) {
        dashLink.classList.toggle("hidden", currentUser.role === "admin");
      }
      loginLink?.classList.add("hidden");
      registerLink?.classList.add("hidden");
      logoutBtn?.classList.remove("hidden");
    } else {
      userBadge?.classList.add("hidden");
      dashLink?.classList.add("hidden");
      loginLink?.classList.remove("hidden");
      registerLink?.classList.remove("hidden");
      logoutBtn?.classList.add("hidden");
    }
  }

  // --- Backend Detection ---
  async function detectBackendAndSync() {
    if (window.location.protocol !== "file:") {
      try {
        const res = await fetch("php/complaints.php", { credentials: "same-origin" });
        const contentType = res.headers.get("content-type") || "";
        if (contentType.includes("application/json")) {
          const data = await res.json();
          if (res.ok && data.ok && Array.isArray(data.complaints)) {
            usePhpBackend = true;
            complaints = data.complaints;
            liveStats = data.stats || null;
            await fetchPhpSession();
            syncNavbarAuth();
            return;
          }
        }
      } catch (_) {}
    }

    usePhpBackend = false;
    currentUser = loadSession();
    syncNavbarAuth();
  }

  async function fetchPhpSession() {
    try {
      const res = await fetch("php/auth.php?action=me", { credentials: "same-origin" });
      const data = await res.json();
      currentUser = res.ok && data.ok ? (data.user || null) : null;
    } catch (_) {
      currentUser = null;
    }
  }

  async function reloadBackendComplaints() {
    if (!usePhpBackend) return;
    const res = await fetch("php/complaints.php", { credentials: "same-origin" });
    const data = await res.json();
    if (res.ok && data.ok && Array.isArray(data.complaints)) {
      complaints = data.complaints;
      liveStats = data.stats || null;
    }
  }

  // --- Stats & Shared Renderers ---
  function computeStats() {
    if (usePhpBackend && liveStats) {
      return liveStats;
    }
    const users = loadStore(DEMO_USERS_KEY, DEFAULT_DEMO_USERS);
    const total = complaints.length;
    const submitted = complaints.filter((c) => c.status === "Submitted").length;
    const underReview = complaints.filter((c) => c.status === "Under Review").length;
    const inProgress = complaints.filter((c) => c.status === "In Progress").length;
    const resolved = complaints.filter((c) => c.status === "Resolved").length;
    const citizens = users.filter((u) => u.role === "resident").length;
    return {
      total,
      submitted,
      underReview,
      pending: submitted + underReview,
      inProgress,
      resolved,
      citizens
    };
  }

  function renderStats() {
    const s = computeStats();
    const map = {
      statTotal: s.total,
      statSubmitted: s.submitted,
      statNew: s.submitted,
      statPending: s.pending,
      statProgress: s.inProgress,
      statResolved: s.resolved,
      statCitizens: s.citizens
    };
    Object.entries(map).forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.textContent = String(val ?? 0);
    });
  }

  function renderTimelineHtml(status) {
    const steps = [
      { key: "Submitted", num: 1, title: "Complaint Submitted", sub: "Logged in portal", cls: "done-submitted" },
      { key: "Under Review", num: 2, title: "Under Review", sub: "Department check", cls: "done-review" },
      { key: "In Progress", num: 3, title: "In Progress", sub: "Field action active", cls: "done-progress" },
      { key: "Resolved", num: 4, title: "Resolved", sub: "Issue closed", cls: "done-resolved" }
    ];
    const activeIdx = Math.max(0, steps.findIndex((st) => st.key === status));
    return `
      <div class="timeline-stepper" role="list" aria-label="Complaint progress timeline">
        ${steps.map((st, idx) => `
          <div class="timeline-step ${idx <= activeIdx ? st.cls : ""}" role="listitem">
            <div class="timeline-dot">${idx <= activeIdx ? "✓" : st.num}</div>
            <strong>${st.title}</strong>
            <small>${st.sub}</small>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderComplaintDetailsHtml(c) {
    const loc = [c.location, c.city, c.pincode].filter(Boolean).join(", ");
    const history = Array.isArray(c.history) && c.history.length
      ? c.history
      : [{ status: c.status, department: c.department || "Pending Assignment", remark: c.remark || "Initial registration.", changedBy: c.reporter, date: c.createdAt }];

    return `
      <div>
        <div class="complaint-top" style="margin-bottom: 0.75rem;">
          <div class="complaint-id-group">
            <span class="ticket-id">${escapeHtml(c.id)}</span>
            <span class="cat-tag">${escapeHtml(c.category)}</span>
            <span class="priority-badge ${priorityClassName(c.priority)}">${escapeHtml(c.priority || "Medium")} Priority</span>
            ${c.isSample ? `<span class="sample-tag">Sample Record</span>` : ""}
          </div>
          <span class="status-badge ${statusClassName(c.status)}">${escapeHtml(c.status)}</span>
        </div>

        <h3 style="font-size: 1.2rem; color: var(--navy); margin-bottom: 0.45rem;">${escapeHtml(c.title)}</h3>
        <p style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 1rem;">${escapeHtml(c.description)}</p>

        ${renderTimelineHtml(c.status)}

        <div class="card" style="background: var(--surface-muted); padding: 1rem; margin-bottom: 1rem; box-shadow: none;">
          <dl class="spec-list">
            <div><dt>Submission Date</dt><dd>${escapeHtml(c.createdAt)}</dd></div>
            ${c.incidentDate ? `<div><dt>Incident Date</dt><dd>${escapeHtml(c.incidentDate)}</dd></div>` : ""}
            <div><dt>Reported Location</dt><dd>${escapeHtml(loc)}</dd></div>
            <div><dt>Assigned Department</dt><dd>${escapeHtml(c.department || "Pending Assignment")}</dd></div>
            <div><dt>Reported By</dt><dd>${escapeHtml(c.reporter)}</dd></div>
            <div><dt>Administrator Remarks</dt><dd>${escapeHtml(c.remark || "Awaiting administrator review")}</dd></div>
          </dl>
        </div>

        ${c.photo ? `<div class="complaint-photo" style="margin-bottom: 1rem;"><strong style="display:block; font-size:0.84rem; margin-bottom:0.4rem;">Uploaded Evidence:</strong><img src="${escapeHtml(c.photo)}" alt="Evidence for ${escapeHtml(c.id)}" style="max-height: 220px;" /></div>` : ""}

        <div>
          <strong style="font-size: 0.9rem; color: var(--navy);">Status History Log</strong>
          <ul class="history-log">
            ${history.map((h) => `
              <li>
                <strong>${escapeHtml(h.status)}</strong>
                <span style="color: var(--text-soft); font-size: 0.78rem;"> • ${escapeHtml(h.date)} • ${escapeHtml(h.department || "")}</span>
                <div style="color: var(--text-muted);">${escapeHtml(h.remark || "")}</div>
              </li>
            `).join("")}
          </ul>
        </div>
      </div>
    `;
  }

  function openDetailModal(complaint) {
    const modal = document.getElementById("complaintDetailModal");
    const titleEl = document.getElementById("detailModalTitle");
    const bodyEl = document.getElementById("detailModalBody");
    if (!modal || !bodyEl || !complaint) return;
    if (titleEl) titleEl.textContent = `Complaint ${complaint.id}`;
    bodyEl.innerHTML = renderComplaintDetailsHtml(complaint);
    modal.classList.remove("hidden");
  }

  function initDetailModal() {
    const modal = document.getElementById("complaintDetailModal");
    const closeBtn = document.getElementById("closeDetailModal");
    closeBtn?.addEventListener("click", () => modal?.classList.add("hidden"));
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) modal.classList.add("hidden");
    });
  }

  function renderComplaintCardHtml(c, isAdmin = false) {
    const safeId = escapeHtml(c.id);
    const loc = [c.location, c.city, c.pincode].filter(Boolean).join(", ");
    const photoHtml = c.photo
      ? `<div class="complaint-photo"><img src="${escapeHtml(c.photo)}" alt="Attachment for ${safeId}" /></div>`
      : "";
    const remarkHtml = c.remark
      ? `<div class="admin-remark"><strong>Admin Remarks:</strong> ${escapeHtml(c.remark)}</div>`
      : "";

    const deptOptions = (adminOverviewCache?.departments || demoDepartments)
      .map((d) => `<option value="${escapeHtml(d.name)}" ${c.department === d.name ? "selected" : ""}>${escapeHtml(d.name)}</option>`)
      .join("");

    const adminControlsHtml = isAdmin
      ? `
        <div class="admin-controls" data-id="${safeId}">
          <select aria-label="Status for ${safeId}" class="admin-status-select">
            <option value="Submitted" ${c.status === "Submitted" ? "selected" : ""}>Submitted</option>
            <option value="Under Review" ${c.status === "Under Review" ? "selected" : ""}>Under Review</option>
            <option value="In Progress" ${c.status === "In Progress" ? "selected" : ""}>In Progress</option>
            <option value="Resolved" ${c.status === "Resolved" ? "selected" : ""}>Resolved</option>
          </select>
          <select aria-label="Department for ${safeId}" class="admin-dept-select">
            <option value="Pending Assignment" ${c.department === "Pending Assignment" ? "selected" : ""}>Pending Assignment</option>
            ${deptOptions}
          </select>
          <input type="text" class="admin-remark-input" placeholder="Add official remark..." value="${escapeHtml(c.remark)}" />
          <button type="button" class="admin-save-btn">Update</button>
          <button type="button" class="btn-outline-sm admin-resolve-btn" style="color: #047857; border-color: #6ee7b7;">Mark Resolved</button>
          <button type="button" class="btn-outline-sm admin-view-btn">Details</button>
          <button type="button" class="admin-delete-btn">Delete</button>
        </div>
      `
      : `<div style="margin-top: 0.65rem; display: flex; justify-content: flex-end;">
           <a href="track.html?q=${encodeURIComponent(c.id)}" class="btn-outline-sm">View Timeline →</a>
         </div>`;

    return `
      <article class="complaint-item">
        <div class="complaint-top">
          <div class="complaint-id-group">
            <span class="ticket-id">${safeId}</span>
            <span class="cat-tag">${escapeHtml(c.category)}</span>
            <span class="priority-badge ${priorityClassName(c.priority)}">${escapeHtml(c.priority || "Medium")}</span>
            ${c.isSample ? `<span class="sample-tag">Sample</span>` : ""}
          </div>
          <span class="status-badge ${statusClassName(c.status)}">${escapeHtml(c.status)}</span>
        </div>
        <div class="complaint-title">${escapeHtml(c.title)}</div>
        <p class="complaint-desc">${escapeHtml(c.description)}</p>
        <div class="complaint-meta">
          <span><strong>Location:</strong> ${escapeHtml(loc)}</span>
          <span><strong>Department:</strong> ${escapeHtml(c.department || "Pending Assignment")}</span>
          <span><strong>Reported by:</strong> ${escapeHtml(c.reporter)}</span>
          <span><strong>Date:</strong> ${escapeHtml(c.createdAt)}</span>
        </div>
        ${photoHtml}
        ${remarkHtml}
        ${adminControlsHtml}
      </article>
    `;
  }

  // --- Page: HOME ---
  function initHomePage() {
    renderStats();

    const recentEl = document.getElementById("recentComplaints");
    if (recentEl) {
      const topFour = complaints.slice(0, 4);
      recentEl.innerHTML = topFour.length
        ? topFour.map((c) => renderComplaintCardHtml(c, false)).join("")
        : `<div class="empty-state">No complaints submitted yet. <a href="report.html">Submit the first complaint</a>.</div>`;
    }

    const quickForm = document.getElementById("quickTrackForm");
    const quickInput = document.getElementById("quickTrackInput");
    const quickResult = document.getElementById("quickTrackResult");

    quickForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = (quickInput?.value || "").trim().toLowerCase();
      if (!q || !quickResult) return;

      const match = complaints.find(
        (c) =>
          c.id.toLowerCase() === q ||
          c.id.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q)
      );

      if (match) {
        quickResult.innerHTML = renderComplaintCardHtml(match, false);
      } else {
        quickResult.innerHTML = `<div class="empty-state">No complaint found matching "<strong>${escapeHtml(quickInput.value)}</strong>". <a href="track.html">Browse all complaints</a>.</div>`;
      }
    });

    // FAQ Accordion
    document.querySelectorAll(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        item?.classList.toggle("open");
      });
    });
  }

  // --- Auth Login Helper (used on login.html and admin.html gate) ---
  async function authenticateUser(identifier, password, portal = "all") {
    if (usePhpBackend) {
      const res = await fetch("php/auth.php?action=login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "same-origin",
        body: JSON.stringify({ identifier, password, portal })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        return { ok: false, error: data.error || "Invalid credentials." };
      }
      currentUser = data.user;
      return { ok: true, user: data.user };
    }

    const users = loadStore(DEMO_USERS_KEY, DEFAULT_DEMO_USERS);
    const cleanNum = identifier.replace(/\D+/g, "");
    const found = users.find(
      (u) =>
        (u.email.toLowerCase() === identifier.toLowerCase() || (cleanNum && u.mobile === cleanNum)) &&
        u.password === password
    );
    if (!found) {
      return { ok: false, error: "Invalid email/mobile number or password." };
    }
    if (portal === "admin" && found.role !== "admin") {
      return { ok: false, error: "This account does not have Administrator privileges." };
    }
    const sessionUser = {
      id: found.id,
      full_name: found.full_name,
      email: found.email,
      mobile: found.mobile || "",
      address: found.address || "",
      city: found.city || "",
      pincode: found.pincode || "",
      role: found.role
    };
    currentUser = sessionUser;
    saveSession(sessionUser);
    return { ok: true, user: sessionUser };
  }

  // --- Page: LOGIN ---
  function initLoginPage() {
    const form = document.getElementById("loginForm");
    const emailEl = document.getElementById("loginEmail");
    const passEl = document.getElementById("loginPassword");
    const rememberEl = document.getElementById("rememberMe");
    const toastEl = document.getElementById("loginToast");
    const portalTabs = document.querySelectorAll(".auth-tab[data-portal]");
    let selectedPortal = "citizen";

    try {
      const savedId = localStorage.getItem(REMEMBER_KEY);
      if (savedId && emailEl) {
        emailEl.value = savedId;
        if (rememberEl) rememberEl.checked = true;
      }
    } catch (_) {}

    portalTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        selectedPortal = tab.dataset.portal || "citizen";
        portalTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
      });
    });

    document.querySelectorAll("[data-fill-email]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (emailEl) emailEl.value = btn.dataset.fillEmail || "";
        if (passEl) passEl.value = btn.dataset.fillPass || "";
        const targetPortal = btn.dataset.fillPortal || "citizen";
        portalTabs.forEach((t) => {
          const active = t.dataset.portal === targetPortal;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });
        selectedPortal = targetPortal;
      });
    });

    // Forgot Password Modal
    const forgotModal = document.getElementById("forgotModal");
    document.getElementById("forgotPassBtn")?.addEventListener("click", () => forgotModal?.classList.remove("hidden"));
    document.getElementById("closeForgotModal")?.addEventListener("click", () => forgotModal?.classList.add("hidden"));
    document.getElementById("cancelForgotBtn")?.addEventListener("click", () => forgotModal?.classList.add("hidden"));
    document.getElementById("forgotForm")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("forgotIdentifier")?.value.trim();
      const fToast = document.getElementById("forgotToast");
      if (!val) return;
      setToast(fToast, `Reset instructions have been logged for "${val}". For demo access, use the quick-fill credentials on the login form.`, false);
    });

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const identifier = (emailEl?.value || "").trim();
      const password = passEl?.value || "";
      document.getElementById("loginEmailErr").textContent = "";
      document.getElementById("loginPassErr").textContent = "";

      if (!identifier) {
        document.getElementById("loginEmailErr").textContent = "Please enter your email or mobile number.";
        return;
      }
      if (!password) {
        document.getElementById("loginPassErr").textContent = "Please enter your password.";
        return;
      }

      try {
        const result = await authenticateUser(identifier, password, selectedPortal === "admin" ? "admin" : "all");
        if (!result.ok) {
          setToast(toastEl, result.error, true);
          return;
        }
        try {
          if (rememberEl?.checked) localStorage.setItem(REMEMBER_KEY, identifier);
          else localStorage.removeItem(REMEMBER_KEY);
        } catch (_) {}
        window.location.href = result.user.role === "admin" ? "admin.html" : "dashboard.html";
      } catch (_) {
        setToast(toastEl, "Unable to sign in right now. Please try again.", true);
      }
    });
  }

  // --- Page: REGISTER ---
  function initRegisterPage() {
    const form = document.getElementById("registerForm");
    const toastEl = document.getElementById("registerToast");

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const fields = {
        full_name: document.getElementById("regName")?.value.trim() || "",
        email: (document.getElementById("regEmail")?.value.trim() || "").toLowerCase(),
        mobile: (document.getElementById("regMobile")?.value || "").replace(/\D+/g, ""),
        password: document.getElementById("regPassword")?.value || "",
        confirm: document.getElementById("regConfirm")?.value || "",
        address: document.getElementById("regAddress")?.value.trim() || "",
        city: document.getElementById("regCity")?.value.trim() || "",
        pincode: document.getElementById("regPincode")?.value.trim() || ""
      };

      const clearErrs = () => {
        ["regNameErr", "regEmailErr", "regMobileErr", "regPassErr", "regConfirmErr", "regAddressErr", "regCityErr", "regPincodeErr"]
          .forEach((id) => { const el = document.getElementById(id); if (el) el.textContent = ""; });
      };
      clearErrs();

      let valid = true;
      if (fields.full_name.length < 2) {
        document.getElementById("regNameErr").textContent = "Enter your full name.";
        valid = false;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
        document.getElementById("regEmailErr").textContent = "Enter a valid email address.";
        valid = false;
      }
      if (fields.mobile.length < 10 || fields.mobile.length > 15) {
        document.getElementById("regMobileErr").textContent = "Enter a valid 10-digit mobile number.";
        valid = false;
      }
      if (fields.password.length < 6) {
        document.getElementById("regPassErr").textContent = "Password must be at least 6 characters.";
        valid = false;
      }
      if (fields.password !== fields.confirm) {
        document.getElementById("regConfirmErr").textContent = "Passwords do not match.";
        valid = false;
      }
      if (!fields.address) {
        document.getElementById("regAddressErr").textContent = "Enter your residential address.";
        valid = false;
      }
      if (!fields.city) {
        document.getElementById("regCityErr").textContent = "Enter your city.";
        valid = false;
      }
      if (!/^[0-9]{4,10}$/.test(fields.pincode)) {
        document.getElementById("regPincodeErr").textContent = "Enter a valid numeric pincode.";
        valid = false;
      }
      if (!valid) {
        setToast(toastEl, "Please fix the highlighted fields above.", true);
        return;
      }

      if (usePhpBackend) {
        try {
          const res = await fetch("php/auth.php?action=register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify(fields)
          });
          const data = await res.json();
          if (!res.ok || !data.ok) {
            setToast(toastEl, data.error || "Registration failed.", true);
            return;
          }
          window.location.href = "dashboard.html";
        } catch (_) {
          setToast(toastEl, "Could not connect to PHP registration server.", true);
        }
        return;
      }

      const users = loadStore(DEMO_USERS_KEY, DEFAULT_DEMO_USERS);
      if (users.some((u) => u.email.toLowerCase() === fields.email || u.mobile === fields.mobile)) {
        setToast(toastEl, "An account with this email or mobile number already exists.", true);
        return;
      }

      const newId = users.reduce((m, u) => Math.max(m, Number(u.id) || 0), 0) + 1;
      const newUser = {
        id: newId,
        full_name: fields.full_name,
        email: fields.email,
        mobile: fields.mobile,
        password: fields.password,
        address: fields.address,
        city: fields.city,
        pincode: fields.pincode,
        role: "resident"
      };
      users.push(newUser);
      saveStore(DEMO_USERS_KEY, users);
      saveSession({
        id: newId,
        full_name: newUser.full_name,
        email: newUser.email,
        mobile: newUser.mobile,
        address: newUser.address,
        city: newUser.city,
        pincode: newUser.pincode,
        role: "resident"
      });
      window.location.href = "dashboard.html";
    });
  }

  // --- Page: SUBMIT COMPLAINT (report.html) ---
  function initReportPage() {
    const form = document.getElementById("complaintForm");
    const catEl = document.getElementById("cCategory");
    const reporterInput = document.getElementById("cReporter");
    const cityInput = document.getElementById("cCity");
    const pincodeInput = document.getElementById("cPincode");
    const contactInput = document.getElementById("cContact");
    const incidentInput = document.getElementById("cIncidentDate");
    const photoInput = document.getElementById("cPhoto");
    const previewWrap = document.getElementById("photoPreviewWrap");
    const previewImg = document.getElementById("photoPreviewImg");
    const clearPhotoBtn = document.getElementById("clearPhotoBtn");
    const resetBtn = document.getElementById("resetComplaintFormBtn");
    const toastEl = document.getElementById("formToast");
    const successBanner = document.getElementById("reportSuccessBanner");
    const createdTicketIdEl = document.getElementById("createdTicketId");
    const trackCreatedLink = document.getElementById("trackCreatedLink");

    const params = new URLSearchParams(window.location.search);
    const catParam = params.get("category");
    if (catParam && catEl) {
      const opt = Array.from(catEl.options).find((o) => o.value.toLowerCase() === catParam.toLowerCase());
      if (opt) catEl.value = opt.value;
    }

    if (incidentInput && !incidentInput.value) {
      incidentInput.value = new Date().toISOString().slice(0, 10);
    }

    function prefillFromUser() {
      if (!currentUser) return;
      if (reporterInput && !reporterInput.value) reporterInput.value = currentUser.full_name || "";
      if (cityInput && !cityInput.value) cityInput.value = currentUser.city || "";
      if (pincodeInput && !pincodeInput.value) pincodeInput.value = currentUser.pincode || "";
      if (contactInput && !contactInput.value) contactInput.value = currentUser.mobile || "";
    }
    prefillFromUser();

    let pendingPhotoDataUrl = "";

    function clearPhoto() {
      pendingPhotoDataUrl = "";
      if (photoInput) photoInput.value = "";
      if (previewImg) previewImg.src = "";
      previewWrap?.classList.add("hidden");
    }

    photoInput?.addEventListener("change", () => {
      const file = photoInput.files?.[0];
      if (!file) { clearPhoto(); return; }
      if (!file.type.startsWith("image/")) {
        setToast(toastEl, "Please select a valid JPG, PNG, WEBP, or GIF image.", true);
        clearPhoto();
        return;
      }
      if (file.size > 3 * 1024 * 1024) {
        setToast(toastEl, "Image exceeds the 3 MB size limit.", true);
        clearPhoto();
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        pendingPhotoDataUrl = typeof reader.result === "string" ? reader.result : "";
        if (pendingPhotoDataUrl && previewImg) {
          previewImg.src = pendingPhotoDataUrl;
          previewWrap?.classList.remove("hidden");
        }
      };
      reader.readAsDataURL(file);
    });

    clearPhotoBtn?.addEventListener("click", clearPhoto);
    resetBtn?.addEventListener("click", () => {
      clearPhoto();
      setToast(toastEl, "", false);
      successBanner?.classList.add("hidden");
    });

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const title = document.getElementById("cTitle").value.trim();
      const category = catEl.value;
      const priority = document.getElementById("cPriority").value;
      const description = document.getElementById("cDescription").value.trim();
      const location = document.getElementById("cLocation").value.trim();
      const city = cityInput.value.trim();
      const pincode = pincodeInput.value.trim();
      const incidentDate = incidentInput.value;
      const contactNumber = contactInput.value.replace(/\D+/g, "");
      const reporter = (reporterInput?.value || "").trim() || currentUser?.full_name || "Community Resident";

      if (!title || !description || !location || !city || !pincode || !incidentDate || contactNumber.length < 10) {
        setToast(toastEl, "Please complete all required fields including address, city, pincode, incident date, and 10-digit contact number.", true);
        return;
      }

      if (usePhpBackend) {
        try {
          const fd = new FormData();
          fd.append("title", title);
          fd.append("category", category);
          fd.append("priority", priority);
          fd.append("description", description);
          fd.append("location", location);
          fd.append("city", city);
          fd.append("pincode", pincode);
          fd.append("incident_date", incidentDate);
          fd.append("contact_number", contactNumber);
          fd.append("reporter", reporter);
          if (photoInput?.files?.[0]) fd.append("photo", photoInput.files[0]);

          const res = await fetch("php/complaints.php", {
            method: "POST",
            body: fd,
            credentials: "same-origin"
          });
          const data = await res.json();
          if (!res.ok || !data.ok) {
            setToast(toastEl, data.error || "Could not submit complaint.", true);
            return;
          }
          showSuccess(data.complaint.id);
          form.reset();
          clearPhoto();
          if (incidentInput) incidentInput.value = new Date().toISOString().slice(0, 10);
          prefillFromUser();
        } catch (_) {
          setToast(toastEl, "Network error submitting complaint.", true);
        }
        return;
      }

      // Demo Mode Save
      const nextNum = 1001 + complaints.length;
      const ticketId = `CR-2026-${nextNum}`;
      const catMeta = demoCategories.find((cat) => cat.name === category);
      const dept = catMeta?.default_department || "Pending Assignment";
      const timestamp = formatNow();

      const newTicket = {
        id: ticketId,
        userId: currentUser?.id || null,
        title,
        category,
        description,
        location,
        city,
        pincode,
        incidentDate,
        contactNumber,
        priority,
        reporter,
        status: "Submitted",
        department: dept,
        remark: "",
        photo: pendingPhotoDataUrl,
        isSample: false,
        createdAt: timestamp,
        createdAtIso: new Date().toISOString().slice(0, 10),
        history: [
          {
            status: "Submitted",
            department: dept,
            remark: "Complaint registered and queued for departmental review.",
            changedBy: reporter,
            date: timestamp
          }
        ]
      };

      complaints.unshift(newTicket);
      saveStore(STORAGE_KEY, complaints);

      if (currentUser?.id) {
        const nid = demoNotifications.reduce((m, n) => Math.max(m, n.id || 0), 0) + 1;
        demoNotifications.unshift({
          id: nid,
          userId: currentUser.id,
          trackingCode: ticketId,
          title: `Complaint Submitted (${ticketId})`,
          message: `Your complaint "${title}" has been registered and routed to ${dept}.`,
          isRead: false,
          createdAt: timestamp
        });
        saveStore(DEMO_NOTIFS_KEY, demoNotifications);
      }

      form.reset();
      clearPhoto();
      if (incidentInput) incidentInput.value = new Date().toISOString().slice(0, 10);
      prefillFromUser();
      showSuccess(ticketId);
    });

    function showSuccess(id) {
      setToast(toastEl, "", false);
      if (createdTicketIdEl) createdTicketIdEl.textContent = id;
      if (trackCreatedLink) trackCreatedLink.href = `track.html?q=${encodeURIComponent(id)}`;
      successBanner?.classList.remove("hidden");
    }
  }

  // --- Page: TRACK COMPLAINT (track.html) ---
  function initTrackPage() {
    renderStats();
    const trackForm = document.getElementById("trackByIdForm");
    const trackIdInput = document.getElementById("trackIdInput");
    const spotlightEl = document.getElementById("trackSpotlightResult");

    const listEl = document.getElementById("complaintList");
    const searchEl = document.getElementById("searchInput");
    const catSelect = document.getElementById("categoryFilter");
    const filterButtons = document.querySelectorAll("#statusFilters .filter-btn");

    let activeStatus = "All";
    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get("q");

    async function showSpotlightById(code) {
      if (!code || !spotlightEl) return;
      const clean = code.trim();
      if (usePhpBackend) {
        try {
          const res = await fetch(`php/complaints.php?tracking_code=${encodeURIComponent(clean)}`, { credentials: "same-origin" });
          const data = await res.json();
          if (res.ok && data.ok && data.complaint) {
            spotlightEl.innerHTML = `<div style="margin-top: 1.25rem;">${renderComplaintDetailsHtml(data.complaint)}</div>`;
            return;
          }
        } catch (_) {}
      }

      const localMatch = complaints.find((c) => c.id.toLowerCase() === clean.toLowerCase());
      if (localMatch) {
        spotlightEl.innerHTML = `<div style="margin-top: 1.25rem;">${renderComplaintDetailsHtml(localMatch)}</div>`;
      } else {
        spotlightEl.innerHTML = `<div class="empty-state">No complaint found with Complaint ID "<strong>${escapeHtml(clean)}</strong>". Please verify your ID (e.g. <code>CR-2026-1001</code>).</div>`;
      }
    }

    if (initialQ) {
      if (trackIdInput) trackIdInput.value = initialQ;
      if (searchEl) searchEl.value = initialQ;
      showSpotlightById(initialQ);
    }

    trackForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (trackIdInput?.value) showSpotlightById(trackIdInput.value);
    });

    function renderList() {
      const q = (searchEl?.value || "").trim().toLowerCase();
      const cat = catSelect?.value || "All";
      const filtered = complaints.filter((c) => {
        if (activeStatus !== "All" && c.status !== activeStatus) return false;
        if (cat !== "All" && c.category !== cat) return false;
        if (!q) return true;
        return (
          c.id.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q) ||
          (c.city || "").toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.reporter.toLowerCase().includes(q)
        );
      });

      if (listEl) {
        listEl.innerHTML = filtered.length
          ? filtered.map((c) => renderComplaintCardHtml(c, false)).join("")
          : `<div class="empty-state">No complaints match your search or filters.</div>`;
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStatus = btn.dataset.status || "All";
        filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
        renderList();
      });
    });

    searchEl?.addEventListener("input", renderList);
    catSelect?.addEventListener("change", renderList);
    renderList();
  }

  // --- Helper: Fetch User's Own Complaints & Notifications ---
  async function getUserComplaints() {
    if (!currentUser) return [];
    if (usePhpBackend) {
      const res = await fetch("php/complaints.php?mine=1", { credentials: "same-origin" });
      const data = await res.json();
      if (res.ok && data.ok) return data.complaints || [];
    }
    return complaints.filter(
      (c) =>
        (c.userId !== null && c.userId === currentUser.id) ||
        c.reporter.toLowerCase() === (currentUser.full_name || "").toLowerCase()
    );
  }

  async function getUserNotifications() {
    if (!currentUser) return [];
    if (usePhpBackend) {
      const res = await fetch("php/notifications.php", { credentials: "same-origin" });
      const data = await res.json();
      if (res.ok && data.ok) return data.notifications || [];
    }
    return demoNotifications.filter((n) => n.userId === currentUser.id);
  }

  // --- Page: USER DASHBOARD (dashboard.html) ---
  async function initDashboardPage() {
    initDetailModal();
    const authGate = document.getElementById("dashAuthGate");
    const portalShell = document.getElementById("dashPortalShell");

    if (!currentUser) {
      authGate?.classList.remove("hidden");
      portalShell?.classList.add("hidden");
      return;
    }

    authGate?.classList.add("hidden");
    portalShell?.classList.remove("hidden");

    document.getElementById("dashWelcomeTitle").textContent = `Welcome back, ${currentUser.full_name}`;
    document.getElementById("sidebarUserName").textContent = currentUser.full_name;
    document.getElementById("sidebarUserEmail").textContent = currentUser.email;

    // Populate profile form
    document.getElementById("profName").value = currentUser.full_name || "";
    document.getElementById("profEmail").value = currentUser.email || "";
    document.getElementById("profMobile").value = currentUser.mobile || "";
    document.getElementById("profAddress").value = currentUser.address || "";
    document.getElementById("profCity").value = currentUser.city || "";
    document.getElementById("profPincode").value = currentUser.pincode || "";

    const tabButtons = document.querySelectorAll("[data-dash-tab]");
    const panels = {
      overview: document.getElementById("dashTabOverview"),
      notifications: document.getElementById("dashTabNotifications"),
      profile: document.getElementById("dashTabProfile")
    };

    function switchTab(tabName) {
      tabButtons.forEach((b) => b.classList.toggle("active", b.dataset.dashTab === tabName));
      Object.entries(panels).forEach(([k, el]) => el?.classList.toggle("hidden", k !== tabName));
    }

    tabButtons.forEach((btn) => btn.addEventListener("click", () => switchTab(btn.dataset.dashTab)));
    document.getElementById("dashViewAllNotifsBtn")?.addEventListener("click", () => switchTab("notifications"));
    if (window.location.hash === "#notifications") switchTab("notifications");
    if (window.location.hash === "#profile") switchTab("profile");

    const myComplaints = await getUserComplaints();
    const pendingCount = myComplaints.filter((c) => c.status === "Submitted" || c.status === "Under Review").length;
    const progressCount = myComplaints.filter((c) => c.status === "In Progress").length;
    const resolvedCount = myComplaints.filter((c) => c.status === "Resolved").length;

    document.getElementById("userStatTotal").textContent = String(myComplaints.length);
    document.getElementById("userStatPending").textContent = String(pendingCount);
    document.getElementById("userStatProgress").textContent = String(progressCount);
    document.getElementById("userStatResolved").textContent = String(resolvedCount);

    const tbody = document.getElementById("dashRecentTableBody");
    if (tbody) {
      const recent = myComplaints.slice(0, 6);
      tbody.innerHTML = recent.length
        ? recent.map((c) => `
          <tr>
            <td><span class="ticket-id">${escapeHtml(c.id)}</span></td>
            <td><strong>${escapeHtml(c.title)}</strong></td>
            <td>${escapeHtml(c.category)}</td>
            <td>${escapeHtml(c.createdAt)}</td>
            <td><span class="status-badge ${statusClassName(c.status)}">${escapeHtml(c.status)}</span></td>
            <td><button type="button" class="btn-outline-sm dash-view-btn" data-id="${escapeHtml(c.id)}">View Details</button></td>
          </tr>
        `).join("")
        : `<tr><td colspan="6" class="empty-state">You have not submitted any complaints yet. <a href="report.html" class="link-primary">Submit one now</a>.</td></tr>`;

      tbody.addEventListener("click", (e) => {
        const btn = e.target.closest(".dash-view-btn");
        if (!btn) return;
        const found = myComplaints.find((c) => c.id === btn.dataset.id);
        if (found) openDetailModal(found);
      });
    }

    async function renderNotifs() {
      const notifs = await getUserNotifications();
      const unread = notifs.filter((n) => !n.isRead).length;
      const badge = document.getElementById("sidebarNotifBadge");
      if (badge) {
        badge.textContent = String(unread);
        badge.classList.toggle("hidden", unread === 0);
      }

      const renderNotifList = (items) =>
        items.length
          ? items.map((n) => `
            <div class="notif-item ${n.isRead ? "" : "unread"}">
              <div>
                <h4>${escapeHtml(n.title)}</h4>
                <p>${escapeHtml(n.message)}</p>
                <time>${escapeHtml(n.createdAt)}</time>
              </div>
              <div style="display: flex; gap: 0.4rem; flex-shrink: 0;">
                ${n.trackingCode ? `<a href="track.html?q=${encodeURIComponent(n.trackingCode)}" class="btn-outline-sm">Track</a>` : ""}
                ${!n.isRead ? `<button type="button" class="btn-outline-sm mark-read-btn" data-notif-id="${n.id}">Mark Read</button>` : ""}
              </div>
            </div>
          `).join("")
          : `<div class="empty-state">No notifications yet.</div>`;

      const prevEl = document.getElementById("dashPreviewNotifs");
      const allEl = document.getElementById("dashAllNotifs");
      if (prevEl) prevEl.innerHTML = renderNotifList(notifs.slice(0, 3));
      if (allEl) allEl.innerHTML = renderNotifList(notifs);
    }

    await renderNotifs();

    document.addEventListener("click", async (e) => {
      const btn = e.target.closest(".mark-read-btn");
      if (!btn) return;
      const id = Number(btn.dataset.notifId);
      if (usePhpBackend) {
        await fetch("php/notifications.php?action=mark_read", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ id })
        });
      } else {
        const target = demoNotifications.find((n) => n.id === id);
        if (target) target.isRead = true;
        saveStore(DEMO_NOTIFS_KEY, demoNotifications);
      }
      await renderNotifs();
    });

    document.getElementById("markAllReadBtn")?.addEventListener("click", async () => {
      if (usePhpBackend) {
        await fetch("php/notifications.php?action=mark_all_read", { method: "POST", credentials: "same-origin" });
      } else {
        demoNotifications.forEach((n) => { if (n.userId === currentUser.id) n.isRead = true; });
        saveStore(DEMO_NOTIFS_KEY, demoNotifications);
      }
      await renderNotifs();
    });

    // Profile Update
    document.getElementById("profileForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const profToast = document.getElementById("profileToast");
      const payload = {
        full_name: document.getElementById("profName").value.trim(),
        mobile: document.getElementById("profMobile").value.replace(/\D+/g, ""),
        address: document.getElementById("profAddress").value.trim(),
        city: document.getElementById("profCity").value.trim(),
        pincode: document.getElementById("profPincode").value.trim()
      };
      if (!payload.full_name || payload.mobile.length < 10) {
        setToast(profToast, "Full name and valid 10-digit mobile number are required.", true);
        return;
      }

      if (usePhpBackend) {
        const res = await fetch("php/auth.php?action=update_profile", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify(payload)
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          setToast(profToast, data.error || "Failed to update profile.", true);
          return;
        }
        currentUser = data.user;
      } else {
        Object.assign(currentUser, payload);
        saveSession(currentUser);
        const users = loadStore(DEMO_USERS_KEY, DEFAULT_DEMO_USERS);
        const idx = users.findIndex((u) => u.id === currentUser.id || u.email === currentUser.email);
        if (idx >= 0) {
          Object.assign(users[idx], payload);
          saveStore(DEMO_USERS_KEY, users);
        }
      }
      syncNavbarAuth();
      document.getElementById("sidebarUserName").textContent = currentUser.full_name;
      setToast(profToast, "Profile settings saved successfully.", false);
    });
  }

  // --- Page: MY COMPLAINTS (my-complaints.html) ---
  async function initMyComplaintsPage() {
    initDetailModal();
    const authGate = document.getElementById("myAuthGate");
    const portalShell = document.getElementById("myPortalShell");
    if (!currentUser) {
      authGate?.classList.remove("hidden");
      portalShell?.classList.add("hidden");
      return;
    }

    authGate?.classList.add("hidden");
    portalShell?.classList.remove("hidden");
    document.getElementById("sidebarUserName").textContent = currentUser.full_name;
    document.getElementById("sidebarUserEmail").textContent = currentUser.email;

    const myComplaints = await getUserComplaints();
    const searchEl = document.getElementById("mySearchInput");
    const catEl = document.getElementById("myCategoryFilter");
    const statusEl = document.getElementById("myStatusFilter");
    const sortEl = document.getElementById("mySortOrder");
    const tbody = document.getElementById("myComplaintsTableBody");

    function renderMyTable() {
      const q = (searchEl?.value || "").trim().toLowerCase();
      const cat = catEl?.value || "All";
      const st = statusEl?.value || "All";
      const sort = sortEl?.value || "newest";

      let list = myComplaints.filter((c) => {
        if (cat !== "All" && c.category !== cat) return false;
        if (st !== "All" && c.status !== st) return false;
        if (!q) return true;
        return (
          c.id.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q)
        );
      });

      if (sort === "oldest") {
        list = [...list].reverse();
      }

      if (tbody) {
        tbody.innerHTML = list.length
          ? list.map((c) => `
            <tr>
              <td><span class="ticket-id">${escapeHtml(c.id)}</span></td>
              <td>
                <strong>${escapeHtml(c.title)}</strong>
                <div style="font-size:0.78rem; color: var(--text-soft);">${escapeHtml([c.location, c.city].filter(Boolean).join(", "))}</div>
              </td>
              <td>${escapeHtml(c.category)}</td>
              <td><span class="priority-badge ${priorityClassName(c.priority)}">${escapeHtml(c.priority || "Medium")}</span></td>
              <td>${escapeHtml(c.createdAt)}</td>
              <td><span class="status-badge ${statusClassName(c.status)}">${escapeHtml(c.status)}</span></td>
              <td><button type="button" class="btn-outline-sm my-detail-btn" data-id="${escapeHtml(c.id)}">Details &amp; History</button></td>
            </tr>
          `).join("")
          : `<tr><td colspan="7" class="empty-state">No complaints match your filters.</td></tr>`;
      }
    }

    tbody?.addEventListener("click", (e) => {
      const btn = e.target.closest(".my-detail-btn");
      if (!btn) return;
      const found = myComplaints.find((c) => c.id === btn.dataset.id);
      if (found) openDetailModal(found);
    });

    searchEl?.addEventListener("input", renderMyTable);
    catEl?.addEventListener("change", renderMyTable);
    statusEl?.addEventListener("change", renderMyTable);
    sortEl?.addEventListener("change", renderMyTable);
    renderMyTable();
  }

  // --- Page: ADMIN PORTAL (admin.html) ---
  async function initAdminPage() {
    initDetailModal();
    const loginGate = document.getElementById("adminLoginGate");
    const portalShell = document.getElementById("adminPortalShell");
    const gateForm = document.getElementById("adminGateForm");
    const gateEmail = document.getElementById("adminGateEmail");
    const gatePass = document.getElementById("adminGatePass");
    const gateToast = document.getElementById("adminGateToast");

    document.getElementById("fillAdminGateBtn")?.addEventListener("click", () => {
      if (gateEmail) gateEmail.value = "admin@civicportal.org";
      if (gatePass) gatePass.value = "admin123";
    });

    gateForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const res = await authenticateUser(gateEmail.value.trim(), gatePass.value, "admin");
      if (!res.ok) {
        setToast(gateToast, res.error, true);
        return;
      }
      syncNavbarAuth();
      initAdminPage();
    });

    if (!currentUser || currentUser.role !== "admin") {
      loginGate?.classList.remove("hidden");
      portalShell?.classList.add("hidden");
      return;
    }

    loginGate?.classList.add("hidden");
    portalShell?.classList.remove("hidden");

    document.getElementById("adminSidebarName").textContent = currentUser.full_name;
    document.getElementById("adminSidebarEmail").textContent = currentUser.email;
    const settingsModeText = document.getElementById("settingsModeText");
    if (settingsModeText) {
      settingsModeText.textContent = usePhpBackend ? "Live Mode (PHP + MySQL)" : "Demo Mode (Browser Storage)";
    }
    document.getElementById("resetDemoBtn")?.classList.toggle("hidden", usePhpBackend);

    if (usePhpBackend) {
      try {
        const res = await fetch("php/admin.php?action=overview", { credentials: "same-origin" });
        const data = await res.json();
        if (res.ok && data.ok) adminOverviewCache = data;
      } catch (_) {}
    }

    renderStats();

    const adminToast = document.getElementById("adminToast");
    const tabs = document.querySelectorAll("[data-admin-tab]");
    const viewMap = {
      dashboard: document.getElementById("adminTabDashboard"),
      complaints: document.getElementById("adminTabComplaints"),
      categories: document.getElementById("adminTabCategories"),
      users: document.getElementById("adminTabUsers"),
      departments: document.getElementById("adminTabDepartments"),
      analytics: document.getElementById("adminTabAnalytics"),
      settings: document.getElementById("adminTabSettings")
    };

    function switchAdminTab(name) {
      tabs.forEach((b) => b.classList.toggle("active", b.dataset.adminTab === name));
      Object.entries(viewMap).forEach(([k, el]) => el?.classList.toggle("hidden", k !== name));
      if (name === "analytics") renderAnalytics();
    }

    tabs.forEach((b) => b.addEventListener("click", () => switchAdminTab(b.dataset.adminTab)));
    document.querySelectorAll("[data-admin-jump]").forEach((b) =>
      b.addEventListener("click", () => switchAdminTab(b.dataset.adminJump))
    );

    let activeStatus = "All";
    const listEl = document.getElementById("adminComplaintList");
    const searchEl = document.getElementById("adminSearchInput");
    const catFilter = document.getElementById("adminCategoryFilter");
    const prioFilter = document.getElementById("adminPriorityFilter");
    const filterBtns = document.querySelectorAll("#adminStatusFilters .filter-btn");

    function renderOverviewTable() {
      const tbody = document.getElementById("adminOverviewTableBody");
      if (!tbody) return;
      const top = complaints.slice(0, 8);
      tbody.innerHTML = top.length
        ? top.map((c) => `
          <tr>
            <td><span class="ticket-id">${escapeHtml(c.id)}</span></td>
            <td><strong>${escapeHtml(c.title)}</strong><div style="font-size:0.78rem; color:var(--text-soft);">${escapeHtml(c.reporter)}</div></td>
            <td>${escapeHtml(c.category)}</td>
            <td><span class="priority-badge ${priorityClassName(c.priority)}">${escapeHtml(c.priority || "Medium")}</span></td>
            <td>${escapeHtml(c.department || "Pending Assignment")}</td>
            <td><span class="status-badge ${statusClassName(c.status)}">${escapeHtml(c.status)}</span></td>
            <td><button type="button" class="btn-outline-sm admin-quick-view" data-id="${escapeHtml(c.id)}">Inspect</button></td>
          </tr>
        `).join("")
        : `<tr><td colspan="7" class="empty-state">No complaints found.</td></tr>`;
    }

    document.getElementById("adminOverviewTableBody")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".admin-quick-view");
      if (!btn) return;
      const item = complaints.find((c) => c.id === btn.dataset.id);
      if (item) openDetailModal(item);
    });

    function renderAdminList() {
      const q = (searchEl?.value || "").trim().toLowerCase();
      const cat = catFilter?.value || "All";
      const prio = prioFilter?.value || "All";
      const filtered = complaints.filter((c) => {
        if (activeStatus !== "All" && c.status !== activeStatus) return false;
        if (cat !== "All" && c.category !== cat) return false;
        if (prio !== "All" && (c.priority || "Medium") !== prio) return false;
        if (!q) return true;
        return (
          c.id.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q) ||
          (c.city || "").toLowerCase().includes(q) ||
          c.reporter.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
        );
      });

      if (listEl) {
        listEl.innerHTML = filtered.length
          ? filtered.map((c) => renderComplaintCardHtml(c, true)).join("")
          : `<div class="empty-state">No complaints match this filter view.</div>`;
      }
    }

    function renderCategoriesAndDepts() {
      const cats = adminOverviewCache?.categories || demoCategories;
      const depts = adminOverviewCache?.departments || demoDepartments;

      const deptSelect = document.getElementById("newCatDept");
      if (deptSelect) {
        deptSelect.innerHTML = depts.map((d) => `<option value="${escapeHtml(d.name)}">${escapeHtml(d.name)}</option>`).join("");
      }

      const catBody = document.getElementById("adminCategoriesTableBody");
      if (catBody) {
        catBody.innerHTML = cats.map((c) => {
          const count = complaints.filter((item) => item.category === c.name).length;
          return `
            <tr>
              <td><strong>${escapeHtml(c.name)}</strong></td>
              <td>${escapeHtml(c.default_department || "General Support Desk")}</td>
              <td>${count}</td>
              <td><span class="status-badge ${Number(c.is_active) ? "status-resolved" : "status-submitted"}">${Number(c.is_active) ? "Active" : "Paused"}</span></td>
              <td><button type="button" class="btn-outline-sm toggle-cat-btn" data-cat-id="${c.id}">Toggle</button></td>
            </tr>
          `;
        }).join("");
      }

      const deptBody = document.getElementById("adminDeptsTableBody");
      if (deptBody) {
        deptBody.innerHTML = depts.map((d) => {
          const assigned = complaints.filter((item) => item.department === d.name);
          const resolved = assigned.filter((item) => item.status === "Resolved").length;
          return `
            <tr>
              <td><strong>${escapeHtml(d.name)}</strong></td>
              <td>${escapeHtml(d.contact_email || "support@civicportal.org")}</td>
              <td>${assigned.length}</td>
              <td>${resolved}</td>
            </tr>
          `;
        }).join("");
      }
    }

    function renderUsersTable() {
      const tbody = document.getElementById("adminUsersTableBody");
      if (!tbody) return;
      const users = adminOverviewCache?.users || loadStore(DEMO_USERS_KEY, DEFAULT_DEMO_USERS);
      tbody.innerHTML = users.map((u) => {
        const count = u.complaint_count ?? complaints.filter((c) => c.userId === u.id || c.reporter === u.full_name).length;
        return `
          <tr>
            <td><strong>${escapeHtml(u.full_name)}</strong></td>
            <td>${escapeHtml(u.email)}</td>
            <td>${escapeHtml(u.mobile || "—")}</td>
            <td>${escapeHtml([u.city, u.pincode].filter(Boolean).join(" - ") || "—")}</td>
            <td><span class="cat-tag">${escapeHtml(u.role)}</span></td>
            <td>${count}</td>
          </tr>
        `;
      }).join("");
    }

    function renderAnalytics() {
      const s = computeStats();
      const statusChart = document.getElementById("analyticsStatusChart");
      if (statusChart) {
        const total = Math.max(1, s.total);
        const resPct = Math.round((s.resolved / total) * 100);
        const progPct = Math.round((s.inProgress / total) * 100);
        const pendPct = Math.max(0, 100 - resPct - progPct);
        statusChart.innerHTML = `
          <div class="bar-chart-list">
            <div class="bar-row">
              <div class="bar-row-head"><span>Resolved (${s.resolved})</span><span>${resPct}%</span></div>
              <div class="bar-track"><div class="bar-fill" style="width:${resPct}%; background:#047857;"></div></div>
            </div>
            <div class="bar-row">
              <div class="bar-row-head"><span>In Progress (${s.inProgress})</span><span>${progPct}%</span></div>
              <div class="bar-track"><div class="bar-fill" style="width:${progPct}%; background:#d97706;"></div></div>
            </div>
            <div class="bar-row">
              <div class="bar-row-head"><span>Pending / Under Review (${s.pending})</span><span>${pendPct}%</span></div>
              <div class="bar-track"><div class="bar-fill" style="width:${pendPct}%; background:#1d4ed8;"></div></div>
            </div>
          </div>
        `;
      }

      const catChart = document.getElementById("analyticsCategoryChart");
      if (catChart) {
        const counts = {};
        complaints.forEach((c) => { counts[c.category] = (counts[c.category] || 0) + 1; });
        const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
        const max = Math.max(1, ...entries.map((e) => e[1]));
        catChart.innerHTML = entries.length
          ? entries.map(([name, cnt]) => `
            <div class="bar-row">
              <div class="bar-row-head"><span>${escapeHtml(name)}</span><span>${cnt}</span></div>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.round((cnt / max) * 100)}%;"></div></div>
            </div>
          `).join("")
          : `<div class="empty-state">No category data available.</div>`;
      }

      const monthChart = document.getElementById("analyticsMonthlyChart");
      if (monthChart) {
        const months = {};
        complaints.forEach((c) => {
          const iso = (c.createdAtIso || "").slice(0, 7) || "2026-11";
          months[iso] = (months[iso] || 0) + 1;
        });
        const entries = Object.entries(months).sort();
        const max = Math.max(1, ...entries.map((e) => e[1]));
        monthChart.innerHTML = entries.map(([m, cnt]) => `
          <div class="bar-row">
            <div class="bar-row-head"><span>${escapeHtml(m)}</span><span>${cnt} complaints</span></div>
            <div class="bar-track"><div class="bar-fill" style="width:${Math.round((cnt / max) * 100)}%; background: var(--accent);"></div></div>
          </div>
        `).join("");
      }
    }

    // Export CSV
    function exportCsv() {
      if (usePhpBackend) {
        window.location.href = "php/admin.php?action=export_csv";
        return;
      }
      const headers = ["Complaint ID", "Title", "Category", "Priority", "Status", "Department", "Location", "City", "Pincode", "Incident Date", "Reporter", "Contact", "Admin Remarks", "Submitted At"];
      const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
      const rows = complaints.map((c) => [
        c.id, c.title, c.category, c.priority, c.status, c.department, c.location, c.city, c.pincode, c.incidentDate, c.reporter, c.contactNumber, c.remark, c.createdAt
      ].map(esc).join(","));
      const csv = [headers.map(esc).join(","), ...rows].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `complaints_report_${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
      URL.revokeObjectURL(url);
    }

    document.getElementById("exportCsvBtn")?.addEventListener("click", exportCsv);
    document.getElementById("adminExportCsvQuick")?.addEventListener("click", exportCsv);

    // Filters
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStatus = btn.dataset.status || "All";
        filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
        renderAdminList();
      });
    });
    searchEl?.addEventListener("input", renderAdminList);
    catFilter?.addEventListener("change", renderAdminList);
    prioFilter?.addEventListener("change", renderAdminList);

    // Status update & delete modal
    let pendingDeleteId = null;
    const delModal = document.getElementById("deleteConfirmModal");
    const delIdSpan = document.getElementById("delConfirmId");
    document.getElementById("closeDeleteModal")?.addEventListener("click", () => delModal?.classList.add("hidden"));
    document.getElementById("cancelDeleteBtn")?.addEventListener("click", () => delModal?.classList.add("hidden"));

    async function updateComplaintStatus(id, status, department, remark) {
      if (usePhpBackend) {
        const res = await fetch("php/complaints.php?action=update_status", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ id, status, department, remark })
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          setToast(adminToast, data.error || "Update failed.", true);
          return;
        }
        await reloadBackendComplaints();
      } else {
        const item = complaints.find((c) => c.id === id);
        if (!item) return;
        item.status = status;
        item.department = department;
        item.remark = remark;
        if (!Array.isArray(item.history)) item.history = [];
        const ts = formatNow();
        item.history.push({
          status,
          department,
          remark: remark || `Status updated to ${status}.`,
          changedBy: currentUser.full_name,
          date: ts
        });
        saveStore(STORAGE_KEY, complaints);

        if (item.userId) {
          const nid = demoNotifications.reduce((m, n) => Math.max(m, n.id || 0), 0) + 1;
          demoNotifications.unshift({
            id: nid,
            userId: item.userId,
            trackingCode: id,
            title: `Complaint ${status} (${id})`,
            message: `Your complaint ${id} is now ${status} under ${department}.${remark ? " Remark: " + remark : ""}`,
            isRead: false,
            createdAt: ts
          });
          saveStore(DEMO_NOTIFS_KEY, demoNotifications);
        }
      }

      renderStats();
      renderOverviewTable();
      renderAdminList();
      renderCategoriesAndDepts();
      setToast(adminToast, `Updated ${id} → ${status} (${department}).`, false);
    }

    listEl?.addEventListener("click", async (e) => {
      const saveBtn = e.target.closest(".admin-save-btn");
      const resolveBtn = e.target.closest(".admin-resolve-btn");
      const viewBtn = e.target.closest(".admin-view-btn");
      const delBtn = e.target.closest(".admin-delete-btn");
      if (!saveBtn && !resolveBtn && !viewBtn && !delBtn) return;

      const controls = (saveBtn || resolveBtn || viewBtn || delBtn).closest(".admin-controls");
      const id = controls?.dataset.id;
      if (!id) return;

      if (viewBtn) {
        const item = complaints.find((c) => c.id === id);
        if (item) openDetailModal(item);
        return;
      }

      if (saveBtn || resolveBtn) {
        const statusSelect = controls.querySelector(".admin-status-select");
        const deptSelect = controls.querySelector(".admin-dept-select");
        const remarkInput = controls.querySelector(".admin-remark-input");
        const newStatus = resolveBtn ? "Resolved" : (statusSelect?.value || "Submitted");
        const dept = deptSelect?.value || "Pending Assignment";
        const remark = remarkInput?.value.trim() || (resolveBtn ? "Resolved and verified by Administrator." : "");
        await updateComplaintStatus(id, newStatus, dept, remark);
        return;
      }

      if (delBtn) {
        pendingDeleteId = id;
        if (delIdSpan) delIdSpan.textContent = id;
        delModal?.classList.remove("hidden");
      }
    });

    document.getElementById("confirmDeleteBtn")?.addEventListener("click", async () => {
      if (!pendingDeleteId) return;
      const id = pendingDeleteId;
      pendingDeleteId = null;
      delModal?.classList.add("hidden");

      if (usePhpBackend) {
        const res = await fetch("php/complaints.php?action=delete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ id })
        });
        const data = await res.json();
        if (!res.ok || !data.ok) {
          setToast(adminToast, data.error || "Failed to delete.", true);
          return;
        }
        await reloadBackendComplaints();
      } else {
        complaints = complaints.filter((c) => c.id !== id);
        saveStore(STORAGE_KEY, complaints);
      }
      renderStats();
      renderOverviewTable();
      renderAdminList();
      renderCategoriesAndDepts();
      setToast(adminToast, `Deleted complaint ${id}.`, false);
    });

    // Add Category & Department
    document.getElementById("addCategoryForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("newCatName").value.trim();
      const default_department = document.getElementById("newCatDept").value;
      if (!name) return;
      if (usePhpBackend) {
        await fetch("php/admin.php?action=add_category", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ name, default_department })
        });
        const res = await fetch("php/admin.php?action=overview", { credentials: "same-origin" });
        adminOverviewCache = await res.json();
      } else {
        const id = demoCategories.reduce((m, c) => Math.max(m, c.id || 0), 0) + 1;
        demoCategories.push({ id, name, default_department, is_active: 1 });
        saveStore(DEMO_CATS_KEY, demoCategories);
      }
      e.target.reset();
      renderCategoriesAndDepts();
      setToast(adminToast, `Category "${name}" added.`, false);
    });

    document.getElementById("adminCategoriesTableBody")?.addEventListener("click", async (e) => {
      const btn = e.target.closest(".toggle-cat-btn");
      if (!btn) return;
      const id = Number(btn.dataset.catId);
      if (usePhpBackend) {
        await fetch("php/admin.php?action=toggle_category", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ id })
        });
        const res = await fetch("php/admin.php?action=overview", { credentials: "same-origin" });
        adminOverviewCache = await res.json();
      } else {
        const c = demoCategories.find((cat) => cat.id === id);
        if (c) c.is_active = c.is_active ? 0 : 1;
        saveStore(DEMO_CATS_KEY, demoCategories);
      }
      renderCategoriesAndDepts();
    });

    document.getElementById("addDeptForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("newDeptName").value.trim();
      const contact_email = document.getElementById("newDeptEmail").value.trim();
      if (!name) return;
      if (usePhpBackend) {
        await fetch("php/admin.php?action=add_department", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "same-origin",
          body: JSON.stringify({ name, contact_email })
        });
        const res = await fetch("php/admin.php?action=overview", { credentials: "same-origin" });
        adminOverviewCache = await res.json();
      } else {
        const id = demoDepartments.reduce((m, d) => Math.max(m, d.id || 0), 0) + 1;
        demoDepartments.push({ id, name, contact_email });
        saveStore(DEMO_DEPTS_KEY, demoDepartments);
      }
      e.target.reset();
      renderCategoriesAndDepts();
      renderAdminList();
      setToast(adminToast, `Department "${name}" added.`, false);
    });

    document.getElementById("resetDemoBtn")?.addEventListener("click", () => {
      if (usePhpBackend) return;
      complaints = structuredClone(SAMPLE_COMPLAINTS);
      saveStore(STORAGE_KEY, complaints);
      renderStats();
      renderOverviewTable();
      renderAdminList();
      setToast(adminToast, "Default sample complaints restored.", false);
    });

    renderOverviewTable();
    renderAdminList();
    renderCategoriesAndDepts();
    renderUsersTable();
  }

  // --- Page: CONTACT US ---
  function initContactPage() {
    const form = document.getElementById("contactForm");
    const toast = document.getElementById("contactToast");

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const payload = {
        name: document.getElementById("contactName")?.value.trim() || "",
        email: document.getElementById("contactEmail")?.value.trim() || "",
        subject: document.getElementById("contactSubject")?.value.trim() || "",
        message: document.getElementById("contactMessage")?.value.trim() || ""
      };
      if (!payload.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) || !payload.subject || !payload.message) {
        setToast(toast, "Please fill in all fields with a valid email address.", true);
        return;
      }

      if (usePhpBackend) {
        try {
          const res = await fetch("php/contact.php", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          const data = await res.json();
          if (!res.ok || !data.ok) {
            setToast(toast, data.error || "Unable to send message.", true);
            return;
          }
        } catch (_) {
          setToast(toast, "Network error sending message.", true);
          return;
        }
      } else {
        const msgs = loadStore(DEMO_CONTACT_KEY, []);
        msgs.unshift({ ...payload, createdAt: formatNow() });
        saveStore(DEMO_CONTACT_KEY, msgs);
      }

      form.reset();
      setToast(toast, "Thank you! Your inquiry has been sent to our Support Team.", false);
    });
  }

  // --- Bootstrap ---
  async function init() {
    initPasswordToggles();
    initNavigation();
    await detectBackendAndSync();

    switch (pageName) {
      case "home":
        initHomePage();
        break;
      case "login":
        initLoginPage();
        break;
      case "register":
        initRegisterPage();
        break;
      case "report":
        initReportPage();
        break;
      case "track":
        initTrackPage();
        break;
      case "dashboard":
        await initDashboardPage();
        break;
      case "my-complaints":
        await initMyComplaintsPage();
        break;
      case "admin":
        await initAdminPage();
        break;
      case "contact":
        initContactPage();
        break;
      default:
        renderStats();
    }
  }

  init();
})();
