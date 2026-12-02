import { Locator, Page } from "@playwright/test";
import { Logger } from '../utils/Logger';

export class BasePage {
    readonly page: Page;
    constructor(page: Page) {
        this.page = page;
    }

    async enterText(locator: Locator, text: string) {
        Logger.debug(`Filling element: ${locator}`);
        try {
            await locator.fill(text);
            Logger.info('Text entered successfully');
        } catch (error) {
            Logger.error(`Error filling element: ${locator}. Error: ${error}`);
            throw error;
        }
    }

    async clickButton(locator: Locator) {
        Logger.debug(`Clicking button: ${locator}`);
        try {
            await locator.click();
            Logger.info('Button clicked successfully');
        } catch (error) {
            Logger.error(`Error clicking button: ${locator}. Error: ${error}`);
            throw error;
        }
    }

    async selectOption(locator: Locator, option: string) {
        Logger.debug(`Selecting option: ${option}`);
        try {
            await locator.selectOption(option);
            Logger.info('Option selected successfully');
        } catch (error) {
            Logger.error(`Error selecting option: ${option}. Error: ${error}`);
            throw error;
        }
    }

    async checkCheckbox(locator: Locator) {
        Logger.debug(`Checking checkbox: ${locator}`);
        try {
            await locator.check();
            Logger.info('Checkbox checked successfully');
        } catch (error) {
            Logger.error(`Error checking checkbox: ${locator}. Error: ${error}`);
            throw error;
        }
    }

    async uncheckCheckbox(locator: Locator) {
        Logger.info('Unchecking checkbox');
        await locator.uncheck();
        Logger.info('Checkbox unchecked successfully');
    }

    async getValue(locator: Locator) {
        return await locator.inputValue();
    }

    async getText(locator: Locator) {
        return await locator.textContent();
    }

    async selectDateFromCalendar(calendarIcon: Locator, dob: string) {
        const [day, month, year] = dob.split('/');
        await calendarIcon.click();
        await this.page.selectOption('select[aria-label="Select Month"]', { value: month });
        await this.page.selectOption('select[aria-label="Select Year"]', { value: year });
        await this.page.click(`calendar-day--${day}`);
    }

    async isElementVisible(locator: Locator) {
        return await locator.isVisible();
    }

    async isElementEnabled(locator: Locator) {
        return await locator.isEnabled();
    }

    async isElementChecked(locator: Locator) {
        return await locator.isChecked();
    }

    async isElementDisabled(locator: Locator) {
        return await locator.isDisabled();
    }

    async isElementHidden(locator: Locator) {
        return await locator.isHidden();
    }

    async isElementAttached(locator: Locator) {
        return await locator.evaluate((element) => element.isConnected);
    }

    async isElementDetached(locator: Locator) {
        return !(await locator.evaluate((element) => element.isConnected));
    }

    async isElementStable(locator: Locator) {
        const previous = await locator.boundingBox();
        await this.page.waitForTimeout(100); // Wait for a short duration
        const current = await locator.boundingBox();
        return (
            previous?.x === current?.x &&
            previous?.y === current?.y &&
            previous?.width === current?.width &&
            previous?.height === current?.height
        );
    }

    async isElementEditable(locator: Locator) {
        return await locator.evaluate((element) => {
            const field = element as HTMLInputElement | HTMLTextAreaElement;
            return !field.disabled && !field.readOnly &&
                ((element as HTMLElement).isContentEditable || 'value' in field);
        });
    }

    async waitForElement(locator: Locator) {
        await locator.waitFor({ state: 'visible' });
    }

    async waitForTimeout(milliseconds: number) {
        await this.page.waitForTimeout(milliseconds);
    }

    async waitForNavigation() {
        await this.page.waitForNavigation();
    }

    async waitForURL(url: string | RegExp) {
        await this.page.waitForURL(url);
    }

    async waitForLoadState(state: 'load' | 'domcontentloaded' | 'networkidle') {
        await this.page.waitForLoadState(state);
    }

    async goBack() {
        await this.page.goBack();
    }

    async goForward() {
        await this.page.goForward();
    }
    
    async reloadPage() {
        await this.page.reload();
    }

    async getCurrentURL() {
        return this.page.url();
    }

    async getPageTitle() {
        return this.page.title();
    }
    async waitForSelector(selector: string) {
        await this.page.waitForSelector(selector);
    }

    async waitForText(text: string) {
        await this.page.waitForSelector(`text=${text}`);
    }

    async waitForElementToBeVisible(locator: Locator) {
        await locator.waitFor({ state: 'visible' });
    }

    async waitForElementToBeHidden(locator: Locator) {
        await locator.waitFor({ state: 'hidden' });
    }

    async waitForElementToBeEnabled(locator: Locator) {
        await locator.waitFor();
        await locator.isEnabled();
    }

    async waitForElementToBeDisabled(locator: Locator) {
        await locator.waitFor();
        await locator.isDisabled();
    }

    async waitForElementToBeAttached(locator: Locator) {
        await locator.waitFor({ state: 'attached' });
    }

    async waitForElementToBeDetached(locator: Locator) {
        await locator.waitFor({ state: 'detached' });
    }

    async waitForElementToBeStable(locator: Locator) {
        await locator.waitFor({ state: 'visible' });
        await locator.evaluate(async (element) => {
            let previous = element.getBoundingClientRect();

            for (let attempt = 0; attempt < 10; attempt++) {
                await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
                const current = element.getBoundingClientRect();

                if (
                    current.x === previous.x &&
                    current.y === previous.y &&
                    current.width === previous.width &&
                    current.height === previous.height
                ) {
                    return;
                }

                previous = current;
            }
        });
    }

    async waitForElementToBeEditable(locator: Locator) {
        await locator.waitFor({ state: 'visible' });
        await locator.evaluate(async (element) => {
            const isEditable = () => {
                const field = element as HTMLInputElement | HTMLTextAreaElement;
                return !field.disabled && !field.readOnly &&
                    ((element as HTMLElement).isContentEditable || 'value' in field);
            };

            while (!isEditable()) {
                await new Promise<void>((resolve) => setTimeout(resolve, 50));
            }
        });
    }

    async waitForElementToBeChecked(locator: Locator) {
        await locator.waitFor({ state: 'visible' });
        await locator.waitForFunction((element) =>
            (element as HTMLInputElement).checked
        );
    }

    async waitForElementToBeUnchecked(locator: Locator) {
        await locator.waitFor({ state: 'visible' });
        await locator.waitForFunction((element) =>
            !(element as HTMLInputElement).checked
        );
    }

    async waitForElementToBeFocused(locator: Locator) {
        await locator.evaluate(async (element) => {
            while (document.activeElement !== element) {
                await new Promise<void>((resolve) => setTimeout(resolve, 50));
            }
        });
    }

    async waitForElementToBeBlurred(locator: Locator) {
        await locator.evaluate(async (element) => {
            while (document.activeElement === element) {
                await new Promise<void>((resolve) => setTimeout(resolve, 50));
            }
        });
    }

    async waitForElementToBeSelected(locator: Locator) {
        await locator.waitForFunction((element) =>
            (element as HTMLOptionElement).selected
        );
    }

    async waitForElementToBeUnselected(locator: Locator) {
        await locator.waitForFunction((element) =>
            !(element as HTMLOptionElement).selected
        );
    }

    async waitForElementToBeVisibleInViewport(locator: Locator) {
        await locator.waitFor({ state: 'visible' });
        await locator.evaluate((element) => {
            const rect = element.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        });
    }

    
}