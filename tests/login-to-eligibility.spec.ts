import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { EligibilityPage } from "../pages/CheckEligibilityPage";

const appUrl =
  "https://finflowloans.ai.studio/?email=hawannaparth96@gmail.com&secret=qa";
const mobileNumber = "9876543210";
const otp = "123456";

test.describe("Customer login", () => {
  test("valid OTP opens Check Eligibility page", async ({ page }) => {
    await page.goto(appUrl);

    const loginPage = new LoginPage(page);
    const eligibilityPage = new EligibilityPage(page);

    await loginPage.enterMobileNumber(mobileNumber);
    await loginPage.getOtp();
    await loginPage.enterOtp(otp);
    await loginPage.verifyOtp();

    await expect(eligibilityPage.heading).toBeVisible();
  });
});
