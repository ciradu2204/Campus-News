/* =============================================================================
   Campus News — SESSIONS (fill-in-the-blanks)
   -----------------------------------------------------------------------------
   The whole app is just three moves:
     1. LOGIN   — a request arrives WITH credentials; the reply sets a cookie.
     2. ME      — the NEXT request arrives WITH that cookie; the server looks
                  you up in its session and returns your data.
     3. LOGOUT  — the server forgets you.

   Three lines are missing, marked  // TODO. Fill them in until you can log in,
   see your feed, and log out.

   RUN:  npm install  &&  node server.js
         → http://localhost:3000/campusnews.html
   ============================================================================= */

const express = require("express");
const session = require("express-session");

const app = express();
app.use(express.json());

const SESSION_SECRET = "campus-session-secret-CHANGE-ME";

/* Any name logs in. "staff" is just shown as a label — this app has no admin. */
function buildUser(username) {
  const u = (username || "ada").toString().trim() || "ada";
  const role = ["staff", "admin", "frontdesk"].includes(u.toLowerCase()) ? "staff" : "student";
  return { username: u, name: u.charAt(0).toUpperCase() + u.slice(1), role };
}

/* The data a logged-in user gets to see. */
const news = [
  { author: "ALU Careers", text: "Career Fair next Friday — 20+ companies hiring interns." },
  { author: "Campus Desk", text: "Campus wifi upgrade rolls out this weekend 🎉" },
  { author: "Hack Club",    text: "Hackathon this weekend — $2,000 prize pool, teams of 4." }
];

/* The session middleware keeps a server-side "logbook" and hands the browser a
   cookie (connect.sid) that points back at the right entry. */
app.use(session({
  name: "connect.sid",
  secret: SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: false, sameSite: "lax", maxAge: 60 * 60 * 1000 } // httpOnly:false so you can SEE it in DevTools
}));

/* 1) LOGIN — request WITH credentials. Write the user into the session so the
      cookie we send back can find them again next time. */
app.post("/api/login", (req, res) => {
  const user = buildUser(req.body.username);
  // ---- TODO 1 (store) -------------------------------------------------------
  // Save `user` onto the session so later requests remember them.
  //   req.session.user = user;
  // ---------------------------------------------------------------------------
  res.json({ ok: true, user: req.session.user });
});

/* 2) ME — the next request arrives WITH the cookie. Look the user up and return
      them plus their data. If nobody is logged in, say so. */
app.get("/api/me", (req, res) => {
  // ---- TODO 2 (look up) -----------------------------------------------------
  // If there is no user on the session, reply:
  //   return res.status(401).json({ error: "not logged in" });
  // ---------------------------------------------------------------------------
  res.json({ user: req.session.user, items: news });
});

/* 3) LOGOUT — forget the user. */
app.post("/api/logout", (req, res) => {
  // ---- TODO 3 (destroy) -----------------------------------------------------
  // End the session, THEN reply. Because the cookie was only a pointer into the
  // server's logbook, deleting the entry logs the user out instantly.
  //   return req.session.destroy(() => res.json({ ok: true }));
  // ---------------------------------------------------------------------------
  res.json({ ok: true });
});

app.use(express.static(__dirname));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`\n  Campus News → http://localhost:${PORT}/campusnews.html\n`));
