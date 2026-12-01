import {    test, expect } from '@playwright/test';

test.describe('Sauce demo site Login Tests', () => {

    // Navigate to the login page before each test
    test.beforeEach(async ({page}) => {
        await page.goto('https://www.saucedemo.com/');
    });

    // TC_LOGIN_001: Test for successful login with valid credentials
    test('should login successfully with valid credentials', async ({page}) => {
        await page.fill('#user-name', 'standard_user');
        await page.fill('#password', 'secret_sauce');
        await page.click('#login-button');

        // Assert that the user is redirected to the inventory page
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });

    // TC_LOGIN_002: Test for unsuccessful login with invalid credentials
    test('should not login with invalid credentials', async ({page}) => {
        await page.fill('#user-name', 'invalid_user');
        await page.fill('#password', 'invalid_password');
        await page.click('#login-button');

        // Assert that the error message is displayed
        const errorMessage = await page.locator('[data-test="error"]');
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');
    });


    // TC_LOGIN_003: Invalid username with valid password
    test('should display an error for invalid username', async ({ page }) => {
        await page.locator('#user-name').fill('invalid_user');
        await page.locator('#password').fill('secret_sauce');

        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
        .toContainText('Username and password do not match');
    });

    // TC_LOGIN_004: Empty credentials
    test('should display an error when credentials are empty', async ({ page }) => {
        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
        .toContainText('Username is required');
    });

    // TC_LOGIN_005: Locked-out user
    test('should prevent login for a locked-out user', async ({ page }) => {
        await page.locator('#user-name').fill('locked_out_user');
        await page.locator('#password').fill('secret_sauce');

        await page.locator('#login-button').click();

        await expect(page.locator('[data-test="error"]'))
        .toContainText('Sorry, this user has been locked out');
    });
});
