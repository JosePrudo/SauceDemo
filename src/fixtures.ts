import { test as base } from '@serenity-js/playwright-test';

import { CartPage } from './pages/CartPage';
import { InventoryPage } from './pages/InventoryPage';
import { LoginPage } from './pages/LoginPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { StepReporter } from './support/StepReporter';

interface PageObjects {
    reporter: StepReporter;
    loginPage: LoginPage;
    inventoryPage: InventoryPage;
    productDetailPage: ProductDetailPage;
    cartPage: CartPage;
}

/**
 * Injects page objects into tests so specs never instantiate them manually.
 */
export const test = base.extend<PageObjects>({
    reporter: async ({ actorCalled }, use) => use(new StepReporter(actorCalled('Usuario estándar'))),
    loginPage: async ({ page, reporter }, use) => use(new LoginPage(page, reporter)),
    inventoryPage: async ({ page, reporter }, use) => use(new InventoryPage(page, reporter)),
    productDetailPage: async ({ page, reporter }, use) => use(new ProductDetailPage(page, reporter)),
    cartPage: async ({ page, reporter }, use) => use(new CartPage(page, reporter)),
});

export { expect } from '@playwright/test';
