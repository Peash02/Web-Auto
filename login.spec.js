const{test,expect} = require('@playwright/test');

test('Login Automation', async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login');
    console.log('Login page opened.');

    await page.locator('#username').fill('tomsmith');
    console.log('Username entered');

    await page.locator('#password').fill('SuperSecretPassword!');
    console.log('Password Entered.');

    await page.locator('button[type="submit"]').click();
    console.log('Login button clicked.');

    await expect(page.locator('#flash')).toContainText('You logged into a secure area!');
    console.log('Sucess Message verified.');

    await expect(page.locator('a[href="/logout"]')).toBeVisible();
    console.log('Logout button verified.');
    console.log('Login Automation Completed Successfully!');
});

//npx.cmd playwright test tests/login.spec.js --project=chromium --headed

//To setup
//npm init playwright@latest
//npx.cmd playwright test
