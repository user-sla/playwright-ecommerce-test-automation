import {test,expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {ProductPage} from '../pages/ProductPage';

test.describe('Sauce demo site Product Tests', () => {
    let loginPage: LoginPage;
    let productPage: ProductPage;

    // Navigate to the inventory page before each test
    test.beforeEach(async({page})=>{
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);

        await page.goto('https://www.saucedemo.com/');
        await loginPage.login('standard_user', 'secret_sauce');

        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    });

    // TC_PRODUCT_001: Verify product list is visible on the inventory page
    test('should display the product list on the inventory page', async({page})=>{
        await expect(page.locator('.app_logo')).toContainText('Swag Labs');
        await expect(page.locator('.title')).toContainText('Products');

        await expect(page.locator('[data-test="inventory-list"]')).toBeVisible();
    });

    // TC_PRODUCT_002: Verify product count on the inventory page
    test('should display the correct number of products on the inventory page', async({page})=>{
        const productCount = await page.locator('.inventory_item').count();
        await expect(productCount).toBe(6);
    });

    // TC_PRODUCT_004: Verify product names
    test('should display correct product names on the inventory page', async({page})=>{
        const expectedProductNames = [
            'Sauce Labs Backpack',
            'Sauce Labs Bike Light',
            'Sauce Labs Bolt T-Shirt',
            'Sauce Labs Fleece Jacket',
            'Sauce Labs Onesie',
            'Test.allTheThings() T-Shirt (Red)'
        ];
        
        for (const productName of expectedProductNames) {
            const productNameLocator = await productPage.getInventoryItemName(productName);
            await expect(productNameLocator).toBeVisible();
            await expect(productNameLocator).toHaveText(productName);
        }
    });

    // TC_PRODUCT_005: Verify product descriptions
    test('should display correct product descriptions on the inventory page', async({page})=>{
        const expectedProductDescriptions = [
            'carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.',
            "A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.",
            'Get your testing superhero on with the Sauce Labs bolt T-shirt. From American Apparel, 100% ringspun combed cotton, heather gray with red bolt.',
            "It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.",
            "Rib snap infant onesie for the junior automation engineer in development. Reinforced 3-snap bottom closure, two-needle hemmed sleeved and bottom won't unravel.",
            'This classic Sauce Labs t-shirt is perfect to wear when cozying up to your keyboard to automate a few tests. Super-soft and comfy ringspun combed cotton.'
        ];

        for (const productDescription of expectedProductDescriptions) {
            const productDescriptionLocator = await productPage.getInventoryItemDescription(productDescription);
            await expect(productDescriptionLocator).toBeVisible();
            await expect(productDescriptionLocator).toHaveText(productDescription);
        }
    });
}); 