# Community Complaint & Problem Reporting System

**Zeal Education Society's Zeal College of Engineering and Research, Narhe, Pune – 411041 | India**  
**Computer Engineering Department — PBL / Seminar Presentation (AY 2026–2027, Semester I)**  
**Presented by:** Group 35

---

## Application Pages & Folder Structure

```text
community-complaint-system/
├── index.html             # Home page (summary stats, quick tracking lookup, recent issues)
├── login.html             # Resident & Admin login page
├── register.html          # New Resident registration page
├── report.html            # Submit / Register a new complaint (with optional photo)
├── track.html             # Search & filter complaints by ID, category, and status
├── admin.html             # Administrator review dashboard (update status, remarks, delete)
├── about.html             # PBL / Seminar documentation (Objectives, Architecture, References)
├── styles.css             # Shared responsive styles across all pages
├── app.js                 # Multi-page logic (Demo Mode via localStorage + Live PHP/MySQL Mode)
├── README.md              # Setup & usage guide
├── database/
│   └── schema.sql         # MySQL/MariaDB tables & sample seed data
├── php/
│   ├── config.php         # Database credentials & upload settings
│   ├── db.php             # PDO connection & JSON/session helpers
│   ├── auth.php           # Register, login, logout & session API
│   └── complaints.php     # List, search, submit (with photo), update status & delete API
└── uploads/               # Stores uploaded complaint images (in PHP/XAMPP mode)
```

---

## Option 1: Instant Preview (No Server Required)
1. Double-click `index.html` to open the Home page in Chrome, Edge, or Firefox.
2. Navigate between **Home**, **Report Issue**, **Track Issues**, **Admin Panel**, **Login**, **Register**, and **About Project**.
3. Everything runs seamlessly in **Demo Mode (Browser Storage)** using `localStorage`.

---

## Option 2: Full PHP + MySQL Setup (XAMPP Classroom Demo)
1. Open **XAMPP Control Panel** and start **Apache** and **MySQL**.
2. Copy the entire `community-complaint-system` folder into:
   `C:\xampp\htdocs\community-complaint-system`
3. Open **phpMyAdmin** (`http://localhost/phpmyadmin`), go to **Import**, select `database/schema.sql`, and click **Import**.
4. Update `DB_PASS` in `php/config.php` if your MySQL `root` user uses a password.
5. Open `http://localhost/community-complaint-system/` — the top bar will switch to **Live Mode: PHP + MySQL**.

### Default Demo Accounts (Both Demo Mode & XAMPP Live Mode)
- **Admin:** `admin@zcoer.edu` / `admin123`
- **Resident:** `resident@zcoer.edu` / `resident123`
