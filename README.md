# Playwright & Karate Automation Framework

## 📌 Overview
This repository contains automated tests for  
https://automationintesting.online using:

- **Playwright (JavaScript)** for UI automation
- **Karate** for API automation

The objective is to validate key user journeys on the public website and admin
portal using maintainable, robust, and CI-ready test automation practices.

---

## 🧪 Test Coverage

### ✅ UI Automation (Playwright)

#### Homepage Sanity
- Navigate to the homepage
- Verify that the Contact form is visible and accessible
- Verify that room booking actions are present for the listed room types
- Highlight and document requirement vs actual UI mismatches, where applicable

#### Admin Portal
- Admin login authentication
- Redirect to Dashboard / Inboxes after successful login
- Logout button visibility
- **Bonus:** Verify room details consistency between homepage and admin panel

---

### ✅ API Automation (Karate)
- Health check endpoints
- Booking-related APIs (extensible)
- Framework structured for future data setup and teardown

---

## 🧠 Automation Approach

- **Page Object Model (POM)** to separate test logic from UI implementation
- **Atomic tests** with no dependency between test cases
- **User-facing Playwright locators**:
  - `getByRole`
  - `getByPlaceholder`
  - `getByText`
- Accessibility-aware, semantic selectors (React-safe)
- Scoped locators and auto-waiting to reduce flakiness
- Designed for parallel execution and CI/CD pipelines

---

## ⚠️ Requirement vs Actual UI Observation (Homepage)

**Task requirement states:**  
> “Verify that the ‘Book this room’ buttons are present for the listed room types.”

**Actual UI behaviour observed:**  
- The homepage displays booking actions labelled **“Book now”** for each room type.
- No element with the exact label **“Book this room”** is present in the current UI.

**How this is handled in automation:**  
- The original requirement wording is preserved using a **soft assertion**, allowing
  the discrepancy to be reported without stopping test execution.
- A separate **hard assertion** validates the actual user-facing behaviour by
  confirming the visibility of **“Book now”** booking links within the Rooms section.

This approach ensures transparency, accurate reporting, and validation of real
user behaviour.

---

## 📊 Reporting

- **Playwright HTML Report** (default)
- **Allure Report** for enhanced reporting and visual analysis

---

## 🚀 CI/CD Integration

GitHub Actions pipeline includes:
- Installing dependencies
- Installing Playwright browsers
- Running tests in headless mode
- Publishing test reports as build artifacts

---

## ▶️ How to Run Locally

### Install dependencies & run tests
```bash
npm install
npx playwright install
npx playwright test
npx allure generate allure-results -o allure-report --clean
npx allure open allure-report