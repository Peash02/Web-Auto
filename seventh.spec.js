
const { test, expect } = require('@playwright/test');

test('Dynamic Dropdown Menu Automation', async ({ page }) => {


    await page.goto('https://demoqa.com/select-menu');
    console.log('Dropdown page opened successfully');


    await page.locator('#withOptGroup').click();
    await page.getByText('Group 1, option 1', { exact: true }).click();
    console.log('First dropdown option selected');

    await expect(
        page.locator('#withOptGroup')
    ).toContainText('Group 1, option 1');
    console.log('First dropdown selection verified');


    await page.locator('#selectOne').click();
    await page.getByText('Dr.', { exact: true }).click();
    console.log('Second dropdown option selected');


    await expect(
        page.locator('#selectOne')
    ).toContainText('Dr.');
    console.log('Second dropdown selection verified');


    await page.locator('#oldSelectMenu').selectOption('4');
    await expect(
        page.locator('#oldSelectMenu')
    ).toHaveValue('4');
    console.log('Dependent dropdown value updated successfully');
    console.log('Dynamic Dropdown Test Completed Successfully');
});
