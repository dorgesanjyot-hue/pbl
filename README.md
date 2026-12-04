# Community Complaint & Problem Reporting System

A modern, full-stack public grievance management platform enabling citizens to report neighborhood problems, track complaint resolution timelines, receive status notifications, and empower local authorities with department routing, analytics, and CSV reporting.

---

## Application Pages & Folder Structure

```text
community-complaint-system/
├── index.html             # Public homepage (hero, live stats, how it works, 10 categories, FAQ)
├── about.html             # Platform mission, service charter, and municipal departments
├── contact.html           # Support Team contact form and civic helpline details
├── login.html             # Citizen & Administrator login (email/mobile, show/hide password)
├── register.html          # Citizen registration (name, email, mobile, address, city, pincode)
├── dashboard.html         # Citizen dashboard (stats, recent table, notifications, profile)
├── report.html            # Detailed complaint submission form with photo evidence preview
├── track.html             # Complaint ID lookup with 4-stage visual progress timeline
├── my-complaints.html     # Logged-in citizen's complaints (search, category/status filter, sort)
├── admin.html             # Administrator console (queue, departments, categories, users, analytics, CSV)
├── styles.css             # Responsive Navy Blue, Royal Blue, White & Light Blue design system
├── app.js                 # Multi-page application logic (Demo Mode + Live PHP/MySQL Mode)
├── README.md              # Setup & usage guide
├── database/
│   └── schema.sql         # MySQL/MariaDB schema & sample seed records
├── php/
│   ├── config.php         # Database credentials & upload settings
│   ├── db.php             # PDO connection, session, auth & JSON helpers
│   ├── auth.php           # Register, login (email/mobile), profile update, logout API
│   ├── complaints.php     # List, filter, track, submit (with photo), update status & delete API
│   ├── notifications.php  # Fetch and mark-read user notifications API
│   ├── admin.php          # Categories, departments, user directory, analytics & CSV export API
│   └── contact.php        # Contact Us inquiry submission API
└── uploads/               # Uploaded complaint evidence images (PHP/XAMPP mode)
```

---

## Option 1: Instant Preview (Demo Mode — Browser Storage)
1. Serve or open `index.html` in Chrome, Edge, or Firefox.
2. All features—registration, login, complaint submission, tracking timeline, notifications, admin status updates, analytics, and CSV export—work immediately using `localStorage`.

---

## Option 2: Full PHP + MySQL Setup (XAMPP)
1. Open **XAMPP Control Panel** and start **Apache** and **MySQL**.
2. Copy the `community-complaint-system` folder into:
   `C:\xampp\htdocs\community-complaint-system`
3. Open **phpMyAdmin** (`http://localhost/phpmyadmin`), click **Import**, choose `database/schema.sql`, and click **Import**.
   *(If upgrading from an older version, drop the previous `community_complaints` database first so all new tables and columns are created cleanly.)*
4. Check `php/config.php` and update `DB_PASS` if your MySQL `root` user has a password.
5. Visit `http://localhost/community-complaint-system/` — the top bar will automatically switch to **Live Mode: PHP + MySQL**.

### Default Demonstration Accounts
- **Citizen Account:** `citizen@civicportal.org` / `citizen123`
- **Administrator Account:** `admin@civicportal.org` / `admin123`
