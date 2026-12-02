import { Locator, Page } from '@playwright/test';

import { StepReporter } from '../support/StepReporter';
import { BasePage } from './BasePage';

export class InventoryPage extends BasePage {
    readonly title: Locator;
    readonly cartBadge: Locator;
    private readonly cartLink: Locator;

    constructor(page: Page, reporter: StepReporter) {
        super(page, reporter);
        this.title = page.getByTestId('title');
        this.cartBadge = page.getByTestId('shopping-cart-badge');
        this.cartLink = page.getByTestId('shopping-cart-link');
    }

    async openProduct(productName: string): Promise<void> {
        await this.step(`Seleccionar el producto "${ productName }"`, () =>
            this.page.getByTestId('inventory-item-name').filter({ hasText: productName }).click(),
        );
    }

    async goToCart(): Promise<void> {
        await this.step('Ir al carrito de compras', () => this.cartLink.click());
    }
}
