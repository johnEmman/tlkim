# 🗺️ Team Leader Management System — Project Roadmap

---

## 🔐 PHASE 1 — Authentication & Roles (Day 1–2)

**Backend**

- [ ] Create User model (`admin`, `promotor`)
- [ ] Build login endpoint (`POST /auth/login`)
- [ ] Implement password handling (plain text for MVP, hash later)
- [ ] Create auth middleware (verify login/session)
- [ ] Create role middleware (admin vs promotor)

**Frontend**

- [x] Create `/login` page
- [x] Build login form (username + password)
- [ ] Call login API and store auth token/session
- [ ] Implement role-based redirect (admin → `/admin/dashboard`, promotor → `/promotor/dashboard`)
- [ ] Protect routes for admin and promotor (middleware or route guards)

**Output**

- [ ] Login works
- [ ] Unauthorized access blocked

---

## 🧱 PHASE 2 — Layout & Navigation (Day 2)

**Promotor Layout**

- [ ] Build layout with navbar/sidebar
- [ ] Add links to: Daily Task, Weekly Task, 15 Days Sell Out, Inventory, Sold, Announcements
- [ ] Persistent layout across pages

**Admin Layout**

- [ ] Build admin dashboard layout (tabs/sections)
- [ ] Data pipeline style (tables, summary cards)

**Output**

- [ ] Clean UI structure
- [ ] Navigation works
- [ ] Empty pages exist

---

## 📋 PHASE 3 — Promotor Task Management (Day 3–4)

**Backend**

- [ ] Create daily task model
- [ ] Create weekly task model
- [ ] Build CRUD APIs for tasks
- [ ] Add ownership checks (only the promotor can modify own tasks)

**Frontend**

- [ ] Build DailyTaskForm
- [ ] Build WeeklyTaskForm
- [ ] Display lists of tasks
- [ ] Add status indicators (completed, pending)
- [ ] Filter tasks by date

**Output**

- [ ] Promotors can submit/view tasks
- [ ] Data saved correctly

---

## 💰 PHASE 4 — Sales, Sell-Out & Inventory (Day 4–5)

**Backend**

- [ ] Create Sold items model
- [ ] Create Inventory model
- [ ] Create 15-day sell-out model
- [ ] Build CRUD + aggregation endpoints

**Frontend**

- [ ] Build SoldForm
- [ ] Build InventoryForm
- [ ] Build SellOutForm
- [ ] Show tables and summaries
- [ ] Validate inputs

**Output**

- [ ] Promotors submit sales data
- [ ] Inventory updates correctly

---

## 📢 PHASE 5 — Announcements (Day 5)

**Backend**

- [ ] Announcement model
- [ ] Create CRUD endpoints (admin only)
- [ ] Fetch announcements endpoint (promotor view only)

**Frontend**

- [ ] Build AnnouncementManager (admin)
- [ ] Build AnnouncementList (promotor)
- [ ] Display announcements in chronological order

**Output**

- [ ] Admin can publish
- [ ] Promotors can view

---

## 📊 PHASE 6 — Admin Data Pipeline (Day 6–7)

**Backend**

- [ ] Aggregation endpoints for: Daily tasks, Weekly tasks, 15-day sell-out, Total sales, Inventory, Promotor performance
- [ ] Filters (by date, by promotor)

**Frontend**

- [ ] Build tables/cards for admin dashboard
- [ ] Display summaries, charts optional
- [ ] Test data correctness

**Output**

- [ ] Admin sees all promotors’ data
- [ ] Reports are meaningful

---

## 🔒 PHASE 7 — Security & Validation (Day 7)

- [ ] Validate inputs (forms + API)
- [ ] Enforce role-based permissions everywhere
- [ ] Add error handling (frontend + backend)
- [ ] Ensure API responses are consistent
- [ ] Test unauthorized access

**Output**

- [ ] Stable system
- [ ] No cross-user data leaks

---

## 🧪 PHASE 8 — Testing & Polish (Day 8)

- [ ] Manual test all flows (login, tasks, sales, inventory)
- [ ] Test edge cases (empty data, wrong input)
- [ ] Add UI polish (buttons, tables, spacing)
- [ ] Add loading states and empty states
- [ ] Check mobile responsiveness (optional)

**Output**

- [ ] Smooth user experience

---

## 🚀 PHASE 9 — Deployment Ready (Optional)

- [ ] Set environment separation (`.env.local`, `.env.production`)
- [ ] Build scripts (Next.js + Express)
- [ ] Deployment configuration (Vercel/Render/Heroku)
- [ ] Database migration plan (if moving from JSON to SQL)

**Output**

- [ ] Deployable system

---

## 🧠 Optional Enhancements (After MVP)

- [ ] Charts & graphs
- [ ] Export reports (CSV)
- [ ] Promotor ranking
- [ ] Notifications
- [ ] Audit logs

---

### 🔥 Recommended MVP Build Order (if short on time)

1. Auth + roles
2. Promotor tasks
3. Admin dashboard

Even this MVP alone is impressive and interview-ready.

---
