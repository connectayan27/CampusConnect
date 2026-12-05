# CampusConnect – Smart Student & Teacher Doubt Management System

## Run in VS Code
1. Extract `CampusConnect.zip`.
2. Open the `CampusConnect` folder in VS Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html` → **Open with Live Server**.
5. Sign in with one of the demo accounts below.

## Demo credentials
- Student: `STU001` / `student123`
- Second student: `STU002` / `student123`
- Teacher: `TEA001` / `teacher123`
- Teacher: `TEA002` / `teacher123`
- Teacher: `TEA003` / `teacher123`
- Teacher: `TEA004` / `teacher123`

Teachers can also create an account from the login page. During registration they select multiple subjects.

## Main features
- Separate student and teacher portals.
- Student dashboard with submitted, solved and pending doubt counts.
- Subject-based teacher directory with search and availability filter.
- Doubt submission with eligible teacher selection. The app checks that the selected teacher offers the selected subject and is marked available.
- Teacher inbox with search/filter, replies, pending/resolved status and conversation history.
- Notifications for new doubts, teacher replies, ratings and announcements.
- Teacher subject management: add, remove, edit academic level and toggle availability.
- Student feedback and teacher rating statistics.
- Simulated AI study assistant with subject-specific demo guidance.
- Announcements, study-resource links, performance analytics and profile editing.
- Light/dark mode and reset-demo-data controls.
- Responsive layout for desktop, tablet and mobile.

## Project structure
- `index.html` – login and teacher registration
- `student-dashboard.html` – student portal
- `teacher-dashboard.html` – teacher portal
- `css/style.css` – styling and responsive layout
- `js/data.js` – sample data and LocalStorage helpers
- `js/auth.js` – login, registration and session handling
- `js/student.js` – student features
- `js/teacher.js` – teacher features
- `js/ai-assistant.js` – simulated AI responses

## Important limitations
This is a frontend demonstration. Login credentials and all application records are stored in browser LocalStorage, which is editable by the user and is **not secure authentication**. It is not suitable for real student records or institutional deployment.

For production, add:
- A backend API (for example Node.js/Express, Django or Laravel).
- A database (PostgreSQL or MySQL) with role-based access control.
- Secure password hashing, server-side sessions or token-based authentication, input validation and authorization checks.
- Server-side notification delivery (WebSockets or a notification service).
- Secure file storage and upload scanning for study resources.
- An AI API called through your backend. Never put a private AI API key in frontend JavaScript.
- Audit logs, backups, privacy controls and institutional consent/retention policies.

## Reset
Use **Reset demo data** in either dashboard. This restores the original sample users, doubts, notifications and announcements in the current browser.
