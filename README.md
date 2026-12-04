# Learn Playwright

A Playwright test automation learning project using TypeScript.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browsers:
   ```bash
   npx playwright install
   ```

## Running Tests

- Run all tests:
  ```bash
  npx playwright test
  ```

- Run a specific test file:
  ```bash
  npx playwright test tests/Script.spec.ts
  ```

- Run tests in UI mode:
  ```bash
  npx playwright test --ui
  ```

- View the HTML test report:
  ```bash
  npx playwright show-report
  ```

## Project Structure

- `tests/` — Playwright test suites covering locators, assertions, dropdowns, file uploads, popups, mouse operations, window handling, CSV data reading, Faker data generation, environment variables, and storage state.
- `testdata/` & `test_data/` — Test data files.
- `playwright.config.ts` — Playwright configuration.
- `package.json` — Project dependencies (`@playwright/test`, `@faker-js/faker`, `csv-parse`, `csv-parser`, `dotenv`).
