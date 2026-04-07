# Automation Anywhere Assignment – Playwright

## Overview

This project demonstrates UI and API automation using Playwright on the Automation Anywhere Community Edition (cloud platform).

The objective was to automate key workflows such as bot creation, form creation, and API validation.

---

## Framework & Tools Used

* Playwright (UI & API Automation)
* JavaScript (Node.js)
* Visual Studio Code
* Automation Anywhere Community Edition (Cloud)

---

## Project Structure

```
automation-assignment/
│
├── tests/
│   ├── messageBox.spec.js
│   ├── formUpload.spec.js
│   ├── api.spec.js
│
├── playwright.config.js
├── package.json
├── README.md
```

---

## Setup & Execution Instructions

1. Clone or download the repository

2. Install dependencies:

```bash
npm install
```

3. Set environment variables:

```bash
set USER_EMAIL=your_email
set USER_PASSWORD=your_password
```

4. Run tests:

```bash
npx playwright test --headed
```

---

## Test Cases Implemented

### 1. UI Automation – Message Box (Completed ✔)

* Automated login process
* Navigated to Automation section
* Created a Task Bot
* Added Message Box action
* Saved the bot successfully

This flow is stable and consistently passes.

---

### 2. UI Automation – Form Creation (Partially Completed ⚠)

* Automated login and navigation
* Successfully created a form

#### Limitation:

* The form builder uses a dynamic canvas-based UI
* Elements like textbox are not consistently detectable or interactable
* Save functionality depends on UI state which is difficult to control via automation

---

### 3. API Automation (Partially Demonstrated ⚠)

* Implemented API testing structure using Playwright
* Demonstrated request and response validation

#### Limitation:

* Automation Anywhere Community Cloud does not expose public authentication APIs
* Login is handled internally using session/cookies
* External APIs could not be used due to network restrictions

---

## Challenges Faced

* Dynamic UI elements causing flaky automation
* Multiple matching selectors leading to strict mode issues
* Canvas-based UI limiting element interaction
* Restricted backend APIs
* Network limitations for API testing

---

## Key Learnings

* Handling unstable UI in automation
* Writing reliable selectors
* Debugging Playwright execution issues
* Understanding real-world automation limitations
* Designing stable and practical test flows

---

## Conclusion

The core UI automation (Message Box flow) was successfully implemented.

Form automation and API testing were partially completed due to platform limitations rather than implementation gaps.

This project reflects practical problem-solving and adaptability in real-world automation scenarios.

---


