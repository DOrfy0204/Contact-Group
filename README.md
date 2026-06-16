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

Every account uses the password **`Contact@123`**. Usernames are the part of the
work email before `@` (e.g. `john.saad` for John.Saad@Contact.eg).

| Username     | Name            | Role             | Notes |
|--------------|-----------------|------------------|-------|
| `doaa.orfy`  | Doaa Orfy       | **Admin**        | Full edit rights over every list/tab |
| `d.elsayed`  | Dina El Sayed   | Head of Products | Validates new entries; edits lists |
| `h.mansour`  | Hala Mansour    | CEO              | Group-wide view |
| `k.hatem`    | Karim Hatem     | MD               | Group-wide view |
| `y.fahmy`    | Youssef Fahmy   | RM (FACT)        | Owns demo pipeline |
| `john.saad`  | John Saad       | Employee (C-Level) | Can insert entries |
| `adel.kamel` | Adel Kamel      | Employee (Branch)  | Can insert entries |

**All 74 employees** in the directory (MD / C-level / Branch managers) have login
accounts and can insert entries. You can also **Register** a new account.

## Enhancements in this build

- **Prospect name** = searchable dropdown backed by the Egypt company directory
  (live OpenCorporates reconciliation, with a curated fallback list). If the
  company isn't listed, pick **"Not included"** and type it.
- **Industry** dropdown (from the Industries document) and **Products** multi-select
  (from the Products document; Credit Card removed).
- New prospect fields: **Commercial Register no., contact person, mobile, email.**
- On save: the **whole leadership distribution list (74 people)** is notified and the
  entry goes to the **Head of Products for validation**.
- **HoP validation**: Approve, *Return — "please choose prospect name"* (when a
  "Not included" prospect is actually in the directory), or Return with a mandatory
  comment. Full comment/validation history on each entry.
- After saving, the RM lands on the **Product Catalogue** (Bundles page emptied).
- **Admin & Lists** tab: Admin/HoP edit the industries, products, Egypt source, and
  notification recipients; all dropdowns update from these managed lists.

## Suggested test flow

1. Sign in as an **employee** (e.g. `john.saad`) → **New Entry** → search a prospect or
   pick "Not included", fill the fields, save. You land on the Product Catalogue.
2. Sign in as **Head of Products** (`d.elsayed`) → open the entry → Approve or Return
   with a comment.
3. Sign in as **Admin** (`doaa.orfy`) → **Admin & Lists** → add/remove an industry,
   product, or recipient.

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
