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
- Booking-related APIs 
- Framework structured for future data setup and teardown

---

#### Covered APIs:
Note: /api/ had to be added on the URL given as otherwise ran into error 404-not found. With this, the automation covers the below api's
- Branding: `/api/branding/`
- Room Inventory: `/api/room/`
- Booking Creation: `/api/booking/`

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

**Handling in Automation:**  
- A **soft assertion** is used for requirement wording
- A **hard assertion** validates actual UI labels
---


### 🔹 2. Admin Login – Dashboard Redirection Issue

**Observed Behavior:**  
- After entering valid credentials (`admin / password`):
  - No consistent redirect to Dashboard
  - Dashboard heading not reliably visible

**Impact:**
- Prevents validation of login success
- Blocks downstream validations

**Decision:**
- Treated as **application defect**, not test failure

---


## 🔎 API Observations

During API testing using Karate and Postman, the following behaviors were observed:

### 🔹 1. Inconsistent API structure
- Branding endpoint: `/api/branding/`
- Room endpoint: `/api/room/`
- Booking endpoint: `/api/booking/`

Not all APIs follow the same response patterns or design consistency.


---

### 🔹 2. Response structure differences

- Branding & Room APIs return **JSON objects**
- Booking API returns:

  ```json
  {
    "firstname": "Chaitali",
    "lastname": "Diwanji",
    ...
  }


---
## 📊 Reporting

- **Playwright HTML Report** (default)
- **Allure Report** for enhanced reporting and visual analysis
- **karate-summary.html** generated at the target directory
---

## 🚀 CI/CD Integration

GitHub Actions pipeline includes:
- Installing dependencies
- Installing Playwright browsers
- Running tests in headless mode
- Publishing test reports as build artifacts

---

## ▶️ How to Run Locally

### Install dependencies & run Playwright tests 
```bash
npm install
npx playwright install
npx playwright test
npx allure generate allure-results -o allure-report --clean
npx allure open allure-report

### Run Karate API tests 
- Navigate to Karate project folder
cd Karate
- Run the command
java -jar karate-2.0.6.jar src/test/java/features/