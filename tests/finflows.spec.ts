
import { test, expect } from "../fixtures/test.fixture";

test("To verify home page of FinFlows", async ({ page, eligibilityPage }) => {
  await page.goto("/eligibility");
  await expect(eligibilityPage.heading).toBeVisible();

  console.log("Cookies:", await page.context().cookies());

  await eligibilityPage.enterPanId("ABCDE1234F");
  await eligibilityPage.enterDateOfBirth("10061996");
  // await eligibilityPage.selectEmpType("Salaried");
  // await eligibilityPage.selectGender("Male");
  await eligibilityPage.selectWhatsApp();
  await eligibilityPage.enterWhatsAppNumber("1234567890");
});

// // import { test, expect } from "@playwright/test";
// import { test, expect } from '../fixtures/test.fixture';
// import { LoginPage } from "../pages/LoginPage";
// import { EligibilityPage } from "../pages/CheckEligibilityPage";

// test("To verify home page of FinFlows", async ({ page }) => {
//   await page.goto("/eligibility");
//   await page.waitForTimeout(1000);

//   console.log("Cookies:", await page.context().cookies());

//   let eligibilityPage: EligibilityPage;
//   eligibilityPage = new EligibilityPage(page);
//   await eligibilityPage.enterPanId("ABCDE1234F");
//   await eligibilityPage.enterDateOfBirth("10061996");
//   //await eligibilityPage.selectEmpType('Salaried');
//   //await eligibilityPage.selectGender('Male');
//   await eligibilityPage.selectWhatsApp();
//   await eligibilityPage.enterWhatsAppNumber("1234567890");
// });

// // import{test, expect} from '@playwright/test';
// // import{LoginPage} from '../pages/LoginPage';
// // import{EligibilityPage} from '../pages/CheckEligibilityPage';
// // import dotenv from 'dotenv';
// // // import { eligibilityPageData } from '../test-data/eligibilityPageData';
// // // import eligibilityPageData from '../test-data/eligibilityPageDataJson.json';
// // import * as XSLX from 'xlsx';
// // import path from 'path';

// // dotenv.config({ path: `.env.${process.env.ENVIRONMENT}` });

// // const excelFilePath = path.resolve(__dirname, '../test-data/eligibility.xlsx');
// // const workbook = XSLX.readFile(excelFilePath);
// // const sheetName = workbook.SheetNames[0];
// // const worksheet = workbook.Sheets[sheetName];
// // const eligibilityPageData: any[] = XSLX.utils.sheet_to_json(worksheet, { header: 1 });

// // test('To verify home page of FinFlows', async ({page})=>{

// //     console.log('Value of eligibilityPageData:', eligibilityPageData);

// //     console.log('Value of eligibilityPageData[0].PAN:', eligibilityPageData[1][0]);
// //     console.log('Value of eligibilityPageData[0].DOB:', eligibilityPageData[0]['DOB']);
// //     console.log('Value of eligibilityPageData[0].Employment:', eligibilityPageData[0]['Employment']);
// //     console.log('Value of eligibilityPageData[0].WhatsAppNumber:', eligibilityPageData[0]['WhatsAppNumber']);

// //     await page.goto('/?email=hawannaparth96@gmail.com&secret=qa');
// //     await page.waitForTimeout(1000);

// //     // let loginPage:LoginPage;
// //     // loginPage = new LoginPage(page);
// //     // await loginPage.enterMobileNumber(process.env.MOBILE_NUMBER!); //calling function
// //     // await loginPage.getOtp();
// //     // await loginPage.enterOtp(process.env.OTP!);
// //     // await loginPage.verifyOtp();

// //     let eligibilityPage:EligibilityPage;
// //     eligibilityPage = new EligibilityPage(page);
// //     const convToString = eligibilityPageData[1][1].toString();
// //     await eligibilityPage.enterPanId(eligibilityPageData[1][0]);
// //     await eligibilityPage.enterDateOfBirth(convToString);
// //     await eligibilityPage.selectEmpType(eligibilityPageData[1][2]);
// //     await eligibilityPage.selectGender();
// //     await eligibilityPage.selectWhatsApp();
// //     await eligibilityPage.enterWhatsAppNumber(eligibilityPageData[1][3]);
// //     await eligibilityPage.checkEligibility();

// // });
