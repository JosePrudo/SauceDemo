import { Locator, Page } from '@playwright/test';

import { StepReporter } from '../support/StepReporter';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
    readonly itemNames: Locator;
    readonly itemPrices: Locator;

    constructor(page: Page, reporter: StepReporter) {
        super(page, reporter);
        this.itemNames = page.getByTestId('inventory-item-name');
        this.itemPrices = page.getByTestId('inventory-item-price');
    }
}
