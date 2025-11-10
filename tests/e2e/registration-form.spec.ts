import { test, expect, type Page } from "@playwright/test"

const fillValidForm = async (page: Page) => {
  await page.getByTestId("firstName-input").fill("Alice")
  await page.getByTestId("lastName-input").fill("Johnson")
  await page.getByTestId("email-input").fill("alice.johnson@example.com")
  await page.getByTestId("phoneNumber-input").fill("+1 202-555-0133")
  await page.getByTestId("dateOfBirth-input").fill("1995-07-15")
  await page.getByTestId("gender-select").selectOption("female")
  await page.getByTestId("country-select").selectOption("us")
  await page.getByTestId("password-input").fill("ValidPass!1")
  await page.getByTestId("confirmPassword-input").fill("ValidPass!1")
  await page.getByTestId("agreeToTerms-checkbox").check()
  await page.getByTestId("agreeToNewsletter-checkbox").check()
}

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})

test("shows validation errors when submitting empty form", async ({ page }) => {
  await page.getByTestId("submit-button").click()

  await expect(page.locator("#firstName-error")).toContainText("First name is required")
  await expect(page.locator("#lastName-error")).toContainText("Last name is required")
  await expect(page.locator("#email-error")).toContainText("Email is required")
  await expect(page.locator("#phoneNumber-error")).toContainText("Phone number is required")
  await expect(page.locator("#dateOfBirth-error")).toContainText("Date of birth is required")
  await expect(page.locator("#gender-error")).toContainText("Please select a gender")
  await expect(page.locator("#country-error")).toContainText("Please select a country")
  await expect(page.locator("#password-error")).toContainText("Password is required")
  await expect(page.locator("#confirmPassword-error")).toContainText("Please confirm your password")
  await expect(page.locator("#agreeToTerms-error")).toContainText("You must agree to the terms and conditions")
})

test("validates incorrect input data and clears errors after corrections", async ({ page }) => {
  await page.getByTestId("firstName-input").fill("A")
  await page.getByTestId("lastName-input").fill("J1")
  await page.getByTestId("email-input").fill("alice-at-example")
  await page.getByTestId("phoneNumber-input").fill("123")
  await page.getByTestId("dateOfBirth-input").fill("2015-01-01")
  await page.getByTestId("gender-select").selectOption("female")
  await page.getByTestId("country-select").selectOption("us")
  await page.getByTestId("password-input").fill("weak")
  await page.getByTestId("confirmPassword-input").fill("different")
  await page.getByTestId("agreeToTerms-checkbox").check()

  await page.getByTestId("submit-button").click()

  await expect(page.locator("#firstName-error")).toContainText("First name must be at least 2 characters")
  await expect(page.locator("#lastName-error")).toContainText("Last name can only contain letters, spaces, hyphens, and apostrophes")
  await expect(page.locator("#email-error")).toContainText("Please enter a valid email address")
  await expect(page.locator("#phoneNumber-error")).toContainText("Please enter a valid phone number (at least 10 digits)")
  await expect(page.locator("#dateOfBirth-error")).toContainText("You must be at least 18 years old")
  await expect(page.locator("#password-error")).toContainText("Password must be at least 8 characters")
  await expect(page.locator("#confirmPassword-error")).toContainText("Passwords do not match")

  // Fix entries to ensure errors clear
  await fillValidForm(page)
  await page.getByTestId("submit-button").click()

  await expect(page.locator("#firstName-error")).toHaveCount(0)
  await expect(page.locator("#confirmPassword-error")).toHaveCount(0)
})

test("submits successfully with valid data and resets the form", async ({ page }) => {
  await fillValidForm(page)

  const submitButton = page.getByTestId("submit-button")
  await submitButton.click()

  await expect(submitButton).toHaveText("Submitting...")
  const successMessage = page.getByTestId("submission-success-message")
  await expect(successMessage).toBeVisible()
  await expect(successMessage).toContainText("Registration Successful!")
  await expect(successMessage).toContainText("Alice Johnson")
  await expect(successMessage).toContainText("alice.johnson@example.com")

  await expect(page.getByTestId("firstName-input")).toHaveValue("")
  await expect(page.getByTestId("agreeToTerms-checkbox")).not.toBeChecked()
})


