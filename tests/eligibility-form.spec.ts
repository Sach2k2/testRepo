import { test, expect, type Page } from '@playwright/test';

const BASE_URL = 'https://finflowloans.ai.studio/?email=hawannaparth96@gmail.com&secret=qa';

async function openEligibilityForm(page: Page) {
  await page.goto(BASE_URL);
  // 1. Enter a valid mobile number to start the login flow
  await page.getByTestId('mobile-input').fill('9876543210');
  // 2. Click Get OTP to request the verification code
  await page.getByTestId('get-otp-btn').click();
  // 3. Enter the OTP required for the QA session
  await page.getByTestId('otp-input').fill('123456');
  // 4. Verify the OTP and open the eligibility form
  await page.getByTestId('verify-otp-btn').click();
  // 5. Confirm the eligibility form is loaded
  await expect(page.getByRole('heading', { name: 'Check Eligibility' })).toBeVisible();
}

async function fillValidEligibility(page: Page) {
  // 1. Enter a valid PAN for the salaried customer profile
  await page.getByTestId('pan-input').fill('ABCDE1234F');
  // 2. Enter a valid date of birth in DD/MM/YYYY format
  await page.getByTestId('dob-input').fill('15/06/1990');
  // 3. Select salaried employment type
  await page.getByTestId('employment-type-dropdown').selectOption('Salaried');
  // 4. Select a gender option
  await page.getByTestId('gender-male').check();
}

test.describe('Customer eligibility form', () => {
  test('valid salaried customer scenario', async ({ page }) => {
    // 1. Start from a valid QA-authenticated session
    await openEligibilityForm(page);
    // 2. Fill in the valid salaried customer data
    await fillValidEligibility(page);
    // 3. Submit the complete profile
    await page.getByTestId('check-eligibility-btn').click();
    // 4. Verify the form advances to the next step
    await expect(page.getByRole('heading', { name: 'Customized Loan Offer 🎉' })).toBeVisible();
  });

  test('missing PAN validation', async ({ page }) => {
    // 1. Start from a valid QA-authenticated session
    await openEligibilityForm(page);
    // 2. Fill the form with a valid DOB, employment type, and gender but leave PAN empty
    await page.getByTestId('dob-input').fill('15/06/1990');
    await page.getByTestId('employment-type-dropdown').selectOption('Salaried');
    await page.getByTestId('gender-male').check();
    // 3. Submit without a PAN
    await page.getByTestId('check-eligibility-btn').click();
    // 4. Verify the form blocks submission and shows a PAN validation message
    await expect(page.getByText('Please enter a valid PAN (e.g., ABCDE1234F)')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Check Eligibility' })).toBeVisible();
  });

  test('missing DOB validation', async ({ page }) => {
    // 1. Start from a valid QA-authenticated session
    await openEligibilityForm(page);
    // 2. Fill in PAN, employment type, and gender without providing a date of birth
    await page.getByTestId('pan-input').fill('ABCDE1234F');
    await page.getByTestId('employment-type-dropdown').selectOption('Salaried');
    await page.getByTestId('gender-male').check();
    // 3. Submit without DOB
    await page.getByTestId('check-eligibility-btn').click();
    // 4. Verify the form blocks submission and indicates DOB is required
    await expect(page.getByText('Please select your Date of Birth')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Check Eligibility' })).toBeVisible();
  });

  test('invalid PAN formats are rejected', async ({ page }) => {
    const invalidPanValues = ['ABCDE12345', 'ABCD1234EF', 'ABCDE12@4F'];

    for (const pan of invalidPanValues) {
      // 1. Start a fresh run for each invalid PAN value
      await openEligibilityForm(page);
      // 2. Enter otherwise valid eligibility details
      await page.getByTestId('pan-input').fill(pan);
      await page.getByTestId('dob-input').fill('15/06/1990');
      await page.getByTestId('employment-type-dropdown').selectOption('Salaried');
      await page.getByTestId('gender-male').check();
      // 3. Submit the invalid PAN
      await page.getByTestId('check-eligibility-btn').click();
      // 4. Verify the form does not advance and shows the PAN validation message
      await expect(page.getByText('Please enter a valid PAN (e.g., ABCDE1234F)')).toBeVisible();
      await expect(page.getByRole('heading', { name: 'Check Eligibility' })).toBeVisible();
    }
  });

  test('boundary date validation for DOB', async ({ page }) => {
    const validDates = ['29/02/2000'];
    const invalidDates = ['2001/02/29', '31/02/20', '31/04/1990'];

    for (const dob of validDates) {
      // 1. Start a fresh form for a valid leap-day DOB
      await openEligibilityForm(page);
      await page.getByTestId('pan-input').fill('ABCDE1234F');
      await page.getByTestId('dob-input').fill(dob);
      await page.getByTestId('employment-type-dropdown').selectOption('Salaried');
      await page.getByTestId('gender-male').check();
      // 2. Submit the valid DOB and verify the form advances
      await page.getByTestId('check-eligibility-btn').click();
      await expect(page.getByRole('heading', { name: 'Customized Loan Offer 🎉' })).toBeVisible();
    }

    for (const dob of invalidDates) {
      // 1. Start a fresh form for each invalid DOB case
      await openEligibilityForm(page);
      await page.getByTestId('pan-input').fill('ABCDE1234F');
      await page.getByTestId('dob-input').fill(dob);
      await page.getByTestId('employment-type-dropdown').selectOption('Salaried');
      await page.getByTestId('gender-male').check();
      // 2. Submit the invalid DOB and verify it is rejected
      await page.getByTestId('check-eligibility-btn').click();
      await expect(page.getByRole('heading', { name: 'Check Eligibility' })).toBeVisible();
      await expect(page.getByText(/Please .*Date|Please select your Date of Birth|Please enter a valid/)).toBeVisible();
    }
  });
});
