const { test, expect } = require('@playwright/test');

test('Add product to cart and proceed to checkout', async ({ page }) => {

    await page.goto('https://www.automationexercise.com/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

    console.log('Step 1: Website opened successfully');

    await page.waitForTimeout(4000);

    await page.locator('a[href="/products"]').click();

    await expect(page).toHaveURL(/products/);

    console.log('Step 2: Products page opened');

    await page.waitForTimeout(4000);

    await page.locator('.productinfo').first().locator('a.add-to-cart').click();

    await page.waitForTimeout(3000);

    await page.locator('button.close-modal').click();

    console.log('Step 3: Product added to cart');

    await page.waitForTimeout(3000);

    // Corrected locator
    await page.getByRole('link', {
        name: 'View Cart',
        exact: true
    }).click();

    await expect(page).toHaveURL(/view_cart/);

    console.log('Step 4: Cart page opened');

    await page.waitForTimeout(4000);

    const cartProduct = page.locator('#cart_info_table tbody tr');

    await expect(cartProduct.first()).toBeVisible();

    await expect(cartProduct.first().locator('.cart_description')).toBeVisible();

    console.log('Step 5: Product details verified');

    await page.waitForTimeout(3000);

    await page.locator('.btn.btn-default.check_out').click();

    await page.waitForTimeout(4000);

    await expect(page).toHaveURL(/checkout/);

    await expect(page.locator('.breadcrumb')).toContainText('Checkout');

    console.log('Step 6: Checkout page loaded successfully');

    console.log('----------------------------------------');
    console.log('TEST COMPLETED SUCCESSFULLY');
    console.log('----------------------------------------');

});