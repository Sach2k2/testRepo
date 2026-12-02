import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {
  readonly mobileNumberInput: Locator;
  readonly getOTPButton: Locator;
  readonly enterOTPInput: Locator;
  readonly verifyOTPButton: Locator;

  constructor(page: Page) {
    super(page);
    this.mobileNumberInput = page.getByTestId("mobile-input");
    this.getOTPButton = page.getByTestId("get-otp-btn");
    this.enterOTPInput = page.getByTestId("otp-input");
    this.verifyOTPButton = page.getByTestId("verify-otp-btn");
  }

  async enterMobileNumber(mobileNumber: string) {
    await this.enterText(this.mobileNumberInput, mobileNumber);
  }

  async getOtp() {
    await this.clickButton(this.getOTPButton);
  }

  async enterOtp(otp: string) {
    await this.enterText(this.enterOTPInput, otp);
  }

  async verifyOtp() {
    await this.clickButton(this.verifyOTPButton);
  }
}
