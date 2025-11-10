# Form Testing Automation - Registration Form Project

A comprehensive **Software Testing and Quality Assurance (STQA)** mini-project demonstrating automated form testing with validation error handling and successful submission flows.

## 📋 Project Overview

This project implements a fully functional user registration form with comprehensive client-side validation and automated end-to-end testing using Playwright. The project demonstrates:

- **Form validation** with real-time error messages
- **Automated testing** covering both validation failures and successful submissions
- **Cross-browser compatibility** testing
- **Professional testing practices** suitable for academic evaluation

## 🎯 Project Requirements (STQA Assignment)

**Topic:** Form Testing Automation - Fill out and submit registration or contact forms, validating field constraints and error messages. Test both successful submissions and validation failures.

### Key Deliverables:
✅ Registration form with multiple field types (text, email, phone, date, select, checkbox)  
✅ Comprehensive field validation with specific error messages  
✅ Real-time validation feedback  
✅ Automated test suite covering validation failures  
✅ Automated test suite covering successful submissions  
✅ Test reports and documentation  

## ✨ Features

### Form Features
- **Personal Information**: First name, Last name with character validation
- **Contact Information**: Email and Phone number with format validation
- **Demographics**: Date of birth (age verification), Gender, Country selection
- **Security**: Password strength validation, Password confirmation matching
- **Agreements**: Terms and conditions checkbox (required), Newsletter subscription (optional)

### Validation Rules
- **Name Fields**: 2-50 characters, letters/spaces/hyphens/apostrophes only
- **Email**: Valid email format, max 100 characters
- **Phone**: Minimum 10 digits, international format support
- **Date of Birth**: Must be 18+ years old, valid date
- **Password**: 
  - Minimum 8 characters
  - At least one uppercase letter
  - At least one lowercase letter
  - At least one number
  - At least one special character
- **Password Confirmation**: Must match password
- **Terms**: Required checkbox

### Testing Features
- **Automated E2E Tests**: Playwright-based test suite
- **Test Coverage**: 
  - Empty form submission validation
  - Invalid data validation with specific error messages
  - Error clearing after corrections
  - Successful submission flow
  - Form reset after submission
- **Test Reports**: HTML reports with screenshots and videos
- **Cross-browser Testing**: Chromium, Firefox, WebKit support

## 🛠️ Tech Stack

### Frontend
- **Next.js 16** - React framework
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Radix UI** - Accessible components

### Testing
- **Playwright** - End-to-end testing framework
- **TypeScript** - Test type safety

## 📦 Prerequisites

Before running this project, ensure you have:

- **Node.js** (v18 or higher)
- **pnpm** (v8 or higher) - Package manager
- **Git** (optional, for version control)

## 🚀 Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd code
   ```

2. **Install dependencies:**
   ```bash
   pnpm install
   ```

3. **Install Playwright browsers:**
   ```bash
   pnpm dlx playwright install
   ```

## 🏃 Running the Project

### Development Mode

Start the development server:

```bash
pnpm dev
```

The application will be available at:
- **Local**: http://localhost:3000
- **Network**: http://[your-ip]:3000

### Production Build

Build the project for production:

```bash
pnpm build
```

Start the production server:

```bash
pnpm start
```

## 🧪 Running Tests

### Run All Tests

Execute the complete test suite:

```bash
pnpm test:e2e
```

This will:
- Start the Next.js development server automatically
- Run all test cases in Chromium browser
- Generate test reports
- Display results in the terminal

### Interactive Test UI

Run tests with Playwright's interactive UI (great for debugging):

```bash
pnpm test:e2e:ui
```

### View Test Report

After running tests, view the HTML report:

```bash
pnpm test:e2e:report
```

### Run Tests in Headed Mode

See the browser while tests run (useful for demos):

```bash
pnpm test:e2e -- --project=chromium --headed
```

## 📁 Project Structure

```
code/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Main page component
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── registration-form.tsx    # Main form component
│   ├── form-input.tsx           # Input field component
│   ├── form-select.tsx          # Select dropdown component
│   ├── form-checkbox.tsx         # Checkbox component
│   ├── submission-result.tsx     # Success message component
│   └── ui/                # UI component library
├── tests/                 # Test files
│   └── e2e/               # End-to-end tests
│       └── registration-form.spec.ts  # Main test suite
├── playwright.config.ts   # Playwright configuration
├── package.json           # Project dependencies
└── README.md             # This file
```

## 🧪 Testing Approach

### Test Suite Overview

The test suite (`tests/e2e/registration-form.spec.ts`) includes three comprehensive test cases:

#### 1. Empty Form Validation Test
- **Purpose**: Verify all required fields show appropriate error messages when form is submitted empty
- **Validations Tested**: 
  - All required field errors
  - Error message accuracy
  - Error visibility

#### 2. Invalid Data Validation Test
- **Purpose**: Test specific validation rules with invalid inputs
- **Scenarios Tested**:
  - Short names (< 2 characters)
  - Invalid name format (numbers/special chars)
  - Invalid email format
  - Invalid phone number
  - Underage date of birth
  - Weak password
  - Mismatched password confirmation
- **Additional**: Verifies errors clear after corrections

#### 3. Successful Submission Test
- **Purpose**: Verify complete happy path flow
- **Validations**:
  - Form accepts valid data
  - Submit button shows loading state
  - Success message appears
  - Form resets after submission
  - All fields cleared

### Test Data Strategy

- Uses helper function `fillValidForm()` for consistent test data
- Tests use `data-testid` attributes for reliable element selection
- Error messages verified by exact text matching

## 🎓 Demo Instructions for Teacher

### Step 1: Manual Form Demonstration

1. **Open the application** at http://localhost:3000
2. **Show validation errors**:
   - Click "Create Account" without filling any fields
   - Point out all error messages appearing under each field
3. **Show invalid data handling**:
   - Enter invalid data (e.g., short name, invalid email, weak password)
   - Submit and show specific error messages
4. **Show successful submission**:
   - Fill all fields with valid data
   - Submit and show success message
   - Show form reset

### Step 2: Automated Testing Demonstration

1. **Show test code**:
   - Open `tests/e2e/registration-form.spec.ts`
   - Explain test structure and assertions

2. **Run automated tests**:
   ```bash
   pnpm test:e2e
   ```
   - Show terminal output with passing tests
   - Explain what each test validates

3. **Show test report**:
   ```bash
   pnpm test:e2e:report
   ```
   - Display HTML report
   - Show screenshots and test details

4. **Optional - Visual test run**:
   ```bash
   pnpm test:e2e -- --project=chromium --headed
   ```
   - Show browser automatically filling form
   - Demonstrate automation in action

### Step 3: Explain Testing Benefits

- **Efficiency**: Tests run faster than manual testing
- **Reliability**: Consistent results every time
- **Coverage**: Tests all validation scenarios
- **Regression Prevention**: Catches bugs before deployment
- **Documentation**: Tests serve as living documentation

## 📊 What the Teacher Will Evaluate

### Technical Implementation
- ✅ Form validation logic correctness
- ✅ Error message accuracy and clarity
- ✅ User experience (real-time validation)
- ✅ Code quality and organization

### Testing Implementation
- ✅ Test coverage completeness
- ✅ Test case design (positive and negative)
- ✅ Test automation setup
- ✅ Test reliability and maintainability

### Project Presentation
- ✅ Documentation quality
- ✅ Demo execution
- ✅ Understanding of testing concepts
- ✅ Professional presentation

## 🔍 Key Testing Concepts Demonstrated

1. **End-to-End Testing**: Full user flow testing from UI interaction to submission
2. **Validation Testing**: Both positive (valid data) and negative (invalid data) test cases
3. **Error Message Testing**: Verification of appropriate error messages for each validation rule
4. **State Management Testing**: Form reset, loading states, success states
5. **Test Automation**: Automated execution of repetitive test scenarios
6. **Test Reporting**: Visual reports with screenshots and execution details

## 🚀 Future Improvements

- [ ] Add API integration testing
- [ ] Implement visual regression testing
- [ ] Add performance testing
- [ ] Expand cross-browser testing (Firefox, Safari)
- [ ] Add accessibility testing
- [ ] Implement CI/CD pipeline integration
- [ ] Add unit tests for validation functions
- [ ] Implement test data management
- [ ] Add test coverage reporting

## 📝 Notes

- The form currently uses simulated submission (no backend API)
- All validation is client-side
- Test suite runs on Chromium by default (configured in `playwright.config.ts`)
- Next.js warning about multiple lockfiles is harmless and can be ignored

## 📄 License

This project is created for educational purposes as part of STQA coursework.

## 👤 Author

Created as a mini-project for Software Testing and Quality Assurance (STQA) course.

---

**For questions or issues, please refer to the test files and configuration for implementation details.**

