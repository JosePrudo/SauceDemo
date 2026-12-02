import { Page } from '@playwright/test';

import { StepReporter } from '../support/StepReporter';

/**
 * Common behaviour shared by all page objects.
 */
export abstract class BasePage {
    protected constructor(
        protected readonly page: Page,
        private readonly reporter: StepReporter,
    ) {}

    /**
     * Runs an action as a named step in the Serenity report, followed by the configured delay.
     */
    protected step<T>(description: string, action: () => Promise<T>): Promise<T> {
        return this.reporter.run(description, action);
    }
}
