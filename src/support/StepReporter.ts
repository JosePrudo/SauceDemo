import { Actor, Interaction } from '@serenity-js/core';

import { environment } from '../config/environment';

/**
 * Publishes each action as a step in the Serenity BDD report
 * (with its screenshot) and applies the configured delay between steps.
 */
export class StepReporter {
    constructor(
        private readonly actor: Actor,
        private readonly delayMs: number = environment.stepDelayMs,
    ) {}

    async run<T>(description: string, action: () => Promise<T>): Promise<T> {
        let result!: T;

        await this.actor.attemptsTo(
            Interaction.where(description, async () => {
                result = await action();
            }),
        );

        await this.pause();
        return result;
    }

    private pause(): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, this.delayMs));
    }
}
