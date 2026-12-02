import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { EligibilityPage } from "../pages/CheckEligibilityPage";
import { CustomizedLoanOfferPage } from "../pages/CustomizedLoanOfferPage";
import { eligibilityPageData } from "../test-data/eligibilityPageData";

function formatDateOfBirth(dateOfBirth: string): string {
  if (!/^\d{8}$/.test(dateOfBirth)) {
    throw new Error("Eligibility DOB must use the DDMMYYYY format.");
  }

  return `${dateOfBirth.slice(0, 2)}/${dateOfBirth.slice(2, 4)}/${dateOfBirth.slice(4)}`;
}

test.describe("Customer eligibility offer", () => {
  test("eligible customer from the data file sees a customized loan offer", async ({
    page,
  }) => {
    await page.goto("/?email=hawannaparth96@gmail.com&secret=qa");

    const loginPage = new LoginPage(page);
    const eligibilityPage = new EligibilityPage(page);
    const loanOfferPage = new CustomizedLoanOfferPage(page);

    await loginPage.enterMobileNumber("9876543210");
    await loginPage.getOtp();
    await loginPage.enterOtp("123456");
    await loginPage.verifyOtp();
    await expect(eligibilityPage.heading).toBeVisible();

    await eligibilityPage.enterPanId(eligibilityPageData.panId);
    await eligibilityPage.enterDateOfBirth(
      formatDateOfBirth(eligibilityPageData.dateOfBirth),
    );
    await eligibilityPage.selectEmpType(eligibilityPageData.empType);
    await eligibilityPage.selectGender(eligibilityPageData.gender);
    await eligibilityPage.selectCommunicationPreference(
      eligibilityPageData.preferredCommunication,
    );
    await eligibilityPage.enterWhatsAppNumber(eligibilityPageData.whatsappNumber);
    await eligibilityPage.checkEligibility();

    await expect(loanOfferPage.heading).toBeVisible();
  });
});
