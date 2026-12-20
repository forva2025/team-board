# Local verification · Team issue board

Windows, Node.js 26.15.1, npm 11.21.3, React 19.3.1, PGlite 0.6.3 and installed Google Chrome. Commands ran from this repository with synthetic local data. No managed or standalone PostgreSQL server was used. These are captured summaries of successful runs, with trace IDs and incidental output omitted.

## npm.cmd run build

Exit 0 · 2026-12-20T08:42:53.831Z

    Done in 113ms

## npm.cmd test

Exit 0 · 2026-12-20T08:47:13.337Z

    ✔ stale move rejected and lane positions compact (44.0835ms)
    ✔ feed replay after disconnected writes (3.931ms)
    ✔ versioned edits and bounded feed recovery (2.2154ms)
    ✔ workers require IPC and relay routes are private (306.4726ms)
    ✔ external database settings cannot start a demo (1.2858ms)
    ✔ service connection scopes reject shared databases (6.0267ms)
    ✔ command limits reset and isolate principals (0.6435ms)
    ✔ team-board contract maps public commands to actual handlers (8.6196ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (5011.505ms)
    ✔ malformed event and changed rows roll back together (3728.6254ms)
    ✔ token expiry, audience, revocation and private child environment (9.0853ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (7289.6101ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (11029.2614ms)
    ✔ React dashboard team-board (602.5511ms)
    ℹ tests 14
    ℹ suites 0
    ℹ pass 14
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 33572.1395

## npm.cmd run test:protected

Exit 0 · 2026-12-20T08:47:36.840Z

    PASS team_board 8 concurrent requests, scope, role, conflict, ownership and private operation

## npm.cmd run smoke

Exit 0 · 2026-12-20T08:51:09.784Z

    PASS Team issue board replay

## npm.cmd run test:browser

Exit 0 · 2026-12-20T08:43:14.268Z

    UI create Saved
    UI move Saved
    UI comment Saved
    PASS browser Team issue board desktop + mobile

## Captured screenshots

- dashboard.png · 61952 bytes · SHA-256 7092201d50e016f1d1242a3889311400eb10a345ba2bbc36b6f9997a1459d5b4
- mobile.png · 41872 bytes · SHA-256 1d77fc4f2fc0d7d63f49240680439b57ee10b0b8a83d1855d40b1dcc92671c4b

The browser test used a fresh profile at two viewport sizes, submitted sample commands, checked API state and reloaded the page before capture. It does not cover all paths, assistive devices or physical mobile browsers. External database permissions, backups, TLS, crash recovery and public hosting remain unverified.
