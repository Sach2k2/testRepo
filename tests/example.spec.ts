import { test, expect } from "@playwright/test";
import path from "path";
import fs from "fs";

function sortSal(salValues: any) {
  let numbers = [];
  for (let convSal of salValues) {
    let noDollar = convSal.replace("$", "");
    let noComma = noDollar.replace(",", "");
    let num = Number(noComma);
    numbers.push(num);
  }
  return numbers;
}

test.describe("slider", () => {
  test("slider test", async ({ page }) => {
    await page.goto("https://finflowloans.ai.studio/");
    await page.getByTestId("portal-launch-lab-btn").click();
    await page.getByTestId("nav-section-08-btn").click();

    const downLoadCsvButton = page.getByTestId("download-csv-btn");
    // const sliderValue = page.locator('[data-testid="slider-value"]');
    const [download] = await Promise.all([
      page.waitForEvent("download"),
      downLoadCsvButton.click(),
    ]);

    const downloadPath = path.join(
      __dirname,
      await download.suggestedFilename(),
    );
    await download.saveAs(downloadPath);

    const csvContent = fs.readFileSync(downloadPath, "utf-8");
    const csvRows = csvContent
      .trim()
      .split("\n")
      .map((row) =>
        row.split(",").map((cell) => cell.replace(/^"|"$/g, "").trim()),
      );

    csvRows.shift(); // Remove the header row

    

    let uiData: any[] = [];
    let hasNextPage = true;
    while (hasNextPage) {
      const uiRows = page.getByTestId("table-body").locator("tr");
      const uiRowCount = await uiRows.count();
      for (let i = 0; i < uiRowCount; i++) {
        // const row = uiRows.nth(i);
        // const cells = await row.locator("td").allTextContents();
        // uiData.push(cells.map((cell) => cell.trim()));
        const name = await uiRows.nth(i).locator("td").nth(0).innerText();
        const dept = await uiRows.nth(i).locator("td").nth(1).innerText();
        const role = await uiRows.nth(i).locator("td").nth(2).innerText();
        const salary = await uiRows.nth(i).locator("td").nth(3).innerText();
        const salaryValue = salary.replace(/[^0-9]/g, ""); // Remove non-numeric characters
        uiData.push([name.trim(), dept.trim(), role.trim(), salaryValue.trim()]);
      }
      const nextButton = page.getByTestId("page-next");
      if (await nextButton.isEnabled()) {
        await nextButton.click();
        await page.waitForTimeout(1000); // Wait for the next page to load
      } else {
        hasNextPage = false;
      }
    }

    console.log("CSV Data:", csvRows);
    console.log("UI Data:", uiData);

    await expect(uiData).toEqual(csvRows);
  });
});

// test.describe('Alerts', () => {
//   test.describe.configure({ retries: 7 }); // Set retries for this describe block
//   test('Handle Alert', async ({ page }) => {
//     await page.goto('https://finflowloans.ai.studio/');
//     await page.getByTestId('portal-launch-lab-btn').click();
//     await page.getByTestId('nav-section-25-btn').click();

//     await page.getByTestId('btn-very-flaky').click();

//     await expect(page.getByTestId('flaky-result')).toContainText('SUCCESS');

//   })
// })

// test('Multi Select Dropdown', async ({ page }) => {
//     await page.getByTestId('select-multi').selectOption(['JavaScript', 'Java']);
//     await page.waitForTimeout(2000);
//     await expect(page.getByTestId('select-multi')).toHaveValues(['java', 'js']);
//   });

// test('Searchable Dropdown', async ({ page }) => {
//   await page.getByTestId('btn-load-options').click();
//   await page.getByTestId('select-dynamic').selectOption('Chrome');
//   await page.waitForTimeout(2000);
// });

// });

// test('has title with dynamic waits', async ({ page }) => {
//   await page.goto('https://google.com');
//   await page.waitForLoadState ('load');

//   await page.goto('https://playwright.dev');
//   await page.waitForURL('https://playwright.dev');

//   await page.reload();
//   await page.waitForLoadState('networkidle');

//   await page.goBack();
//   await page.waitForURL(/google\.com/);

//   await page.goForward();
//   await page.waitForSelector('text=Get started');

//   const url = page.url();
//   console.log("Current URL after navigation:", url);
//   await page.waitForTimeout(2000);

//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });
