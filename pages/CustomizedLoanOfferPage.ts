import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class CustomizedLoanOfferPage extends BasePage {
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole("heading", {
      name: "Customized Loan Offer 🎉",
    });
  }
}
