# Project inquiry backend (`/start-project`)

The site is a static export (`output: 'export'`), so the inquiry backend is a small,
dependency-free PHP endpoint that ships alongside the static files:

```
public/api/
├── .htaccess                 clean URL: /api/project-inquiries → project-inquiries.php
├── project-inquiries.php     the endpoint (POST JSON)
└── inquiry/                  server library — denied over HTTP (.htaccess + in-file guard)
    ├── options.json          allowed services/budgets/… — also imported by the form
    ├── Validator.php         server-side validation & normalisation
    ├── InquiryService.php    idempotent, transactional persistence
    ├── Notifier.php          email outbox (internal notification + optional confirmation)
    ├── Mailer.php            SMTP / mail() transports
    ├── RateLimiter.php       per-client limits (IPs stored only as HMAC hashes)
    ├── LeadScore.php         transparent internal lead score (weights documented inline)
    ├── Db.php                PDO connection + schema (MySQL/MariaDB or SQLite)
    └── cli.php               operator commands: migrate | notify | status
```

`next build` copies `public/` into `out/`, so deploying `out/` deploys the endpoint too.

## Requirements

- PHP 8.1+ with `pdo_mysql` (or `pdo_sqlite`), `openssl`, `mbstring`, `json`.
- Apache or LiteSpeed with `mod_rewrite` (typical cPanel hosting). For nginx, add:
  `location = /api/project-inquiries { rewrite ^ /api/project-inquiries.php last; }` and
  `location ^~ /api/inquiry/ { deny all; }`, with PHP-FPM handling `.php`.
- A MySQL/MariaDB database (recommended) — or a writable directory for SQLite.
- An SMTP account for sending notifications (e.g. your mail host, or a transactional
  provider that offers SMTP).

## Setup

1. **Create the config outside the web root.** Copy `server/inquiry-config.example.php` to
   the directory *above* `public_html` as `bsi-inquiry-config.php` (found automatically), or
   anywhere and set `BSI_INQUIRY_CONFIG=/absolute/path/to/config.php` for PHP.
2. **Fill in** the database credentials, `mail.*` (transport `smtp`, a `from_email` on your
   domain, `internal_to` = the verified inbox that should receive leads, SMTP host/port/user/
   password), and a long random `security.ip_salt`.
3. **Create the tables:** `php public_html/api/inquiry/cli.php migrate`
   (or set `db.auto_migrate` to `true` for the first request, then back to `false`).
4. **Schedule retries** for any notification that failed (provider outage, etc.):
   `*/10 * * * * php /path/to/public_html/api/inquiry/cli.php notify`
5. Submit a test inquiry on `/start-project`, then check `php cli.php status`.

## How a submission is handled

1. Same-origin check (extra origins only via `security.allowed_origins`), POST + JSON only,
   32 KB body limit.
2. Rate limit (default 5 per client per 10 minutes → `429`).
3. Validation against `options.json` → `422` with per-field messages. Unknown fields are
   ignored; status, score, reference and timestamps are always set by the server.
4. Spam: a filled honeypot or a submission faster than 2.5 s gets a neutral `200` and is not
   stored; many links in the description are stored with a `spam_flags` note.
5. Persistence in one transaction, together with queued notification rows. A retry carrying
   the same idempotency key returns the original reference (no duplicates). Only after the
   commit does the visitor see success, with a random public reference (`BSI-YYMMDD-XXXXX`).
6. After the response is sent, queued emails are delivered. Failures never affect the lead:
   they are recorded on `inquiry_notifications` (`status`, `attempts`, `last_error`), written
   to the PHP error log (no personal data), and retried by `cli.php notify` (max 5 attempts).

Errors returned to the browser are generic; details go to the server log only.

## Data

Tables: `project_inquiries` (indexed by created date, status, email),
`inquiry_notifications`, `inquiry_attempts` (hashed IPs, pruned after 24 h).
Lead statuses: `new`, `contacted`, `qualified`, `closed`. There is no admin UI — leads are
read in the database or from the notification emails. No retention period is enforced;
decide and document one, then delete old rows accordingly.

## Local development & testing

`next dev` cannot run PHP. Either test the static build with PHP's built-in server, or point
the dev form at it via `NEXT_PUBLIC_INQUIRY_ENDPOINT` (see `.env.example`) and add
`http://localhost:3000` to `security.allowed_origins`.

Integration tests (`server/tests/inquiry-api.test.mjs`, Node 22.13+) run against live local
servers; see the variables at the top of the file:

```bash
pnpm test:inquiry
```
