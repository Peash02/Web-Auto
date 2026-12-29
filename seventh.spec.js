
const { test, expect } = require('@playwright/test');

test('Dynamic Dropdown Menu Automation', async ({ page }) => {

    // Step 1: Open the webpage
    await page.goto('https://demoqa.com/select-menu');

    console.log('Dropdown page opened successfully');

    // Step 2: Select an option from the first dropdown
    await page.locator('#withOptGroup').click();

    await page.getByText('Group 1, option 1', { exact: true }).click();

    console.log('First dropdown option selected');

    // Step 3: Verify selected option
    await expect(
        page.locator('#withOptGroup')
    ).toContainText('Group 1, option 1');

    console.log('First dropdown selection verified');

    // Step 4: Select an option from the second dropdown
    await page.locator('#selectOne').click();

    await page.getByText('Dr.', { exact: true }).click();

    console.log('Second dropdown option selected');

    // Step 5: Verify the second dropdown
    await expect(
        page.locator('#selectOne')
    ).toContainText('Dr.');

    console.log('Second dropdown selection verified');

    // Step 6: Verify the dependent form element
    await page.locator('#oldSelectMenu').selectOption('4');

    await expect(
        page.locator('#oldSelectMenu')
    ).toHaveValue('4');

    console.log('Dependent dropdown value updated successfully');

    console.log('Dynamic Dropdown Test Completed Successfully');

});
