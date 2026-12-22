const{test,expect} = require('@playwright/test');

test('Search and filter products',async({page}) => {

    test.setTimeout(180000);
    await page.goto('https://automationexercise.com/',{
        waitUntil:'domcontentloaded',
        timeout:60000
    });
    console.log('Webiste Opened.');
    await page.waitForTimeout(4000);

    await page.locator('a[href="/products"]').click();
    await expect(page).toHaveURL(/products/);
    console.log('Products Page opened.');
    await page.waitForTimeout(4000);

    await page.locator('#search_product').fill('Blue Top');
    await page.waitForTimeout(3000);
    await page.locator('#submit_search').click();
    console.log('Searching for Blue top.');
    await page.waitForTimeout(5000);

    const products = page.locator('.productinfo');
    await expect(products.first()).toBeVisible();
    const productNames = await page.locator('.productinfo p').allInnerTexts();
    console.log("Search Resuults");
    for (const name of productNames){
        console.log(name);
    }
    await page.waitForTimeout(4000);

    await page.locator('a[href = "/brand_products/Polo"]').click();
    await expect(page).toHaveURL(/brand_products\/Polo/);
    console.log("Polo Brand filter Applied");
    await page.waitForTimeout(5000);

    await expect(page.locator('.title')).toContainText('Brand');
    const brandProducts = page.locator('.productinfo');
    await expect(brandProducts.first()).toBeVisible();
    console.log('Brand Filetered Products Dispalyed.');

    const priceRange = {min:0,max:1000};
    const prices = await page.locator('.productinfo h2').allInnerTexts();
    console.log('Checking Product Prices.');
    let matchingProducts = 0;
    for(const priceText of prices){
        const price = Number(priceText.replace(/[^\d.]/g,''));
        if (price >= priceRange.min && price <= priceRange.max){
            matchingProducts++;
            console.log('Matching price:' + priceText);
        }
    }
    expect(matchingProducts).toBeGreaterThan(0);
    await page.waitForTimeout(4000);

    console.log('Price Range Verification completeted.');

    console.log('---------------------------');
    console.log('TEST COMPLETED SUCCESSFULLY');
    console.log('---------------------------');
});