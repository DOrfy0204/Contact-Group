# Contact Group · Client & Pipeline Platform

A real, multi-user, full-stack web application built from the BRD, the User Guide,
and the approved HTML wireframe. The rich wireframe UI is preserved exactly and
wired to a real backend with authentication and shared, persisted data.

## Live test URL

> **https://shakira-slides-encouraging-omaha.trycloudflare.com**

This is a Cloudflare quick tunnel pointing at the local server. It stays live while
the server + tunnel processes run on this machine. If the machine reboots or the
processes stop, run `start.bat` (a **new** URL will be printed — quick tunnels get a
random address each time).

## Test credentials

All pre-seeded demo accounts use the password **`Contact@123`**.

| Username     | Name            | Role             | Company |
|--------------|-----------------|------------------|---------|
| `h.mansour`  | Hala Mansour    | CEO              | Group   |
| `k.hatem`    | Karim Hatem     | MD               | Group   |
| `d.elsayed`  | Dina El Sayed   | Head of Products | Group   |
| `y.fahmy`    | Youssef Fahmy   | RM               | FACT    |
| `n.aziz`     | Nour Abdel Aziz | RM               | FACT    |
| `o.khalil`   | Omar Khalil     | RM               | LEASE   |
| `r.gamal`    | Rania Gamal     | RM               | MORT    |
| `t.saad`     | Tamer Saad      | RM               | CRED    |
| `m.naguib`   | Mariam Naguib   | RM               | INS     |
| `a.sobhy`    | Ahmed Sobhy     | RM               | MOTOR   |

You can also **Register** a brand-new RM account from the login screen
(password rules: 8+ characters, one uppercase, one number).

## Suggested test flow

1. Sign in as an **RM** (e.g. `y.fahmy`) → see your book, create a **New Entry**.
2. Sign out, sign in as **CEO** (`h.mansour`) → the new entry and its notification appear (shared data).
3. As **Head of Products** (`d.elsayed`) → approve/return extension & Done Deal requests.
4. Explore Master Ledger, Good to Go list, Companies, Product Catalogue, Bundles, Code Catalogue.

## Architecture

- **Backend:** Node.js + Express. Auth via bcrypt-hashed passwords and httpOnly session cookies.
- **Storage:** JSON store (`data/store.json`), auto-created and seeded on first run.
- **Frontend:** the approved single-page UI, loading all data from `/api/state` after login
  and auto-persisting every change back to the server (shared across all users).

### API

| Method | Route            | Purpose                                   |
|--------|------------------|-------------------------------------------|
| POST   | `/api/register`  | Create a new RM account                   |
| POST   | `/api/login`     | Sign in (sets session cookie)             |
| POST   | `/api/logout`    | Sign out                                  |
| GET    | `/api/me`        | Current user                              |
| GET    | `/api/state`     | Full snapshot for the logged-in user      |
| PUT    | `/api/state`     | Persist shared clients/pipeline/notifs    |

## Run locally

```
cd app
npm install
npm start          # http://localhost:3000
```

To reset all data back to the original demo seed: stop the server, delete
`data/store.json`, and start again.
