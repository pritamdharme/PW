# Playwright SDET Portfolio Framework

![Playwright Tests](https://github.com/pritamdharme/playwright-sdet-portfolio/actions/workflows/playwright.yml/badge.svg)
![Node.js](https://img.shields.io/badge/node-%3E%3D18-brightgreen)
![Playwright](https://img.shields.io/badge/playwright-1.57-blue)
![TypeScript](https://img.shields.io/badge/typescript-5.x-blue)
![License](https://img.shields.io/badge/license-MIT-green)

A production-style test automation framework built with **Playwright + TypeScript**, covering **API testing**, **cross-browser UI testing**, and **mobile viewport testing** — with full **CI/CD integration via GitHub Actions**.

Built by [Pritam Dharme](https://linkedin.com/in/pritam-dharme-sdet) — SDET with 10+ years of experience.

---

## What this framework covers

| Layer | Tools | Coverage |
|---|---|---|
| API Testing | Playwright APIRequestContext | CRUD, auth, contract validation |
| UI Testing | Playwright + POM | Cross-browser, functional flows |
| Mobile Testing | Playwright devices | Pixel 5, iPhone 12 viewports |
| CI/CD | GitHub Actions | Push, PR, and scheduled nightly runs |
| Reporting | HTML Report + JUnit XML | Artifacts uploaded per run |

---

## Project structure

```
playwright-sdet-portfolio/
│
├── tests/
│   ├── api/
│   │   └── booking.spec.ts       # API tests — CRUD + auth
│   └── ui/
│       └── booking-ui.spec.ts    # UI tests — cross-browser + mobile
│
├── pages/
│   └── BookingPage.ts            # Page Object Model
│
├── utils/
│   └── BookingAPI.ts             # API helper — reusable request methods
│
├── fixtures/
│   └── index.ts                  # Custom test fixtures (API, Page, auth token)
│
├── test-data/
│   └── bookings.ts               # Centralised test data
│
├── .github/
│   └── workflows/
│       └── playwright.yml        # CI/CD — parallel browser matrix
│
├── playwright.config.ts          # Framework config — multi-project setup
├── tsconfig.json
└── package.json
```

---

## Framework design decisions

### Page Object Model (POM)
All UI interactions are encapsulated in page classes under `/pages`. Tests never interact with selectors directly — this keeps tests readable and maintenance cost low when the UI changes.

### Custom fixtures
Fixtures in `/fixtures/index.ts` extend Playwright's base `test` with pre-built `bookingAPI`, `bookingPage`, and `authToken` objects. This eliminates boilerplate from every test file and keeps setup/teardown centralised.

### API helper class
`BookingAPI` in `/utils` wraps all API interactions with built-in `expect` assertions. Every method validates the response status before returning — so a broken API contract fails immediately with a clear message, not a downstream TypeError.

### Centralised test data
Test data lives in `/test-data`, not inline in tests. This means changing a test payload doesn't require hunting through 15 test files.

### CI/CD matrix strategy
The GitHub Actions workflow runs:
- **API tests** — single job, fast feedback
- **UI tests** — parallel matrix across `chromium`, `firefox`, `webkit`
- **Mobile tests** — dedicated job for Pixel 5 and iPhone 12 viewports
- **Nightly scheduled runs** — catches environment drift independent of code changes

---

## Getting started

### Prerequisites
- Node.js >= 18
- npm >= 9

### Install

```bash
git clone https://github.com/pritamdharme/playwright-sdet-portfolio.git
cd playwright-sdet-portfolio
npm ci
npx playwright install
```

### Environment setup

```bash
cp .env.example .env
# Edit .env with your BASE_URL if needed
```

### Run tests

```bash
# All tests
npm test

# API tests only
npm run test:api

# UI tests only
npm run test:ui

# Mobile tests
npm run test:mobile

# Specific browser
npm run test:chrome
npm run test:firefox
npm run test:webkit

# All browsers in parallel
npm run test:all-browsers

# Debug mode (headed with inspector)
npm run test:debug
```

### View report

```bash
npm run report
```

---

## CI/CD pipeline

Every push to `main` or `develop` triggers the full test suite automatically. Pull requests are blocked from merging if tests fail.

```
Push / PR
    │
    ├── API Tests ──────────────────────────── ubuntu-latest
    │
    ├── UI Tests (matrix)
    │   ├── chromium ─────────────────────── ubuntu-latest
    │   ├── firefox ──────────────────────── ubuntu-latest
    │   └── webkit ───────────────────────── ubuntu-latest
    │
    └── Mobile Tests ───────────────────────── ubuntu-latest
            ├── Pixel 5 (Mobile Chrome)
            └── iPhone 12 (Mobile Safari)
```

HTML reports and JUnit XML results are uploaded as artifacts on every run (7-day retention).

---

## Test application

This framework tests [Restful Booker](https://restful-booker.herokuapp.com) — a deliberately built test application used widely in the QA community. The same framework structure is directly applicable to any REST API + web frontend.

---

## Tech stack

- **[Playwright](https://playwright.dev/)** — cross-browser automation and API testing
- **[TypeScript](https://www.typescriptlang.org/)** — type safety across the framework
- **[GitHub Actions](https://github.com/features/actions)** — CI/CD pipeline
- **[dotenv](https://github.com/motdotla/dotenv)** — environment variable management

---

## Author

**Pritam Dharme** — SDET | 10+ years in test automation

- LinkedIn: [linkedin.com/in/pritam-dharme-sdet](https://linkedin.com/in/pritam-dharme-sdet)
- Email: pritamdharme@gmail.com

---

## License

MIT
