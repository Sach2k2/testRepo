import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

type GenderOption = "Male" | "Female" | "Other";
type CommunicationPreference = "Email" | "WhatsApp" | "SMS" | "Call";

export class EligibilityPage extends BasePage {
  readonly page: Page;
  readonly panNumberInput: Locator;
  readonly dateOfBirthInput: Locator;
  readonly selectEmpTypeButton: Locator;
  readonly enterWhatsAppNumberInput: Locator;
  readonly checkEligibilityButton: Locator;
  readonly calendarIcon: Locator;
  readonly heading: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.panNumberInput = page.getByTestId("pan-input");
    this.dateOfBirthInput = page.getByPlaceholder("DD/MM/YYYY");
    this.selectEmpTypeButton = page.locator("#employment-type-dropdown");
    this.enterWhatsAppNumberInput = page.locator("#whatsapp-contact-input");
    this.checkEligibilityButton = page.getByTestId("check-eligibility-btn");
    this.calendarIcon = page.getByTestId("calendar-icon");
    this.heading = page.getByRole("heading", { name: "Check Eligibility" });
  }

  async enterPanId(panId: string) {
    // await this.panNumberInput.fill(panId);
    await this.enterText(this.panNumberInput, panId); //calling function from BasePage
  }

  async enterDateOfBirth(dob: string) {
    // await this.dateOfBirthInput.fill(dob);
    await this.enterText(this.dateOfBirthInput, dob);
  }

  async selectEmpType(option: string) {
    // await this.selectEmpTypeButton.selectOption('Salaried');
    await this.selectOption(this.selectEmpTypeButton, option);
  }

  async selectGender(gender: GenderOption = "Male") {
    const genderInput = this.page.getByTestId(
      `gender-${gender.toLowerCase()}`,
    );
    await genderInput.check();
  }

  async selectCommunicationPreference(
    preference: CommunicationPreference,
  ) {
    const preferenceInput = this.page.getByTestId(
      `comm-pref-${preference.toLowerCase()}`,
    );
    await this.checkCheckbox(preferenceInput);
  }

  async selectWhatsApp() {
    await this.selectCommunicationPreference("WhatsApp");
  }

  async enterWhatsAppNumber(whatsAppNumber: string) {
    // await this.enterWhatsAppNumberInput.fill(whatsAppNumber);
    await this.enterText(this.enterWhatsAppNumberInput, whatsAppNumber);
  }

  async checkEligibility() {
    // await this.checkEligibilityButton.click();
    await this.clickButton(this.checkEligibilityButton);
  }

  async selectDate(dob: string) {
    await this.selectDateFromCalendar(this.calendarIcon, dob);
  }
}
