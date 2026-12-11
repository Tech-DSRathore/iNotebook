<div align="center">

# 📒 iNotebook

### Your notebook on the cloud: secure, private and available anywhere

A full-stack **MERN** notes app with JWT authentication, important-note pinning, search, tag filters and dark mode.



</div>

---

> ⏳ **Note:** The backend runs on Render's free plan, which sleeps after 15 minutes of inactivity.
> The **first request can take 30–50 seconds** to wake it up. After that, the app is fast.

---

## 📸 Screenshots

| Light mode | Dark mode |
|---|---|
| ![Home - light mode](screenshots/home-light.png) | ![Home - dark mode](screenshots/home-dark.png) |

| Important notes + search | Edit note |
|---|---|
| ![Important notes and search](screenshots/important-search.png) | ![Edit note modal](screenshots/edit-modal.png) |

| Login | Sign up |
|---|---|
| ![Login page](screenshots/login.png) | ![Signup page](screenshots/signup.png) |

---

## ✨ Features

### 🔐 Authentication & security
- Sign up and log in with **JWT (JSON Web Token)** authentication
- Passwords **hashed with bcrypt** (salted), never stored as plain text
- Every notes route is protected by custom **`fetchuser` middleware**
- **Ownership checks**: users can only read, edit or delete their **own** notes
- Server-side input validation with **express-validator**
- Secrets kept in environment variables, never committed to Git

### 📝 Notes
- **Create, read, update and delete** notes (full CRUD)
- Edit notes in a Bootstrap **modal**
- Tag notes (e.g. *Work*, *College*, *Personal*)

### ⭐ Important notes
- Mark a note as **important** when creating or editing it, or with one click (⭐ / ☆)
- Important notes are **pinned to the top** with a red **IMPORTANT** tag and border
- Sorted on the **backend** (MongoDB query) and on the **frontend** for instant UI updates

### 🔍 Search & filter
- **Live search** across note titles and descriptions (case-insensitive)
- **Filter by tag** with an auto-generated dropdown of your tags
- Search and filter work together

### 🎨 UI / UX
- **Dark mode** using Bootstrap 5.3's built-in theming, **remembered** after refresh
- **Sticky navbar** that stays at the top while scrolling
- Confirmation before deleting a note
- Responsive layout for mobile, tablet and desktop
- Clear error messages on login and signup

---

## 🛠️ Tech stack

| Layer | Technology |
|---|---|
| **Frontend** | React, React Router, Context API, Bootstrap 5.3 |
| **Backend** | Node.js, Express |
| **Database** | MongoDB Atlas (cloud), Mongoose |
| **Auth** | JSON Web Token, bcryptjs |
| **Validation** | express-validator |
| **Deployment** | Vercel (frontend), Render (backend), MongoDB Atlas (database) |

---

## 🏗️ Architecture

```
┌──────────────────────┐      HTTPS + auth-token      ┌──────────────────────┐      Mongoose      ┌──────────────────┐
│   React frontend     │  ─────────────────────────►  │   Express REST API   │  ───────────────►  │  MongoDB Atlas   │
│   (Vercel)           │  ◄─────────────────────────  │   (Render)           │  ◄───────────────  │  (cloud database)│
│                      │            JSON              │                      │                    │                  │
│ • Context API state  │                              │ • JWT middleware     │                    │ • users          │
│ • React Router       │                              │ • Validation         │                    │ • notes          │
│ • localStorage token │                              │ • Ownership checks   │                    │                  │
└──────────────────────┘                              └──────────────────────┘                    └──────────────────┘
```

**How a request works:**
1. The user logs in → the backend checks the password with bcrypt and returns a **JWT**
2. The frontend stores the token in `localStorage`
3. Every notes request sends the token in the **`auth-token`** header
4. `fetchuser` middleware verifies the token and attaches the user's id to the request
5. The route only reads or changes notes that belong to that user

---

## 📡 API reference

Base URL: `https://inotebook-lgok.onrender.com`

### Auth: `/api/auth`
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/createuser` | ❌ | Register a new user → returns `authtoken` |
| `POST` | `/login` | ❌ | Log in → returns `authtoken` |
| `POST` | `/getuser` | ✅ | Get the logged-in user's details (without password) |

### Notes: `/api/notes`
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/fetchallnotes` | ✅ | Get all of the user's notes (important first, newest first) |
| `POST` | `/addnote` | ✅ | Add a note (`title`, `description`, `tag`, `important`) |
| `PUT` | `/updatenote/:id` | ✅ | Update a note (only the owner) |
| `DELETE` | `/deletenote/:id` | ✅ | Delete a note (only the owner) |

✅ = requires the `auth-token` header

**Example: add a note**
```http
POST /api/notes/addnote
Content-Type: application/json
auth-token: <your JWT>

{
  "title": "Internship prep",
  "description": "Revise React hooks and Express middleware",
  "tag": "College",
  "important": true
}
```

---

## 🚀 Run locally

### Prerequisites
- Node.js 18+
- A MongoDB Atlas cluster (free M0 tier works) or local MongoDB

### 1. Clone the repo
```bash
git clone https://github.com/Tech-DSRathore/iNotebook.git
cd iNotebook
```

### 2. Set up the backend
```bash
cd backend
npm install
```

Create a `.env` file inside `backend/` (see `backend/.env.example`):
```env
JWT_SECRET=your_long_random_secret
MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/inotebook
```

Start the backend:
```bash
npm start          # or: nodemon index.js
```
The API runs on `http://localhost:5000`.

### 3. Set up the frontend
Open a **second terminal** in the project root:
```bash
npm install
npm start
```
The app opens at `http://localhost:3000`.

> Optional: create a `.env` file in the root with `REACT_APP_API_URL=http://localhost:5000`.
> If it isn't set, the app uses `http://localhost:5000` by default.

---

## 📁 Project structure

```
iNotebook/
├── backend/                     # Express REST API
│   ├── middleware/
│   │   └── fetchuser.js         # Verifies JWT, attaches user to request
│   ├── models/
│   │   ├── User.js              # User schema
│   │   └── Notes.js             # Note schema (title, description, tag, important)
│   ├── routes/
│   │   ├── auth.js              # Sign up, login, get user
│   │   └── notes.js             # Notes CRUD
│   ├── db.js                    # MongoDB Atlas connection
│   ├── index.js                 # Server entry point
│   └── .env.example
├── public/
├── src/                         # React frontend
│   ├── components/
│   │   ├── Navbar.js            # Sticky navbar + dark mode switch
│   │   ├── Home.js              # Protected route
│   │   ├── AddNote.js
│   │   ├── Notes.js             # List, search, filter, edit modal
│   │   ├── NoteItem.js          # Note card, important toggle
│   │   ├── Login.js
│   │   ├── Signup.js
│   │   └── About.js
│   ├── context/notes/
│   │   ├── noteContext.js
│   │   └── NoteState.js         # Global notes state + API calls
│   └── App.js                   # Routes + theme state
└── vercel.json                  # SPA routing on Vercel
```

---

## 🌱 What I built beyond the tutorial

The base of this project follows the **CodeWithHarry React course**. On top of it, I designed and added:

- ⭐ **Important notes**: a full-stack feature (schema field → sorted API query → UI toggle with a red corner tag)
- 🔍 **Search and tag filtering** with an auto-generated tag list
- 🌙 **Dark mode** with Bootstrap 5.3 theming, saved in `localStorage`
- 📌 **Sticky navbar** and UI polish (delete confirmation, clearer error messages)
- ☁️ **Moved from local MongoDB to MongoDB Atlas**
- 🚀 **Deployed** the full stack: Vercel (frontend), Render (backend), Atlas (database)
- 🔧 **Environment-based configuration** (`REACT_APP_API_URL`, `process.env.PORT`) so the same code runs locally and in production
- 🔄 Upgraded to the **latest React Router** (`Routes`, `useNavigate`, `Navigate`) and modern Mongoose (async/await)

---

## 🔮 Future improvements

- [ ] Toast notifications ("Note added", "Note deleted")
- [ ] Token expiry and automatic logout
- [ ] Rate limiting on login (`express-rate-limit`) and secure headers (`helmet`)
- [ ] Markdown support in notes
- [ ] Share a note via a public link
- [ ] Automated tests (Jest + Supertest)

---

## 👤 Author

**Dhruvrajsingh Rathore**
TE Computer Engineering student

[![GitHub](https://img.shields.io/badge/GitHub-Tech--DSRathore-181717?style=flat&logo=github)](https://github.com/Tech-DSRathore)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=flat&logo=linkedin)](YOUR_LINKEDIN_LINK_HERE)

---

<div align="center">

⭐ If you found this project useful, consider giving it a star!

</div>
