# JobPortal — Online Job Recruitment Portal

> **American International University-Bangladesh (AIUB)**  
> **Faculty of Science and Technology (FST) — Department of Computer Science**  
> **Course:** `CSC 3215` — Web Technologies | **Semester:** Fall 2026-27 | **Section:** G | **Outcome:** `CO3 [PO-c2]`

---

## 1. Project Overview

**JobPortal** is a multi-role web-based **Job Recruitment Portal** designed for Bangladesh's hiring ecosystem. It connects **Job Seekers**, **Employers**, **Recruiters**, and **System Administrators** in a single structured workflow—replacing scattered job posts, manual email CV tracking, and unverified hiring notices with dedicated role portals, client-side form validation, and live same-page DOM updates.

### What Problem It Solves

| Challenge in Traditional Hiring | How JobPortal Solves It |
| :--- | :--- |
| **Fragmented Job Discovery** | Job seekers search and filter openings by keyword, city, category, and job type in one place. |
| **Email & Spreadsheet Chaos** | Employers and recruiters evaluate candidates, update application statuses, and schedule interviews in structured tables. |
| **Zero Status Visibility** | Candidates can track application stages (`Applied`, `Under Review`, `Shortlisted`, `Selected`, `Rejected`), accept offers, or withdraw applications. |
| **Unverified Employers & Listings** | Administrators review and approve/block employer accounts, moderate job listings, and record activity logs before issues reach candidates. |

### Purpose & Impact
- **For Students & Graduates:** Makes internship and entry-level job hunting organized with clear requirements, salary ranges in BDT, and transparent status tracking.
- **For Local Companies & Recruiters:** Speeds up candidate shortlisting, bulk status updates, and interview scheduling without losing CVs.
- **For Platform Governance:** Ensures only verified employers and valid job listings stay active on the portal.

---

## 2. Team Members, Roles & Branch Ownership

The `main` branch contains the complete integrated **Iteration 3** prototype. Each member owns one dedicated role module and develops on their assigned feature branch.

| Role | Team Member (AIUB) | Git Branch | Module Folder | Primary Responsibilities |
| :--- | :--- | :--- | :--- | :--- |
| **Employer** | **Hasibul Hasan Md. Mahin** | `employer` | [`Employer/`](./Employer) | Job posting, job status management, applicant filtering, bulk triage, company profile & password settings |
| **Recruiter** | **Iftekhar Ahmed** | `recruiter` | [`Recruiter/`](./Recruiter) | Screening queue filtering, assigned applicant review, candidate scoring/evaluation, interview scheduling, candidate messaging |
| **Job Seeker** | **Md Shah Wazi Ullah** | `job-seeker` | [`Job_Seeker/`](./Job_Seeker) | Job search & filtering, job details & application submission, job bookmarking, offer acceptance/withdrawal, profile & account registration |
| **Administrator** | **Sk. Mahin Rahman** | `administrator` | [`Administrator/`](./Administrator) | User directory filtering, employer verification/blocking, job moderation, application status overrides & activity log, user creation |

---

## 3. Project Structure

Every role module keeps **HTML**, **CSS**, and **JavaScript** cleanly separated in its own folder:

```text
Job-Portal/
├── index.html                          # Portal landing page linking all 4 role modules
├── README.md                           # Full project documentation & team workflow
├── .gitignore                          # Excludes OS clutter, archives, and documents
│
├── Employer/                           # Hasibul Hasan Md. Mahin (branch: employer)
│   ├── dashboard.html                  # Manage company job postings & status updates
│   ├── post_job.html                   # Create & preview new job listings live
│   ├── manage_applicants.html          # Filter applicants, bulk update & evaluate candidates
│   ├── company_account.html            # Update company profile & employer password
│   ├── style.css                       # Employer module stylesheet
│   └── validation.js                   # Client-side validation & DOM manipulation
│
├── Recruiter/                          # Iftekhar Ahmed (branch: recruiter)
│   ├── dashboard.html                  # Assigned vacancies & candidate screening queue
│   ├── review_applicants.html          # Filter assigned applicants & bulk status updates
│   ├── candidate_evaluation.html       # Candidate CV profile & technical scoring form
│   ├── account.html                    # Schedule interviews, message candidates & password
│   ├── style.css                       # Recruiter module stylesheet
│   └── validation.js                   # Client-side validation & DOM manipulation
│
├── Job_Seeker/                         # Md Shah Wazi Ullah (branch: job-seeker)
│   ├── find_jobs.html                  # Multi-criteria live job search & filter
│   ├── job_details.html                # Full job description, apply form & save bookmark
│   ├── dashboard.html                  # Track submitted applications, accept/withdraw offers
│   ├── profile.html                    # Update profile/CGPA, register seeker & password
│   ├── style.css                       # Job Seeker module stylesheet
│   └── validation.js                   # Client-side validation & DOM manipulation
│
└── Administrator/                      # Sk. Mahin Rahman (branch: administrator)
    ├── manage_users.html               # Filter users, approve employers, block/delete accounts
    ├── manage_jobs.html                # Filter jobs, approve/archive/delete job listings
    ├── manage_applications.html        # Filter apps, update status & insert activity log rows
    ├── account_settings.html           # Create new portal users & update admin password
    ├── style.css                       # Administrator module stylesheet
    └── validation.js                   # Client-side validation & DOM manipulation
```

---

## 4. Technology Stack & Future Roadmap

### Current Phase (Front-End Prototype — Iteration 3)
Built strictly with **plain web standards** and **zero external libraries or frameworks**:
- **HTML5:** Semantic structure (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`), accessible `<label for="...">` associations, structured `<table>` views, and HTML form controls (`<input>`, `<select>`, `<textarea>`, radio buttons, checkboxes, file upload).
- **CSS3:** Clean responsive layouts using Flexbox (`display: flex`), CSS Grid (`grid-template-columns`), custom status badges (`.tag-green`, `.tag-blue`, `.tag-yellow`, `.tag-red`, `.tag-gray`), inline error highlighting (`.input-error`), and mobile media queries (`@media (max-width: 768px)`).
- **Vanilla Client-Side JavaScript:** Plain `function` declarations, `if/else` conditional validation, event listeners (`addEventListener`), and live same-page DOM updates without page reloads or `alert()` popups.

### Why Plain HTML, CSS & Vanilla JS First?
1. Builds mastery of core Web Technologies fundamentals (`CSC 3215`)—semantic markup, separation of concerns, CSS layout, and direct DOM tree manipulation.
2. Ensures every team member can read and explain every single line during lab evaluations and viva without hidden framework abstractions.
3. Keeps the prototype lightweight and runnable in any browser with zero build tools or server dependencies.

### Future Full-Stack Roadmap (Final Phase)
To transition this front-end prototype into a complete production multi-tier web application, the next phase will integrate:
- **Server-Side Backend:** **Core PHP 8.2+ (PDO)** with prepared statements (`EMULATE_PREPARES = false`) for SQL injection defense and role-based session access control (`Employer`, `Recruiter`, `Job Seeker`, `Administrator`).
- **Relational Database:** **MySQL 8.0 (InnoDB)** with normalized tables:
  - `users` (role, credentials, account status)
  - `job_seeker_profiles` (education, CGPA, skills, CV path)
  - `employer_profiles` (company details, trade license, verification status)
  - `jobs` (title, category, salary, deadline, `employer_id`, `recruiter_id`)
  - `applications` (candidate-job mapping, cover note, status, offer decision)
  - `saved_jobs` (bookmarked listings)
  - `audit_logs` (immutable admin & recruiter activity history)
- **Security & File Handling:** `password_hash()` / `password_verify()` (Bcrypt), CSRF token validation on every `POST` request, `htmlspecialchars()` output escaping against XSS, and server-side MIME/size verification for **PDF CV uploads (max 5 MB)**.

---

## 5. Web Technologies & DOM Manipulation Concepts Used

Every module demonstrates the core client-side concepts taught in **CSC 3215 Web Technologies**:

1. **Preventing Default Form Submission (`event.preventDefault()`)**
   - Every form attaches a `submit` event listener via `addEventListener("submit", handler)` and calls `event.preventDefault()` so the browser does not reload the page, keeping all DOM updates visible immediately.
2. **Reading User Input (`document.getElementById()`)**
   - Input values, selections, checkbox states, and file metadata are read directly by ID (e.g., `document.getElementById("job-title").value.trim()`).
3. **Inline Client-Side Form Validation (No `alert()`)**
   - `clearErrors(form)` removes previous `.error-msg` elements and `.input-error` classes.
   - `showError(inputEl, message)` dynamically creates a `<p class="error-msg">` element, sets its `textContent`, adds `.input-error` to the invalid field via `classList.add()`, and appends the error directly inside the `.form-group` container via `appendChild()`.
   - Validates required text lengths, email format (`isValidEmail`), 10–15 digit phone numbers (`isValidPhone`), numeric ranges (CGPA `0.00–4.00`, score `1–10`), `.pdf` file extension & `5 MB` limit, password strength (`isStrongPassword` — 8+ chars with uppercase, lowercase, digit, symbol), password confirmation match, and required checkboxes.
4. **Dynamic Same-Page DOM Creation & Insertion**
   - `document.createElement("div")` / `document.createElement("tr")` / `document.createElement("td")` / `document.createElement("button")` builds new result cards or table rows in memory.
   - `textContent` safely writes user-entered strings into elements (preventing accidental HTML injection).
   - `appendChild()` and `insertBefore()` insert the newly created nodes into live output containers or table bodies on the same page.
   - `form.reset()` clears form fields after a successful submission.
5. **Interactive DOM Actions on Rendered Items**
   - Every newly rendered item includes interactive buttons that manipulate the DOM on click:
     - **Toggle / State Buttons** (**Mark Reviewed**, **Mark Done**, **Mark Confirmed**, **Mark Completed**, **Mark Verified**, **Toggle Active/Closed**) use `classList.add("item-reviewed")` / `classList.remove("item-reviewed")` and update button/badge `textContent`.
     - **Remove / Delete / Withdraw Buttons** call `card.remove()` or `tr.remove()` to remove the element directly from the DOM.
6. **Live Table & Card Filtering**
   - Filter forms iterate through table `<tr>` rows or `.job-card` elements using `querySelectorAll()` and toggle `.hidden-row` with `classList.add("hidden-row")` / `classList.remove("hidden-row")` while updating a live count message (`textContent`).

---

## 6. Complete Module, Page & Function Reference

### A. Employer Module — **Hasibul Hasan Md. Mahin** (`Employer/validation.js`)

| Page | Form / Feature | Handler Function | Live DOM Behaviour |
| :--- | :--- | :--- | :--- |
| `dashboard.html` | Filter Job Postings | `handleFilterJobs(event)` | Filters `#employer-jobs-tbody` rows by keyword and updates `#job-filter-msg`. |
| `dashboard.html` | Update / Close Job Post | `handleJobStatusUpdate(event)` | Updates or removes the matching row in `#employer-jobs-tbody` and appends a log card to `#job-status-log` (**Mark Done** / **Delete**). |
| `post_job.html` | Post a New Job | `handlePostJob(event)` | Validates all job fields and appends a live job preview card to `#posted-jobs-list` (**Toggle Active/Closed** / **Delete**). |
| `manage_applicants.html` | Filter Applicants | `handleFilterApplicants(event)` | Filters `#employer-applicants-tbody` rows and updates `#applicant-filter-msg`. |
| `manage_applicants.html` | Bulk Status Update | `handleBulkStatusUpdate(event)` | Validates at least one checked row, updates table status tags, and appends a summary card to `#bulk-update-log` (**Delete**). |
| `manage_applicants.html` | Candidate Evaluation | `handleEmployerEvaluation(event)` | Updates the applicant's status badge in the table and appends an evaluation card to `#employer-eval-list` (**Mark Reviewed** / **Delete**). |
| `company_account.html` | Save Company Info | `handleCompanyProfile(event)` | Updates `#header-user-name` in the top navigation bar and displays the updated profile card in `#company-summary-output` (**Delete**). |
| `company_account.html` | Update Password | `handleEmployerPassword(event)` | Validates current/new/confirm passwords and appends confirmation to `#emp-password-log` (**Delete**). |

---

### B. Recruiter Module — **Iftekhar Ahmed** (`Recruiter/validation.js`)

| Page | Form / Feature | Handler Function | Live DOM Behaviour |
| :--- | :--- | :--- | :--- |
| `dashboard.html` | Filter Screening Queue | `handleFilterQueue(event)` | Filters `#screening-queue-tbody` rows by status and search text, updating `#queue-filter-msg`. |
| `review_applicants.html` | Filter Assigned Applicants | `handleFilterRecruiterList(event)` | Filters `#recruiter-applicants-tbody` by assigned job ID and search keyword, updating `#recruiter-filter-msg`. |
| `review_applicants.html` | Bulk Update Applicants | `handleRecruiterBulkUpdate(event)` | Updates status tags on checked rows and appends an action card to `#recruiter-bulk-log` (**Delete**). |
| `candidate_evaluation.html` | Save Screening Decision | `handleCandidateEvaluation(event)` | Validates score (`1–10`), date, verification checkbox, and notes; appends card to `#evaluation-results-list` (**Mark Reviewed** / **Delete**). |
| `account.html` | Schedule Interview | `handleScheduleInterview(event)` | Validates date, time, mode, location, and instructions; appends interview card to `#scheduled-interviews-list` (**Mark Completed** / **Delete**). |
| `account.html` | Send Message to Candidate | `handleSendMessage(event)` | Validates recipient email, subject, and message; appends sent card to `#sent-messages-list` (**Delete**). |
| `account.html` | Update Recruiter Password | `handleRecruiterPassword(event)` | Validates password rules and appends confirmation card to `#rec-password-log` (**Delete**). |

---

### C. Job Seeker Module — **Md Shah Wazi Ullah** (`Job_Seeker/validation.js`)

| Page | Form / Feature | Handler Function | Live DOM Behaviour |
| :--- | :--- | :--- | :--- |
| `find_jobs.html` | Search & Filter Jobs | `handleSearchJobs(event)` | Filters `.job-card` elements in `#job-listings` by keyword, location, category, and type; updates `#jobs-count-heading`. |
| `job_details.html` | Submit Job Application | `handleJobApplication(event)` | Validates contact info, optional `.pdf` CV (`<= 5 MB`), cover note, and confirmation; appends card to `#submitted-applications-list` (**Mark Confirmed** / **Withdraw**). |
| `job_details.html` | Save / Bookmark Job | `handleSaveJob(event)` | Updates `#save-job-btn` text to `Job Saved` and renders a bookmark card in `#saved-job-output` (**Remove Bookmark**). |
| `dashboard.html` | Filter Applications | `handleFilterApplications(event)` | Filters `#seeker-apps-tbody` rows by status and updates `#seeker-filter-msg`. |
| `dashboard.html` | Accept Offer / Withdraw | `handleApplicationDecision(event)` | Updates row status to `Offer Accepted` or removes withdrawn row from `#seeker-apps-tbody`, then logs to `#decision-history-list` (**Delete**). |
| `profile.html` | Save Profile & Education | `handleUpdateProfile(event)` | Validates CGPA (`0.00–4.00`) and contact details; updates `#header-user-name` and displays profile card in `#profile-summary-output` (**Dismiss**). |
| `profile.html` | Register New Account | `handleRegisterSeeker(event)` | Validates registration fields, strong password, and terms; appends new account card to `#registered-seekers-list` (**Delete**). |
| `profile.html` | Change Password | `handleSeekerPassword(event)` | Validates password rules and appends confirmation card to `#seeker-password-log` (**Remove**). |

---

### D. Administrator Module — **Sk. Mahin Rahman** (`Administrator/validation.js`)

| Page | Form / Feature | Handler Function | Live DOM Behaviour |
| :--- | :--- | :--- | :--- |
| `manage_users.html` | Filter User Directory | `handleFilterUsers(event)` | Filters `#users-tbody` by search, role, and status; updates `#user-filter-msg`. |
| `manage_users.html` | Update User Status | `handleUpdateUserStatus(event)` | Approves, activates, blocks, or deletes the matching row in `#users-tbody` and appends a log card to `#user-status-log` (**Mark Reviewed** / **Delete**). |
| `manage_jobs.html` | Filter Job Listings | `handleFilterAdminJobs(event)` | Filters `#admin-jobs-tbody` by search, category, and status; updates `#admin-job-filter-msg`. |
| `manage_jobs.html` | Review Job Post | `handleReviewJob(event)` | Publishes, archives, or deletes the matching row in `#admin-jobs-tbody` and appends a card to `#job-review-log` (**Mark Reviewed** / **Delete**). |
| `manage_applications.html` | Filter Applications | `handleFilterAdminApps(event)` | Filters `#admin-apps-tbody` by search and status; updates `#admin-app-filter-msg`. |
| `manage_applications.html` | Update App & Activity Log | `handleUpdateAdminApp(event)` | Updates/removes the application row in `#admin-apps-tbody` and inserts a new `<tr>` at the top of `#activity-log-tbody` with a **Delete** button. |
| `account_settings.html` | Create New User Account | `handleCreateUser(event)` | Validates all fields and strong password; appends new user card to `#created-users-list` (**Mark Verified** / **Delete**). |
| `account_settings.html` | Change Admin Password | `handleAdminPassword(event)` | Validates current/new/confirm passwords and appends confirmation card to `#admin-password-log` (**Delete**). |

---

## 7. How to Run Locally

1. Clone or download this repository.
2. Open [`index.html`](./index.html) directly in any modern browser (Chrome, Edge, Firefox), or launch with the **VS Code Live Server** extension.
3. Click any role panel (**Employer**, **Recruiter**, **Job Seeker**, or **Administrator**) to test form validation and live DOM manipulation on the same page.

---

## 8. Git Workflow for Team Members

To keep everyone's work isolated and prevent merge conflicts, **do not commit directly to `main`**. Each teammate must work on their assigned branch and modify only their own role directory.

### Step 1 — Clone and Switch to Your Role Branch

```bash
git clone https://github.com/SheikhMahin/Job-Portal.git
cd Job-Portal
git checkout <your-branch-name>
```

Use your assigned branch:
- **Hasibul Hasan Md. Mahin:** `git checkout employer`
- **Iftekhar Ahmed:** `git checkout recruiter`
- **Md Shah Wazi Ullah:** `git checkout job-seeker`
- **Sk. Mahin Rahman:** `git checkout administrator`

### Step 2 — Make Changes & Test Locally
Edit files only inside your assigned directory (`Employer/`, `Recruiter/`, `Job_Seeker/`, or `Administrator/`), then test all forms and DOM actions in the browser.

### Step 3 — Commit and Push Your Branch

```bash
git add <Your_Role_Directory>/
git commit -m "Update <Role> module: <short description>"
git push origin <your-branch-name>
```

### Step 4 — Open a Pull Request into `main`
1. Go to https://github.com/SheikhMahin/Job-Portal on GitHub.
2. Click **Compare & pull request** from your branch into `main`.
3. Once tested and approved, merge into `main`.

---

&copy; 2026 JobPortal. All rights reserved.
