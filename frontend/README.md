# CampusWell — Student Counselling & Guidance Portal (Frontend)

An Amaha-inspired, calming, privacy-first **Student Counselling & Guidance Portal** built with **React 18**, **Vite**, **Tailwind CSS**, **React Router**, and **Lucide Icons**.

---

## Key Features & Modules

1. **Amaha-Inspired Public Experience (`/`, `/counsellors`)**
   - Calming warm-cream (`#f4e6dd`) & sage-teal (`#1f6e58`) palette with warm terracotta (`#eb6c44`) CTAs.
   - Interactive concern triage (*Academic Stress*, *Career & Placement*, *Personal Development*, *Stress & Anxiety*).
   - Filterable Counsellor Discovery Directory (by specialization, language, and session format) with detailed profile & review modals.
2. **Role-Based Registration & Login (`/login`, `/register`)**
   - Full-viewport (`100vh`) split authentication UI.
   - Public registration restricted strictly to **Student** and **Counsellor** roles.
   - Quick demo access buttons on Login for **Student**, **Counsellor**, and **Admin**.
3. **Student Dashboard (`/student`)**
   - View & filter appointments by status (`Pending`, `Approved`, `Completed`, `Cancelled`).
   - Book new counselling sessions directly with date, time slot, session mode, and confidential context notes.
   - Cancel upcoming requests and submit **5-star ratings & feedback** for completed sessions.
   - Edit & save **Student Profile & Academic Information** (Student ID, Department, Academic Year, GPA, Academic Goals).
4. **Counsellor Dashboard (`/counsellor`)**
   - Manage incoming session requests (`Approve`, `Decline/Cancel`, `Mark Completed`).
   - View student ratings and session feedback.
   - Update **Counsellor Profile & Specializations**, languages, bio, and available time slots.
5. **Admin Dashboard (`/admin`)**
   - Manage **Students** (search, suspend/activate, remove).
   - Manage **Counsellors** (verify/approve new counsellors, enable/disable, remove).
   - Monitor portal-wide **Appointments** across all statuses.

---

## Running Locally

```bash
cd student-counselling-portal/frontend
npm install
npm run dev
```

Open **`http://127.0.0.1:5173/`** in your browser.
