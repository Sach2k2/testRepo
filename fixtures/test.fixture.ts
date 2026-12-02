import { test as base, expect } from '@playwright/test';
import * as allure from 'allure-js-commons';
import fs from 'fs';
import path from 'path';

import { Logger } from '../utils/Logger';
import { LoginPage } from '../pages/LoginPage';
import { EligibilityPage } from '../pages/CheckEligibilityPage';
import { CustomizedLoanOfferPage } from '../pages/CustomizedLoanOfferPage';

type CustomFixtures = {
  loginPage: LoginPage;
  eligibilityPage: EligibilityPage;
};

export const test = base.extend<CustomFixtures>({
  page: async ({ page }, use, testInfo) => {
    await use(page);

    const testFailed = testInfo.status !== testInfo.expectedStatus;

    if (testFailed) {
      Logger.error(`Test failed: ${testInfo.title}`);

      try {
        const screenshot = await page.screenshot({
          fullPage: true,
        });

        await allure.attachment(
          'Failure Screenshot',
          screenshot,
          'image/png'
        );

        Logger.info('Failure screenshot attached to Allure');
      } catch (error) {
        Logger.error('Unable to capture failure screenshot', error);
      }
    }

    try {
      const logPath = path.resolve(process.cwd(), 'logs/automation.log');

      if (fs.existsSync(logPath)) {
        await allure.attachment(
          'Automation Execution Logs',
          fs.readFileSync(logPath),
          'text/plain'
        );

        Logger.info('Execution logs attached to Allure');
      }
    } catch (error) {
      Logger.error('Unable to attach execution logs', error);
    }
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  eligibilityPage: async ({ page }, use) => {
    await use(new EligibilityPage(page));
  },
});

export { expect };




// import {
//     test as base,
//     expect
// } from '@playwright/test';

// import * as allure from 'allure-js-commons';
// import fs from 'fs';
// import path from 'path';

// import { Logger } from '../utils/Logger';

// export const test = base.extend({

//     page: async ({ page }, use, testInfo) => {

//         // Execute the actual test
//         await use(page);

//         // This section runs after the test
//         const testFailed =
//             testInfo.status !== testInfo.expectedStatus;

//         if (testFailed) {

//             Logger.error(
//                 `Test failed: ${testInfo.title}`
//             );

//             // Capture screenshot
//             try {
//                 const screenshot = await page.screenshot({
//                     fullPage: true
//                 });

//                 await allure.attachment(
//                     'Failure Screenshot',
//                     screenshot,
//                     'image/png'
//                 );

//                 Logger.info(
//                     'Failure screenshot attached to Allure'
//                 );

//             } catch (error) {
//                 Logger.error(
//                     'Unable to capture failure screenshot',
//                     error
//                 );
//             }
//         }

//         // Attach execution log
//         try {
//             const logPath = path.resolve(
//                 process.cwd(),
//                 'logs/automation.log'
//             );

//             if (fs.existsSync(logPath)) {

//                 await allure.attachment(
//                     'Automation Execution Logs',
//                     fs.readFileSync(logPath),
//                     'text/plain'
//                 );

//                 Logger.info(
//                     'Execution logs attached to Allure'
//                 );
//             }

//         } catch (error) {
//             Logger.error(
//                 'Unable to attach execution logs',
//                 error
//             );
//         }
//     }
// });

// export { expect };