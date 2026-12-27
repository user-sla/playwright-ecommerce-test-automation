import {Page, Locator, expect} from "@playwright/test";

export class ProductPage {
    readonly page: Page;
    readonly productSortDropdown: Locator;
    readonly shoppingCartLink: Locator;

    constructor(page: Page){
        this.page = page;

        this.productSortDropdown = page.locator('.product-sort-container');
        this.shoppingCartLink = page.locator('.shopping-cart-link');
    }

    getInventoryItemName(productName: string): Locator {
        return this.page.locator('[data-test="inventory-item-name"]').filter({ hasText: productName });
    }

    getInventoryItemDescription(productDescription: string): Locator{
        return this.page.locator('[data-test="inventory-item-desc"]').filter({ hasText: productDescription });
    }
}