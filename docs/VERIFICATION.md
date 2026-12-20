# Local verification · Team issue board

## Latest local verification

The application code at `ce1c7e50e18d` passed 17 tests with synthetic data and PGlite. The following commands ran from this checkout using installed dependencies. No remote CI or staging system was used.

| Command | Exit | Finished UTC |
|---|---:|---|
| `npm.cmd run build` | 0 | 2026-12-20T09:21:54.750Z |
| `npm.cmd test` | 0 | 2026-12-20T09:22:24.903Z |
| `npm.cmd run smoke` | 0 | 2026-12-20T09:22:50.263Z |

## Earlier run and screenshot provenance

The following results are retained from the previous local run. The browser workflow was not repeated for this documentation update.

Windows with Node.js v26.15.1, existing dependencies, installed Chrome and synthetic fixtures. The tests use embedded PGlite. These runs do not verify standalone PostgreSQL or deployment. Times are UTC completion times. Selected result lines follow each command.

## npm.cmd run build

Exit 0 · 2026-12-20T09:12:49.235Z

    Done in 670ms

## npm.cmd test

Exit 0 · 2026-12-20T09:13:20.777Z

    ✔ stale move rejected and lane positions compact (30.1705ms)
    ✔ feed replay after disconnected writes (1.3113ms)
    ✔ versioned edits and bounded feed recovery (1.2625ms)
    ✔ workers require IPC and relay routes are private (351.1448ms)
    ✔ external database settings cannot start a demo (1.4174ms)
    ✔ service connection scopes reject shared databases (5.3876ms)
    ✔ command limits reset and isolate principals (0.4855ms)
    ✔ team-board contract maps public commands to actual handlers (10.6955ms)
    ✔ migrate legacy rows once, preserve history and enforce balance constraints (4239.9535ms)
    ✔ malformed event and changed rows roll back together (3483.5776ms)
    ✔ stable key survives changed business state but not a different payload or caller (4114.6452ms)
    ✔ each protected retry authenticates again including revocation (6.7195ms)
    ✔ absent users, unknown routes, mismatched workspaces and fake relay sources fail closed (0.7483ms)
    ✔ token expiry, audience, revocation and private child environment (11.1301ms)
    ✔ runtime runs no DDL and refuses a different workspace binding (6237.5576ms)
    ✔ PostgreSQL rollback, duplicate delivery and outbox acknowledgement (5845.8778ms)
    ✔ React dashboard team-board (778.536ms)
    ℹ tests 17
    ℹ suites 0
    ℹ pass 17
    ℹ fail 0
    ℹ cancelled 0
    ℹ skipped 0
    ℹ todo 0
    ℹ duration_ms 28995.1547

## npm.cmd run smoke

Exit 0 · 2026-12-20T09:13:35.472Z

    PASS Team issue board replay

## npm.cmd run test:browser

Exit 0 · 2026-12-20T09:14:11.227Z

    UI create Saved
    UI move Saved
    UI comment Saved
    PASS browser Team issue board desktop + mobile

## Captured screenshots

- dashboard.png · 61952 bytes · SHA-256 7092201d50e016f1d1242a3889311400eb10a345ba2bbc36b6f9997a1459d5b4
- mobile.png · 41872 bytes · SHA-256 1d77fc4f2fc0d7d63f49240680439b57ee10b0b8a83d1855d40b1dcc92671c4b

The browser workflow checked saved state after reloading and horizontal overflow at 1440 × 1120 and 412 × 915. It covers selected actions in desktop Chrome with two viewport sizes.
