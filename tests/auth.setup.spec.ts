
import { test, expect } from "../fixtures/test.fixture";
import path from "path";
import fs from "fs";

const authFile = path.resolve(
  process.cwd(),
  "playwright/.auth/customer-a.json",
);

test("Login and save authentication state", async ({ page, loginPage }) => {
  await page.goto("/?email=hawannaparth96@gmail.com&secret=qa");

  console.log("Post-login URL:", page.url());

  await loginPage.enterMobileNumber(process.env.MOBILE_NUMBER!);
  await loginPage.getOtp();
  await loginPage.enterOtp(process.env.OTP!);
  await loginPage.verifyOtp();

  console.log(
    "Cookie names:",
    (await page.context().cookies()).map((cookie) => cookie.name),
  );
  console.log(
    "Local Storage keys:",
    await page.evaluate(() => Object.keys(localStorage)),
  );
  console.log(
    "Session Storage keys:",
    await page.evaluate(() => Object.keys(sessionStorage)),
  );

  fs.mkdirSync(path.dirname(authFile), { recursive: true });

  await page.context().storageState({
    path: authFile,
  });
});



// import { test, expect } from "@playwright/test";
// import { LoginPage } from "../pages/LoginPage";
// import path from "path";
// import fs from "fs";

// const authFile = path.resolve(
//   process.cwd(),
//   "playwright/.auth/customer-a.json",
// );

// test("Login and save authentication state", async ({ page }) => {
//   await page.goto("/?email=hawannaparth96@gmail.com&secret=qa");

//   console.log("Post-login URL:", page.url());

//   let loginPage: LoginPage;
//   loginPage = new LoginPage(page);
//   await loginPage.enterMobileNumber(process.env.MOBILE_NUMBER!); //calling function
//   await loginPage.getOtp();
//   await loginPage.enterOtp(process.env.OTP!);
//   await loginPage.verifyOtp();

//   console.log(
//     "Cookie names:",
//     (await page.context().cookies()).map((cookie) => cookie.name),
//   );

//   console.log(
//     "Local Storage keys:",
//     await page.evaluate(() => Object.keys(localStorage)),
//   );

//   console.log(
//     "Session Storage keys:",
//     await page.evaluate(() => Object.keys(sessionStorage)),
//   );

//   fs.mkdirSync(path.dirname(authFile), { recursive: true });

//   // Save cookies and local storage
//   await page.context().storageState({
//     path: authFile,
//   });
// });
