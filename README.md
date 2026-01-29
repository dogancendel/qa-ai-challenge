# QA-AI Challenge: Comprehensive Test Automation Portfolio

## 1. Project Overview

This project demonstrates a complete, production-ready test automation solution addressing three core competencies in modern QA engineering:

- **API Automation**: Full CRUD lifecycle testing against RESTful APIs with dynamic data generation and schema validation
- **UI Automation**: End-to-end user workflows with visual regression testing across different user personas
- **Test Strategy & AI Collaboration**: Risk-based scenario mining and intelligent test case generation

### AI-Assisted Approach

This project showcases **AI as a technical collaborator**, not a code generator. Each AI-generated artifact was:

1. **Reviewed for correctness** against requirements and best practices
2. **Refined for production readiness** (error handling, maintainability, performance)
3. **Integrated thoughtfully** into the broader test architecture
4. **Validated** through test execution and manual verification

AI outputs (prompts visible in `/prompts/`) accelerated research and ideation but did not replace engineering judgment. This approach mirrors real-world senior QA practices where automation engineers leverage AI tools strategically while maintaining full architectural ownership.

### What Is Being Tested

The automation suite validates two primary applications:

- **Restful Booker API** (`https://restful-booker.herokuapp.com`): A hotel booking microservice supporting authentication, CRUD operations, and date-range validation
- **SauceDemo E-Commerce Web App** (`https://www.saucedemo.com`): A full-stack e-commerce application with multiple user personas exhibiting different UI rendering (used for visual regression testing)

---

## 2. Tech Stack

### Core Technologies

| Component | Tool/Framework | Version | Rationale |
|-----------|---|---|---|
| Test Framework | **Playwright** | 1.58.0 | Cross-browser, true parallel execution, native visual diff, API testing without unnecessary overhead |
| Language | **TypeScript** | (Latest) | Type safety eliminates entire classes of runtime errors; excellent IDE support for maintainability at scale |
| API Data Generation | **@faker-js/faker** | 10.2.0 | Realistic, business-aware synthetic data; handles complex date constraints and categorical selections |
| JSON Schema Validation | **AJV** | 8.17.1 | Industry-standard, performant JSON schema validation; fast compilation and validation cycles |
| Environment Config | **dotenv** | 17.2.3 | Secure credential management; environment-specific base URLs without code changes |

### Why Playwright?

- **One framework, multiple concerns**: API + UI testing in a single technology reduces context switching and cognitive load
- **True parallelism**: Playwright's architecture enables genuine test isolation with zero flakiness from state pollution
- **Visual testing first-class citizen**: Screenshot comparison and visual diffs are built-in, not bolted on via third-party services
- **Minimal resource overhead**: No need for separate API clients; `request` fixture is lightweight and fast
- **DevTools Protocol integration**: Advanced debugging and trace collection for flaky test investigation

### Why Page Object Model?

- **Single Responsibility Principle**: Each page class owns one page's selectors and workflows—changes to UI don't cascade through test logic
- **Selector maintenance at scale**: Centralizing locators prevents the "locator debt" that plagues mature test suites
- **Reusability**: Common patterns (login, navigation, form filling) are defined once, used everywhere
- **Readability**: Tests read like business narratives, not automation scripts—critical for long-term maintainability
- **Abstraction of complexity**: Base page handles common operations (navigation, assertions); subclasses remain focused

---

## 3. Project Structure

```
qa-ai-challenge/
├── playwright.config.ts          # Playwright configuration with project-level settings
├── package.json                  # Dependencies and metadata
├── tsconfig.json                 # TypeScript compiler configuration
├── README.md                     # This file
│
├── ui-tests/                     # Part 2: UI Automation (SauceDemo)
│   ├── pages/                    # Page Object Model classes
│   │   ├── BasePage.ts           # Abstract base with common functionality
│   │   ├── LoginPage.ts          # Authentication & multi-user support
│   │   ├── InventoryPage.ts      # Product listing & dynamic selection
│   │   ├── CartPage.ts           # Cart operations & assertions
│   │   └── CheckoutPage.ts       # Multi-step checkout flow
│   │
│   └── tests/
│       ├── standard-user.spec.ts # Happy path: login → select item → checkout → verify
│       ├── visual-user.spec.ts   # Visual regression: compare rendering across personas
│       │
│       └── test-data/
│           └── customers.ts      # Externalized test data (extensible for parameterization)
│
├── api-tests/                    # Part 1: API Automation (Restful Booker)
│   ├── booking.spec.ts           # CRUD lifecycle test with schema validation
│   ├── schemas/
│   │   └── booking.schema.json   # JSON Schema for response validation
│   │
│   └── utils/
│       └── dataGenerator.ts      # Realistic synthetic booking data with business constraints
│
├── prompts/                      # Part 3: AI Collaboration Artifacts
│   ├── api-data-prompt.md        # Constraints used to generate dataGenerator.ts
│   ├── most-expensive-product-prompt.md    # Prompt for InventoryPage.addMostExpensiveItemToCart()
│   ├── visual-user-spec-prompt.md          # Prompt for visual-user.spec.ts
│   ├── gherkin-prompt.md         # Complex scenario mining (reference implementation)
│   └── schema-prompt.md          # Schema generation inputs (reference)
│
└── test-strategy/                # Part 3: Test Strategy Analysis
    └── Test Strategy Analysis.pdf # Detailed risk assessment and scenario prioritization
```

### Key Folder Responsibilities

#### `pages/` — Page Object Model Library
Encapsulates all page-specific knowledge. Each page class:
- Defines selectors using the most stable locators (data attributes > role selectors > text)
- Exposes high-level methods reflecting user actions (not low-level clicks)
- Inherits common utilities from `BasePage`
- Validates state transitions (e.g., login → redirect to inventory)

**Design Decision**: Methods return meaningful data (e.g., `addMostExpensiveItemToCart()` returns the product name) so tests can make assertions about what was actually selected, not just assume correctness.

#### `tests/` — Test Scenarios
Pure business logic: given a scenario, what should the system do? Each test:
- Reads like a user story
- Doesn't know about CSS selectors
- Doesn't manage page transitions manually
- Uses externalized test data
- Makes assertions about business outcomes

#### `test-data/` — Externalized Configuration
Separates test logic from test inputs. Benefits:
- Same test scenario can run with different data (e.g., different customers)
- Data is versionable and reviewable independently
- Supports parameterization without code duplication
- Makes onboarding new team members easier (clear data contracts)

#### `api-tests/` — API Test Lifecycle
- **Schema validation** at the API layer (not the UI layer) because API responses must be trusted
- **Dynamic data generation** ensures tests aren't brittle to pre-existing data
- **Token management** demonstrates understanding of stateful API flows (authentication, authorization)
- **CRUD operations** validate not just happy paths but also error states (DELETE → GET returns 404)

---

## 4. UI Automation (Part 2)

### Standard User Purchase Flow

The `standard-user.spec.ts` test validates the complete e-commerce transaction:

```
Login (standard_user) 
  → Inventory Page  
    → Dynamically select most expensive item  
    → Add to cart  
  → Cart Page  
    → Verify correct item is present  
    → Proceed to checkout  
  → Checkout Page  
    → Fill customer info  
    → Complete purchase  
  → Order Success Page  
    → Assert "Thank you" message  
    → Verify URL contains "checkout-complete"
```

**Why This Workflow?**
- Tests both **positive path** (success) and **implicit validations** (correct item selection, data persistence)
- Exercises **multiple page transitions** (real-world navigation)
- Validates **end-to-end data integrity** (item name matches from selection to cart to confirmation)
- Covers **critical business functionality** (a single broken step breaks e-commerce revenue)

**Key Implementation Details**:
- `addMostExpensiveItemToCart()` iterates through all items, compares prices dynamically, and returns the selected item name
- Cart page **asserts by item name** (not just count), confirming the *correct* item was added
- Checkout form fills with externalized customer data, enabling easy test variation

### Visual Regression Testing Strategy

The `visual-user.spec.ts` test implements visual regression detection without a third-party visual testing service:

```
1. Login as standard_user
2. Capture baseline screenshot ("standard-user-inventory.png")
3. Logout
4. Login as visual_user (same app, different UI rendering)
5. Assert current screenshot does NOT match baseline (threshold: 10%)
```

**Visual Regression Importance**:
- Catches **unintended CSS changes** that functional tests miss (e.g., images fail to load, colors change, layout shifts)
- Verifies **user experience consistency** across personas (e.g., no visual artifacts for specific accounts)
- Provides **non-functional testing** coverage without specialized tools

**Why This Approach?**
- **Built-in to Playwright**: No external service dependencies (faster, cheaper, offline-capable)
- **Threshold-based**: 10% threshold avoids false positives from minor anti-aliasing or font rendering differences
- **Snapshot management**: Playwright automatically stores baselines in `.snapshots/` directories, version-controlled with tests
- **Comparative not absolute**: Tests *difference*, not against a rigid baseline—more resilient to minor rendering changes

**Extending This Strategy**:
For production use, consider:
- Capturing baselines across browser engines (Chromium, Firefox, WebKit)
- Adding visual tests for critical workflows (checkout flow, product details)
- Using Percy, Chromatic, or similar for visual regression dashboards (optional enhancement)

---

## 5. API Automation (Part 1)

### Covered Endpoints & Workflow

The API test suite validates the **booking lifecycle** against Restful Booker:

| Operation | Endpoint | Method | Validations |
|-----------|----------|--------|-------------|
| **Authenticate** | `/auth` | POST | Token received, not null |
| **Create Booking** | `/booking` | POST | 200 status, booking ID assigned |
| **Retrieve Booking** | `/booking/{id}` | GET | 200 status, response matches schema |
| **Update Booking** | `/booking/{id}` | PUT | 200 status, changes persisted, requires token |
| **Delete Booking** | `/booking/{id}` | DELETE | 201 status, subsequent GET returns 404 |
| **Verify Deletion** | `/booking/{id}` | GET | 404 status (not found) |

### Dynamic Data Generation

The `dataGenerator.ts` utility creates realistic, constraint-aware booking data on each test run:

```typescript
const bookingData = {
  firstname: faker.person.firstName(),           // Realistic names
  lastname: faker.person.lastName(),
  totalprice: faker.number.int({ min: 100, max: 2000 }),  // Business range
  depositpaid: faker.datatype.boolean(),         // Random boolean
  bookingdates: {
    checkin: (tomorrow to 10 days ahead),        // Business constraint
    checkout: (1-5 days after checkin),          // Business constraint
  },
  additionalneeds: faker.helpers.arrayElement(['Breakfast', 'Late Checkout', ...])
}
```

**Why Dynamic Data?**
- **No brittleness**: Tests don't fail because test data was deleted or modified
- **Production-like**: Faker generates realistic data patterns (proper names, realistic prices, valid date ranges)
- **Constraint-driven**: Data respects business rules (checkout after check-in, price ranges), not just API schema
- **Repeatability with variation**: Each run is different, catching edge cases that static data misses

### Token Handling & Authentication

The test demonstrates production-ready token management:

```typescript
test.beforeAll(async ({ request }) => {
  // Authenticate once per test suite
  const response = await request.post('/auth', {
    data: {
      username: process.env.BOOKER_USERNAME,
      password: process.env.BOOKER_PASSWORD,
    },
  });
  
  token = response.json().token;
});

// Reuse token for UPDATE and DELETE operations
const updateResponse = await request.put(`/booking/${bookingId}`, {
  headers: {
    Cookie: `token=${token}`,  // Token passed as cookie
  },
  data: updatedData,
});
```

**Why This Pattern?**
- **Efficient**: Authenticates once, reuses across multiple operations (realistic API usage)
- **Separation of concerns**: Authentication logic isolated from business logic
- **Production-aligned**: Mirrors how real clients handle session tokens

### Schema Validation Strategy

The test validates API responses against a JSON Schema:

```typescript
import Ajv from 'ajv';
import schema from './schemas/booking.schema.json';

const ajv = new Ajv();
const validate = ajv.compile(schema);

const getResponse = await request.get(`/booking/${bookingId}`);
const getBody = await getResponse.json();

const valid = validate(getBody);
expect(valid).toBe(true);  // Assert schema compliance
```

**Schema Validation Value**:
- **Contract enforcement**: API response must match documented contract
- **Catches mutations**: If API response structure changes, test fails immediately
- **Integration protection**: Prevents downstream code (UI layer) from assuming response structure
- **Performance**: AJV compiles schema once, validates in milliseconds

**Schema Covers**:
- Required fields (firstname, lastname, totalprice, depositpaid, bookingdates, additionalneeds)
- Type validation (strings, numbers, booleans, nested objects)
- Nested object structure (bookingdates must have checkin/checkout strings)

---

## 6. Test Strategy & AI Collaboration (Part 3)

### AI-Assisted Scenario Mining

The `/prompts/` directory documents how AI was used to identify and refine test scenarios:

#### **Gherkin Scenario Generation** (`gherkin-prompt.md`)

#### **Dynamic Data Constraints** (`api-data-prompt.md`)

#### **Complex Workflow Implementation** (`most-expensive-product-prompt.md`, `visual-user-spec-prompt.md`)

---

## 7. How to Run Tests

### Prerequisites

1. **Node.js 18+** and **npm**
2. **Environment variables** (create `.env` file in project root):

```bash
# Restful Booker API
API_BASE_URL=https://restful-booker.herokuapp.com
BOOKER_USERNAME=admin
BOOKER_PASSWORD=password123

# SauceDemo Web App
UI_BASE_URL=https://www.saucedemo.com
SAUCE_USERNAME_STANDARD=standard_user
SAUCE_USERNAME_VISUAL=visual_user
SAUCE_PASSWORD=secret_sauce
```

### Installation

```bash
# Install dependencies
npm install

# Verify installation
npx playwright --version
```

### Running Tests

#### **Run all tests (API + UI)**
```bash
npx playwright test
```

#### **Run only UI tests**
```bash
npx playwright test ui-tests
```

#### **Run only API tests**
```bash
npx playwright test api-tests
```

#### **Run a specific test file**
```bash
npx playwright test ui-tests/tests/standard-user.spec.ts
```

#### **Run in headed mode** (see browser)
```bash
npx playwright test ui-tests --headed
```

#### **Run with UI mode** (interactive debugging)
```bash
npx playwright test --ui
```

#### **Run with trace collection** (detailed debugging)
```bash
npx playwright test --trace on
```

#### **Debug a specific test**
```bash
npx playwright test ui-tests/tests/standard-user.spec.ts --debug
```

#### **View test results**
```bash
npx playwright show-report
```

### Configuration Details

The `playwright.config.ts` defines:
- **Timeout**: 30 seconds per test (prevents hanging)
- **Retries**: 1 automatic retry on failure (reduces flakiness)
- **Screenshots**: Captured only on failure (prevents test data explosion)
- **Traces**: Recorded on first retry (invaluable for flaky test investigation)
- **Projects**: Separate `api` and `ui` configurations with different base URLs

---

## 8. Key QA Decisions

### How Flakiness Is Minimized

| Strategy | Implementation |
|----------|---|
| **Stable locators** | Use `[data-test]` attributes, not text or XPath |
| **Explicit waits** | Playwright's auto-waiting (elements must be visible/enabled before interaction) |
| **Dynamic data** | Faker generates fresh data; tests don't compete for pre-existing data |
| **Isolation** | Each test runs independently; no shared state |
| **Retry logic** | Playwright retries once on failure; traces capture flaky behavior |
| **Schema validation** | API responses validated; no assumptions about structure |
| **Token management** | Authenticated once per suite; no repeated auth failures |

---
