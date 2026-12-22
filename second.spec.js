
const { test, expect } = require('@playwright/test');

test('Form Autofill', async ({ page }) => {

    test.setTimeout(120000);

    // Open Website
    await page.goto('https://demoqa.com/automation-practice-form');

    console.log('Form Opened.');

    // First Name
    await page.locator('#firstName').fill('Dusya');
    console.log('First name entered.');

    // Last Name
    await page.locator('#lastName').fill('Gowda');
    console.log('Last name entered.');

    // Email
    await page.locator('#userEmail').fill('dusya@example.com');
    console.log('Email entered.');

    // Gender
    await page.locator('label[for="gender-radio-3"]').click();
    console.log('Gender Selected.');

    // Mobile Number
    await page.locator('#userNumber').fill('9876543210');
    console.log('Mobile number entered.');

    // Date of Birth
    await page.locator('#dateOfBirthInput').fill('17 Mar 2006');
    await page.locator('#dateOfBirthInput').press('Enter');
    console.log('Date of Birth entered.');

    // Subjects
    await page.locator('#subjectsInput').fill('Biology');
    await page.locator('#subjectsInput').press('Enter');
    console.log('Subject Selected.');

    // Hobbies - Reading
    await page.locator('label[for="hobbies-checkbox-2"]').click();

    await expect(
        page.locator('#hobbies-checkbox-2')
    ).toBeChecked();

    console.log('Reading Hobby Selected.');

    // Picture Upload
    await page.locator('#uploadPicture').setInputFiles(
        'C:/Users/BCA/Downloads/image2.jpg'
    );

    console.log('Picture Uploaded.');

    // Current Address
    await page.locator('#currentAddress').fill(
        'Mangaluru, Karnataka, India'
    );

    console.log('Current Address Entered.');

    // State
    await page.locator('#state').click();
    await page.getByText('NCR', { exact: true }).click();

    console.log('State Selected.');

    // City
    await page.locator('#city').click();
    await page.getByText('Delhi', { exact: true }).click();

    console.log('City Selected.');

    // Verify Gender
    await expect(
        page.locator('#gender-radio-3')
    ).toBeChecked();

    // Verify Mobile Number
    await expect(page.locator('#userNumber'))
        .toHaveValue('9876543210');

    // Submit Form
    await page.locator('#submit').click();

    console.log('Form Submitted.');

    // Verify Successful Submission
    await expect(
        page.locator('#example-modal-sizes-title-lg')
    ).toHaveText('Thanks for submitting the form');

    console.log('Form Submitted Successfully.');

    await page.waitForTimeout(3000);

    console.log('-------------------------------');
    console.log('TEST COMPLETED SUCCESSFULLY');
    console.log('-------------------------------');

});
