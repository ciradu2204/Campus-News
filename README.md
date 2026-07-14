# Campus News — sessions (Group A)

A tiny app with exactly three moves: **log in**, **see your data**, **log out**.
It remembers you with a **session**: the server keeps a logbook and hands your
browser a cookie (`connect.sid`) that points back at your entry.

Three lines are missing in `server.js`, marked `// TODO`. Fill them in.

## Run

```bash
npm install
node server.js
# → http://localhost:3000/campusnews.html
```

Type any name and log in. Until the TODOs are filled, login just bounces you
back to the login screen — that's your signal.

## Your three TODOs (all in `server.js`)

| # | Move | What to write |
|---|---|---|
| 1 | **store**   | On `POST /api/login`, put the user on `req.session.user`. |
| 2 | **look up** | On `GET /api/me`, if there's no session user → `401 { error: "not logged in" }`. |
| 3 | **destroy** | On `POST /api/logout`, `req.session.destroy(() => res.json({ ok: true }))`. |

## Done when

Log in → your name and the news feed appear → log out returns you to the login
screen and does **not** let you back in on reload.

## Look inside

Open DevTools → Application → Cookies. You'll see `connect.sid` — a short,
meaningless string. That's the whole point of sessions: **the cookie reveals
nothing**; it's just a pointer into the server's logbook. Compare that with the
Lost & Found (JWT) app, where your identity travels inside the token itself.
