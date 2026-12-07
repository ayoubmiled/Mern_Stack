# MERN Full-Stack Project (Sessions 1-8)

Integrated MERN application built from the course of Dr. Abdelweheb GUEDDES
(Ecole Polytechnique de Sousse): a secured Express + MongoDB Atlas + JWT API
(Sessions 1-4) linked to a React 18 + Vite + Redux Toolkit + React Router SPA
(Sessions 5-8). All graded exercises and challenges are implemented.

## Structure

```
mern-project/
├── backend/    Express REST API (port 5000) - Sessions 1-4
│   └── src/    server.js, config/, models/, middlewares/, controllers/, routes/
└── frontend/   React SPA (port 5173) - Sessions 5-8
    └── src/    redux/, services/, context/, layouts/, components/, pages/
```

## Prerequisites

- Node.js 18+ (LTS recommended)
- A free MongoDB Atlas cluster (https://cloud.mongodb.com) with a database user
  and network access 0.0.0.0/0 (Session 3 setup)

## 1. Backend setup

```bash
cd backend
npm install
# Edit .env and paste YOUR Atlas URI (replace <YOUR_PASSWORD> and cluster0.xxxxx)
npm run dev
```

Expected log:

```
MongoDB Atlas connection established successfully!
MERN server running on http://localhost:5000
```

## 2. Frontend setup (second terminal)

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173

## 3. First login flow

1. Open the app -> Register (creates a user with role "user", JWT auto-login)
2. To get an admin: in MongoDB Atlas -> Browse Collections -> `users` ->
   edit your document -> set `role: "admin"` -> log in again.
   (Existing admins can also promote users via `PUT /api/users/:id/role`.)

## 4. Postman verification (Session 4 checklist)

| Method | Endpoint | Headers / Body | Expected |
| --- | --- | --- | --- |
| POST | /api/users/register | name, email, password | 201 Created |
| POST | /api/users/login | same credentials | 200 OK (token) |
| GET | /api/users/profile | no Authorization header | 401 Unauthorized |
| GET | /api/users/profile | Authorization: Bearer \<token\> | 200 OK |
| POST | /api/articles | Bearer token + title, content | 201 Created |
| GET | /api/articles/my-articles | Bearer token | 200 OK (own articles) |
| PUT | /api/users/update-password | Bearer token + oldPassword, newPassword | 200 OK |
| GET | /api/users | token with role "user" | 403 Forbidden |
| GET | /api/users | token with role "admin" | 200 OK |
| PUT | /api/users/:id/role | admin token + role | 200 OK |
| GET | /api/articles/abc | malformed id | 400 Bad Request |

Token expiry test (Exercise 3): temporarily set `expiresIn: '10s'` in
`userController.js` -> login -> wait 15s -> GET /profile -> 401
"Votre session a expire..." -> restore `'1d'`.

## 5. Where each graded item lives

| Item | File(s) |
| --- | --- |
| S4 Ex1 update-password | backend `userController.js` + `userRoutes.js` |
| S4 Ex2 my-articles + role route + escalation guard | backend `articleController.js`, `userController.js`, both route files |
| S4 Ex3 TokenExpiredError | backend `authMiddleware.js` |
| S3 Ex1 bio/phone + guarded delete | backend `userModel.js`, `userController.js` |
| S3 Ex2 CastError -> 400 | backend controllers |
| S5 Ch1 bounds / Ch2 history / Ch3 keyboard | frontend `components/Counter.jsx` |
| S6 Ch1 cart persistence / Ch2 POLY2027 / Ch3 toasts | frontend `redux/cartSlice.js`, `redux/uiSlice.js`, `components/` |
| S7 Ch1 delete / Ch2 filter / Ch3 back button | frontend `pages/ArticleDetail.jsx`, `ArticleList.jsx`, `NotFound.jsx` |
| S8 Ch1 conditional delete / Ch2 401 logout / Ch3 register | frontend `ArticleDetail.jsx`, `services/api.js`, `pages/Register.jsx` |
