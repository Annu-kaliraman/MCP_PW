# MCP_PW - Playwright Test Automation

A comprehensive test automation framework built with Playwright for end-to-end testing.

## 📁 Project Structure

```
MCP_PW/
├── tests/                    # Test files
│   └── example.spec.js      # Example test cases
├── POM/                     # Page Object Model
│   ├── BasePage.js          # Base page class with common methods
│   └── HomePage.js          # Home page object model
├── Data/                    # Test data
│   └── testData.js          # Test data constants and utilities
├── screenshots/             # Screenshot outputs
├── test-results/            # Test execution results
├── playwright-report/       # HTML test report
├── playwright.config.js     # Playwright configuration
└── package.json            # Project dependencies
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Annu-kaliraman/MCP_PW.git
cd MCP_PW
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npx playwright install
```

## 🧪 Running Tests

Run all tests:
```bash
npm test
```

Run specific test file:
```bash
npx playwright test tests/example.spec.js
```

Run tests in headed mode (see browser):
```bash
npx playwright test --headed
```

Run tests in debug mode:
```bash
npx playwright test --debug
```

## 📊 Test Reports

View the HTML test report:
```bash
npx playwright show-report
```

## 🏗️ Framework Features

- **Page Object Model (POM)**: Organized page objects for better maintainability
- **Base Page Class**: Common methods and utilities for all pages
- **Test Data Management**: Centralized test data configuration
- **Screenshot Capture**: Automatic screenshot capture on test failures
- **HTML Reports**: Detailed test execution reports with screenshots

## 📝 Writing Tests

Tests follow the Playwright testing framework conventions. Example:

```javascript
import { test, expect } from '@playwright/test';
import { HomePage } from '../POM/HomePage';

test('Example test', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.navigateTo('https://example.com');
  // Add assertions and interactions
});
```

## 🔧 Configuration

Edit `playwright.config.js` to:
- Change browser options
- Set test timeout
- Configure retry settings
- Adjust reporter options

## 📦 Dependencies

- **@playwright/test**: End-to-end testing framework

## 📄 License

This project is open source and available under the MIT License.

## 👤 Author

- GitHub: [@Annu-kaliraman](https://github.com/Annu-kaliraman)

---

For more information, visit the [Playwright Documentation](https://playwright.dev/)
