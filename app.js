(() => {
  const STORAGE_KEY = "zcoer_civicresolve_complaints_v1";
  const TEAM_STORAGE_KEY = "zcoer_civicresolve_team_v1";
  const DEMO_USERS_KEY = "zcoer_civicresolve_demo_users_v1";
  const DEMO_SESSION_KEY = "zcoer_civicresolve_demo_session_v1";

  const SAMPLE_COMPLAINTS = [
    {
      id: "ZC-2026-101",
      title: "Classroom projector & lighting outage in Lab 304",
      category: "Campus Maintenance",
      context: "College Campus",
      location: "ZCOER Computer Dept, 3rd Floor",
      description: "Two overhead tube lights and the ceiling projector socket are non-functional before practical sessions.",
      reporter: "Group 35 Student",
      status: "In Progress",
      createdAt: "18 Aug 2026, 10:15 AM",
      remark: "Electrical maintenance team inspected Lab 304; replacement ballast scheduled.",
      photo: ""
    },
    {
      id: "ZC-2026-102",
      title: "Water pipeline leakage near Wing B parking",
      category: "Water Leakage",
      context: "Residential Society",
      location: "Narhe Heights Society, Wing B",
      description: "Continuous water seepage from the main supply valve causing slippery pavement near two-wheeler parking.",
      reporter: "Rohan Deshmukh",
      status: "Submitted",
      createdAt: "19 Aug 2026, 08:40 AM",
      remark: "",
      photo: ""
    },
    {
      id: "ZC-2026-103",
      title: "Blocked roadside storm drain on main approach road",
      category: "Road Damage",
      context: "Local Community",
      location: "Narhe-Ambegaon Link Road",
      description: "Heavy silt and plastic debris blocking drainage grate, causing waterlogging after evening rain.",
      reporter: "Sneha Patil",
      status: "Resolved",
      createdAt: "14 Aug 2026, 04:20 PM",
      remark: "Drainage grate cleared and debris removed by local sanitation crew.",
      photo: ""
    },
    {
      id: "ZC-2026-104",
      title: "Irregular waste collection pickup in Sector 4",
      category: "Waste Collection",
      context: "Municipal Support Desk",
      location: "Narhe Ward, Sector 4 Lane 2",
      description: "Dry and wet waste collection van missed scheduled morning pickup for two consecutive days.",
      reporter: "Amit Joshi",
      status: "In Progress",
      createdAt: "19 Aug 2026, 09:05 AM",
      remark: "Assigned to Ward Sanitation Supervisor for morning route verification.",
      photo: ""
    }
  ];

  const DEFAULT_DEMO_USERS = [
    { full_name: "ZCOER System Admin", email: "admin@zcoer.edu", password: "admin123", role: "admin" },
    { full_name: "Demo Resident", email: "resident@zcoer.edu", password: "resident123", role: "resident" }
  ];

  const pageName = document.body.dataset.page || "home";
  let usePhpBackend = false;
  let currentUser = null;
  let complaints = loadLocalComplaints();

  // --- Storage Helpers ---
  function loadLocalComplaints() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return structuredClone(SAMPLE_COMPLAINTS);
  }

  function saveLocalComplaints() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(complaints));
    } catch (_) {}
  }

  function loadDemoUsers() {
    try {
      const raw = localStorage.getItem(DEMO_USERS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return structuredClone(DEFAULT_DEMO_USERS);
  }

  function saveDemoUsers(users) {
    try {
      localStorage.setItem(DEMO_USERS_KEY, JSON.stringify(users));
    } catch (_) {}
  }

  function loadDemoSession() {
    try {
      const raw = localStorage.getItem(DEMO_SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (_) {
      return null;
    }
  }

  function saveDemoSession(user) {
    try {
      if (user) {
        localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(DEMO_SESSION_KEY);
      }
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
    if (status === "In Progress") return "status-in-progress";
    if (status === "Resolved") return "status-resolved";
    return "status-submitted";
  }

  // --- Shared Navigation & Auth Header ---
  function initNavigation() {
    const navToggle = document.getElementById("navToggle");
    const mainNav = document.getElementById("mainNav");
    navToggle?.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    const logoutBtn = document.getElementById("navLogoutBtn");
    logoutBtn?.addEventListener("click", async () => {
      if (usePhpBackend) {
        try {
          await fetch("php/auth.php?action=logout", { method: "POST", credentials: "same-origin" });
        } catch (_) {}
      }
      currentUser = null;
      saveDemoSession(null);
      syncNavbarAuth();
      if (pageName === "admin") {
        initAdminPage();
      } else {
        window.location.href = "index.html";
      }
    });
  }

  function syncNavbarAuth() {
    const userBadge = document.getElementById("navUserBadge");
    const loginLink = document.getElementById("navLoginLink");
    const registerLink = document.getElementById("navRegisterLink");
    const logoutBtn = document.getElementById("navLogoutBtn");
    const modeBadge = document.getElementById("backendModeBadge");

    if (modeBadge) {
      modeBadge.textContent = usePhpBackend ? "Live Mode: PHP + MySQL" : "Demo Mode: Browser Storage";
      modeBadge.classList.toggle("live", usePhpBackend);
    }

    if (currentUser) {
      if (userBadge) {
        userBadge.textContent = `${currentUser.full_name} (${currentUser.role})`;
        userBadge.classList.remove("hidden");
      }
      loginLink?.classList.add("hidden");
      registerLink?.classList.add("hidden");
      logoutBtn?.classList.remove("hidden");
    } else {
      userBadge?.classList.add("hidden");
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
            await fetchPhpSession();
            syncNavbarAuth();
            return;
          }
        }
      } catch (_) {}
    }

    usePhpBackend = false;
    currentUser = loadDemoSession();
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
    }
  }

  // --- Shared Stats & Card Renderer ---
  function renderStats() {
    const statTotal = document.getElementById("statTotal");
    const statSubmitted = document.getElementById("statSubmitted");
    const statProgress = document.getElementById("statProgress");
    const statResolved = document.getElementById("statResolved");
    if (!statTotal) return;

    statTotal.textContent = String(complaints.length);
    statSubmitted.textContent = String(complaints.filter((c) => c.status === "Submitted").length);
    statProgress.textContent = String(complaints.filter((c) => c.status === "In Progress").length);
    statResolved.textContent = String(complaints.filter((c) => c.status === "Resolved").length);
  }

  function renderComplaintCardHtml(c, isAdmin = false) {
    const safeId = escapeHtml(c.id);
    const photoHtml = c.photo
      ? `<div class="complaint-photo"><img src="${escapeHtml(c.photo)}" alt="Attachment for ${safeId}" /></div>`
      : "";
    const remarkHtml = c.remark
      ? `<div class="admin-remark"><strong>Admin Update:</strong> ${escapeHtml(c.remark)}</div>`
      : "";
    const adminControlsHtml = isAdmin
      ? `
        <div class="admin-controls" data-id="${safeId}">
          <select aria-label="Status for ${safeId}" class="admin-status-select">
            <option value="Submitted" ${c.status === "Submitted" ? "selected" : ""}>Submitted</option>
            <option value="In Progress" ${c.status === "In Progress" ? "selected" : ""}>In Progress</option>
            <option value="Resolved" ${c.status === "Resolved" ? "selected" : ""}>Resolved</option>
          </select>
          <input type="text" class="admin-remark-input" placeholder="Add official admin remark..." value="${escapeHtml(c.remark)}" />
          <button type="button" class="admin-save-btn">Update</button>
          <button type="button" class="admin-delete-btn">Delete</button>
        </div>
      `
      : "";

    return `
      <article class="complaint-item">
        <div class="complaint-top">
          <div class="complaint-id-group">
            <span class="ticket-id">${safeId}</span>
            <span class="cat-tag">${escapeHtml(c.category)}</span>
            <span class="cat-tag">${escapeHtml(c.context)}</span>
          </div>
          <span class="status-badge ${statusClassName(c.status)}">${escapeHtml(c.status)}</span>
        </div>
        <div class="complaint-title">${escapeHtml(c.title)}</div>
        <p class="complaint-desc">${escapeHtml(c.description)}</p>
        <div class="complaint-meta">
          <span><strong>Location:</strong> ${escapeHtml(c.location)}</span>
          <span><strong>Reported by:</strong> ${escapeHtml(c.reporter)}</span>
          <span><strong>Date:</strong> ${escapeHtml(c.createdAt)}</span>
        </div>
        ${photoHtml}
        ${remarkHtml}
        ${adminControlsHtml}
      </article>
    `;
  }

  // --- Page: HOME (index.html) ---
  function initHomePage() {
    renderStats();
    loadTeamDetails();

    const recentEl = document.getElementById("recentComplaints");
    if (recentEl) {
      const topFour = complaints.slice(0, 4);
      recentEl.innerHTML = topFour.length
        ? topFour.map((c) => renderComplaintCardHtml(c, false)).join("")
        : `<div class="empty-state">No issues reported yet. <a href="report.html">Submit the first issue</a>.</div>`;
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
        quickResult.innerHTML = `<div class="empty-state">No complaint found matching "<strong>${escapeHtml(quickInput.value)}</strong>". <a href="track.html">Browse all issues</a>.</div>`;
      }
    });
  }

  // --- Page: LOGIN (login.html) ---
  function initLoginPage() {
    const form = document.getElementById("loginForm");
    const emailEl = document.getElementById("loginEmail");
    const passEl = document.getElementById("loginPassword");
    const toastEl = document.getElementById("loginToast");

    document.querySelectorAll("[data-fill-email]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (emailEl) emailEl.value = btn.dataset.fillEmail || "";
        if (passEl) passEl.value = btn.dataset.fillPass || "";
      });
    });

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const email = (emailEl?.value || "").trim().toLowerCase();
      const password = passEl?.value || "";

      if (!email || !password) {
        setToast(toastEl, "Please enter your email and password.", true);
        return;
      }

      if (usePhpBackend) {
        try {
          const res = await fetch("php/auth.php?action=login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify({ email, password })
          });
          const data = await res.json();
          if (!res.ok || !data.ok) {
            setToast(toastEl, data.error || "Invalid login credentials.", true);
            return;
          }
          currentUser = data.user;
          window.location.href = currentUser.role === "admin" ? "admin.html" : "report.html";
        } catch (_) {
          setToast(toastEl, "Could not connect to PHP authentication server.", true);
        }
        return;
      }

      // Demo Mode Login
      const users = loadDemoUsers();
      const found = users.find((u) => u.email.toLowerCase() === email && u.password === password);
      if (!found) {
        setToast(toastEl, "Invalid email or password. Try the demo accounts shown below.", true);
        return;
      }
      const userSession = { full_name: found.full_name, email: found.email, role: found.role };
      saveDemoSession(userSession);
      window.location.href = userSession.role === "admin" ? "admin.html" : "report.html";
    });
  }

  // --- Page: REGISTER (register.html) ---
  function initRegisterPage() {
    const form = document.getElementById("registerForm");
    const nameEl = document.getElementById("regName");
    const emailEl = document.getElementById("regEmail");
    const passEl = document.getElementById("regPassword");
    const confirmEl = document.getElementById("regConfirm");
    const toastEl = document.getElementById("registerToast");

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const full_name = (nameEl?.value || "").trim();
      const email = (emailEl?.value || "").trim().toLowerCase();
      const password = passEl?.value || "";
      const confirm = confirmEl?.value || "";

      if (!full_name || !email || password.length < 6) {
        setToast(toastEl, "Enter full name, valid email, and password (min 6 characters).", true);
        return;
      }
      if (password !== confirm) {
        setToast(toastEl, "Passwords do not match.", true);
        return;
      }

      if (usePhpBackend) {
        try {
          const res = await fetch("php/auth.php?action=register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "same-origin",
            body: JSON.stringify({ full_name, email, password })
          });
          const data = await res.json();
          if (!res.ok || !data.ok) {
            setToast(toastEl, data.error || "Registration failed.", true);
            return;
          }
          window.location.href = "report.html";
        } catch (_) {
          setToast(toastEl, "Could not connect to PHP registration server.", true);
        }
        return;
      }

      // Demo Mode Register
      const users = loadDemoUsers();
      if (users.some((u) => u.email.toLowerCase() === email)) {
        setToast(toastEl, "An account with this email already exists.", true);
        return;
      }
      const newUser = { full_name, email, password, role: "resident" };
      users.push(newUser);
      saveDemoUsers(users);
      saveDemoSession({ full_name, email, role: "resident" });
      window.location.href = "report.html";
    });
  }

  // --- Page: REPORT ISSUE (report.html) ---
  function initReportPage() {
    const form = document.getElementById("complaintForm");
    const reporterInput = document.getElementById("cReporter");
    const photoInput = document.getElementById("cPhoto");
    const previewWrap = document.getElementById("photoPreviewWrap");
    const previewImg = document.getElementById("photoPreviewImg");
    const clearPhotoBtn = document.getElementById("clearPhotoBtn");
    const toastEl = document.getElementById("formToast");
    const successBanner = document.getElementById("reportSuccessBanner");
    const createdTicketIdEl = document.getElementById("createdTicketId");
    const trackCreatedLink = document.getElementById("trackCreatedLink");

    if (currentUser && reporterInput && !reporterInput.value) {
      reporterInput.value = currentUser.full_name;
    }

    let pendingPhotoDataUrl = "";

    photoInput?.addEventListener("change", () => {
      const file = photoInput.files?.[0];
      if (!file) {
        clearPhoto();
        return;
      }
      if (!file.type.startsWith("image/")) {
        setToast(toastEl, "Please select a valid image file.", true);
        photoInput.value = "";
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

    function clearPhoto() {
      pendingPhotoDataUrl = "";
      if (photoInput) photoInput.value = "";
      if (previewImg) previewImg.src = "";
      previewWrap?.classList.add("hidden");
    }

    clearPhotoBtn?.addEventListener("click", clearPhoto);

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const title = document.getElementById("cTitle").value.trim();
      const category = document.getElementById("cCategory").value;
      const context = document.getElementById("cContext").value;
      const location = document.getElementById("cLocation").value.trim();
      const description = document.getElementById("cDescription").value.trim();
      const reporter = (reporterInput?.value || "").trim() || currentUser?.full_name || "Community Resident";

      if (!title || !location || !description) {
        setToast(toastEl, "Please fill in Issue Title, Location, and Description.", true);
        return;
      }

      if (usePhpBackend) {
        try {
          const fd = new FormData();
          fd.append("title", title);
          fd.append("category", category);
          fd.append("context", context);
          fd.append("location", location);
          fd.append("description", description);
          fd.append("reporter", reporter);
          if (photoInput?.files?.[0]) {
            fd.append("photo", photoInput.files[0]);
          }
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
          if (currentUser && reporterInput) reporterInput.value = currentUser.full_name;
          clearPhoto();
        } catch (_) {
          setToast(toastEl, "Network error submitting to PHP server.", true);
        }
        return;
      }

      // Demo Mode Save
      const nextNum = 101 + complaints.length;
      const now = new Date();
      const timestamp = now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }) +
        ", " + now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

      const newTicket = {
        id: `ZC-2026-${nextNum}`,
        title,
        category,
        context,
        location,
        description,
        reporter,
        status: "Submitted",
        createdAt: timestamp,
        remark: "",
        photo: pendingPhotoDataUrl
      };

      complaints.unshift(newTicket);
      saveLocalComplaints();
      form.reset();
      if (currentUser && reporterInput) reporterInput.value = currentUser.full_name;
      clearPhoto();
      showSuccess(newTicket.id);
    });

    function showSuccess(id) {
      setToast(toastEl, "", false);
      if (createdTicketIdEl) createdTicketIdEl.textContent = id;
      if (trackCreatedLink) trackCreatedLink.href = `track.html?q=${encodeURIComponent(id)}`;
      successBanner?.classList.remove("hidden");
    }
  }

  // --- Page: TRACK ISSUES (track.html) ---
  function initTrackPage() {
    renderStats();
    const listEl = document.getElementById("complaintList");
    const searchEl = document.getElementById("searchInput");
    const catSelect = document.getElementById("categoryFilter");
    const filterButtons = document.querySelectorAll("#statusFilters .filter-btn");

    let activeStatus = "All";
    const params = new URLSearchParams(window.location.search);
    const initialQ = params.get("q");
    if (initialQ && searchEl) searchEl.value = initialQ;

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
          c.category.toLowerCase().includes(q) ||
          c.context.toLowerCase().includes(q) ||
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

  // --- Page: ADMIN DASHBOARD (admin.html) ---
  function initAdminPage() {
    renderStats();
    const listEl = document.getElementById("adminComplaintList");
    const searchEl = document.getElementById("adminSearchInput");
    const filterButtons = document.querySelectorAll("#adminStatusFilters .filter-btn");
    const resetBtn = document.getElementById("resetDemoBtn");
    const guardNotice = document.getElementById("adminGuardNotice");
    const toastEl = document.getElementById("adminToast");

    let activeStatus = "All";
    const isPhpAdminMissing = usePhpBackend && (!currentUser || currentUser.role !== "admin");
    guardNotice?.classList.toggle("hidden", !isPhpAdminMissing);
    resetBtn?.classList.toggle("hidden", usePhpBackend);

    function renderAdminList() {
      const q = (searchEl?.value || "").trim().toLowerCase();
      const filtered = complaints.filter((c) => {
        if (activeStatus !== "All" && c.status !== activeStatus) return false;
        if (!q) return true;
        return (
          c.id.toLowerCase().includes(q) ||
          c.title.toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
        );
      });

      if (listEl) {
        listEl.innerHTML = filtered.length
          ? filtered.map((c) => renderComplaintCardHtml(c, true)).join("")
          : `<div class="empty-state">No complaints in this view.</div>`;
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStatus = btn.dataset.status || "All";
        filterButtons.forEach((b) => b.classList.toggle("active", b === btn));
        renderAdminList();
      });
    });

    searchEl?.addEventListener("input", renderAdminList);

    resetBtn?.addEventListener("click", () => {
      if (usePhpBackend) return;
      complaints = structuredClone(SAMPLE_COMPLAINTS);
      saveLocalComplaints();
      renderStats();
      renderAdminList();
      setToast(toastEl, "Sample complaints restored.", false);
    });

    listEl?.addEventListener("click", async (e) => {
      const saveBtn = e.target.closest(".admin-save-btn");
      const delBtn = e.target.closest(".admin-delete-btn");
      if (!saveBtn && !delBtn) return;

      const controls = (saveBtn || delBtn).closest(".admin-controls");
      const id = controls?.dataset.id;
      if (!id) return;

      if (saveBtn) {
        const status = controls.querySelector(".admin-status-select")?.value;
        const remark = controls.querySelector(".admin-remark-input")?.value.trim() || "";
        if (!status) return;

        if (usePhpBackend) {
          try {
            const res = await fetch("php/complaints.php?action=update_status", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              credentials: "same-origin",
              body: JSON.stringify({ id, status, remark })
            });
            const data = await res.json();
            if (!res.ok || !data.ok) {
              setToast(toastEl, data.error || "Admin login required to update status.", true);
              return;
            }
            await reloadBackendComplaints();
            renderStats();
            renderAdminList();
            setToast(toastEl, `Updated ${id} to "${status}".`, false);
          } catch (_) {
            setToast(toastEl, "Network error updating record.", true);
          }
          return;
        }

        const item = complaints.find((c) => c.id === id);
        if (!item) return;
        item.status = status;
        item.remark = remark;
        saveLocalComplaints();
        renderStats();
        renderAdminList();
        setToast(toastEl, `Updated ${id} to "${status}".`, false);
      }

      if (delBtn) {
        if (usePhpBackend) {
          try {
            const res = await fetch("php/complaints.php?action=delete", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              credentials: "same-origin",
              body: JSON.stringify({ id })
            });
            const data = await res.json();
            if (!res.ok || !data.ok) {
              setToast(toastEl, data.error || "Admin login required to delete.", true);
              return;
            }
            await reloadBackendComplaints();
            renderStats();
            renderAdminList();
            setToast(toastEl, `Deleted ${id}.`, false);
          } catch (_) {
            setToast(toastEl, "Network error deleting record.", true);
          }
          return;
        }

        complaints = complaints.filter((c) => c.id !== id);
        saveLocalComplaints();
        renderStats();
        renderAdminList();
        setToast(toastEl, `Deleted ${id}.`, false);
      }
    });

    renderAdminList();
  }

  // --- Page: ABOUT / PROJECT INFO (about.html) ---
  function initAboutPage() {
    loadTeamDetails();

    const archTiers = document.querySelectorAll(".arch-tier");
    const archDetailBar = document.getElementById("archDetailBar");
    const ARCH_INFO = {
      user: "<strong>User Side (Presentation Layer):</strong> Residents and administrators access the platform via Chrome, Edge, or Firefox. HTML, CSS, and JavaScript render forms, tracking cards, and live filters, sending HTTP requests to the PHP backend.",
      app: "<strong>Application Side (PHP Logic Layer):</strong> Running on XAMPP (Apache), PHP validates user input, manages login sessions, processes new complaint uploads, enforces admin permissions, and builds SQL queries.",
      data: "<strong>Data Side (MySQL / MariaDB Storage):</strong> Stores normalized tables for registered users, complaint records (ID, category, location, description, photo path, timestamps), and status history for reliable retrieval."
    };

    archTiers.forEach((tier) => {
      tier.addEventListener("click", () => {
        archTiers.forEach((t) => t.classList.remove("active"));
        tier.classList.add("active");
        const key = tier.dataset.tier;
        if (key && ARCH_INFO[key] && archDetailBar) {
          archDetailBar.innerHTML = ARCH_INFO[key];
        }
      });
    });
  }

  // --- Team / Group Details Modal ---
  function loadTeamDetails() {
    const displayGroupName = document.getElementById("displayGroupName");
    const displayStudents = document.getElementById("displayStudents");
    const displayGuide = document.getElementById("displayGuide");
    if (!displayGroupName) return;

    try {
      const raw = localStorage.getItem(TEAM_STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        if (data.group) displayGroupName.textContent = data.group;
        if (data.students && displayStudents) displayStudents.textContent = data.students;
        if (data.guide && displayGuide) displayGuide.textContent = data.guide;
      }
    } catch (_) {}

    const teamModal = document.getElementById("teamModal");
    const openBtn = document.getElementById("openTeamModalBtn");
    const closeBtn = document.getElementById("closeTeamModalBtn");
    const cancelBtn = document.getElementById("cancelTeamBtn");
    const teamForm = document.getElementById("teamForm");
    const inputGroup = document.getElementById("inputGroup");
    const inputStudents = document.getElementById("inputStudents");
    const inputGuide = document.getElementById("inputGuide");

    openBtn?.addEventListener("click", () => {
      if (inputGroup) inputGroup.value = displayGroupName.textContent;
      if (inputStudents && displayStudents) {
        inputStudents.value = displayStudents.textContent === "[Add group details]" ? "" : displayStudents.textContent;
      }
      if (inputGuide && displayGuide) {
        inputGuide.value = displayGuide.textContent === "Prof. [Faculty Name]" ? "" : displayGuide.textContent;
      }
      teamModal?.classList.remove("hidden");
    });

    const closeModal = () => teamModal?.classList.add("hidden");
    closeBtn?.addEventListener("click", closeModal);
    cancelBtn?.addEventListener("click", closeModal);
    teamModal?.addEventListener("click", (e) => {
      if (e.target === teamModal) closeModal();
    });

    teamForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const group = inputGroup?.value.trim() || "Group 35";
      const students = inputStudents?.value.trim() || "[Add group details]";
      const guide = inputGuide?.value.trim() || "Prof. [Faculty Name]";

      displayGroupName.textContent = group;
      if (displayStudents) displayStudents.textContent = students;
      if (displayGuide) displayGuide.textContent = guide;

      try {
        localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify({ group, students, guide }));
      } catch (_) {}
      closeModal();
    });
  }

  function setToast(el, msg, isError) {
    if (!el) return;
    el.textContent = msg;
    el.classList.toggle("error", Boolean(isError));
  }

  // --- Bootstrap ---
  async function init() {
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
      case "admin":
        initAdminPage();
        break;
      case "about":
        initAboutPage();
        break;
      default:
        initHomePage();
    }
  }

  init();
})();
