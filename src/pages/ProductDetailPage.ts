import { Locator, Page } from '@playwright/test';

import { StepReporter } from '../support/StepReporter';
import { BasePage } from './BasePage';

export class ProductDetailPage extends BasePage {
    readonly name: Locator;
    readonly price: Locator;
    readonly removeButton: Locator;
    private readonly addToCartButton: Locator;

    constructor(page: Page, reporter: StepReporter) {
        super(page, reporter);
        this.name = page.getByTestId('inventory-item-name');
        this.price = page.getByTestId('inventory-item-price');
        this.addToCartButton = page.getByTestId('add-to-cart');
        this.removeButton = page.getByTestId('remove');
    }

    async addToCart(): Promise<void> {
        await this.step('Agregar el producto al carrito', () => this.addToCartButton.click());
    }
}
