# Playwright E-commerce Test Automation
An end-to-end test automation project built with Playwright and TypeScript. The project is being developed incrementally to practise maintainable UI test automation, test design, and the Page Object Model (POM).

## Project goals
- Automate key user journeys in an e-commerce application.
- Write readable, reliable end-to-end tests with Playwright.
- Separate test scenarios from page-specific interactions using the Page Object Model.
- Build a maintainable test suite that can be extended with additional product, cart, and checkout coverage.

## Tech stack
- Playwright — browser automation and end-to-end testing
- TypeScript — typed test code
- Node.js and npm — project runtime and package management

## Current coverage

### Login
The login suite is the first completed area of the project. It covers scenarios including:
- Successful login with valid credentials
- Login attempt with invalid credentials
- Empty credential submission
- Login attempt by a locked-out user
Login interactions are organised with a LoginPage page-object class.
The Products, Cart, and Checkout areas are planned next; they are not yet represented as completed test coverage.

## Project structure
```
playwright-ecommerce-test-automation/
├── pages/
│   └── LoginPage.ts
│   └── ProductPage.ts
├── tests/
│   └── login.spec.ts
│   └── product.spec.ts
├── .github/
│   └── workflows/
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```
The structure will evolve as additional page objects and test suites are added.

## Getting started
### Prerequisites
- Node.js (LTS recommended)
- npm

1. Clone the repository
```
git clone https://github.com/user-sla/playwright-ecommerce-test-automation.git

cd playwright-ecommerce-test-automation
```
2. Install dependencies
```
npm install
```

3. Install Playwright browsers
```
npx playwright install
```

4. Run the tests

```
npx playwright test
```
Run a specific test file:
```
npx playwright test tests/login.spec.ts
```
Run tests in headed mode:
```
npx playwright test --headed
```
Open the HTML test report:
```
npx playwright show-report
```

## Test approach
- Use clear, scenario-focused test names.
- Prefer user-visible locators and assertions.
- Keep reusable page interactions in page-object classes.
- Keep test setup and configuration centralised.
- Validate changes by running the relevant tests before committing.

## Roadmap

- [x] Set up Playwright with TypeScript
- [x] Implement login page tests
- [x] Introduce the Page Object Model
- [x] Implement product page tests
- [ ] Add cart functionality tests
- [ ] Add checkout workflow tests
- [ ] Configure GitHub Actions for CI

## Repository
GitHub: [user-sla/playwright-ecommerce-test-automation](user-sla/playwright-ecommerce-test-automation)
