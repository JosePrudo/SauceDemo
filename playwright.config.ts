import { defineConfig } from '@playwright/test';
import type { SerenityFixtures, SerenityWorkerFixtures } from '@serenity-js/playwright-test';

import { environment } from './src/config/environment';

export default defineConfig<SerenityFixtures, SerenityWorkerFixtures>({
    testDir: './tests',
    timeout: 90_000,
    expect: { timeout: 10_000 },
    fullyParallel: false,
    retries: process.env.CI ? 1 : 0,
    reporter: [
        [ 'list' ],
        [ 'html', { open: 'never', outputFolder: 'target/playwright-report' } ],
        [ '@serenity-js/playwright-test', {
            crew: [
                '@serenity-js/console-reporter',
                [ '@serenity-js/serenity-bdd', { specDirectory: './tests' } ],
                [ '@serenity-js/core:ArtifactArchiver', { outputDirectory: 'target/site/serenity' } ],
            ],
        } ],
    ],
    use: {
        baseURL: environment.baseUrl,
        testIdAttribute: 'data-test',
        channel: environment.browserChannel,
        headless: environment.headless,
        viewport: { width: 1366, height: 768 },
        screenshot: 'only-on-failure',
        trace: 'retain-on-failure',
        crew: [
            [ '@serenity-js/web:Photographer', { strategy: 'TakePhotosOfInteractions' } ],
        ],
    },
    outputDir: 'target/test-results',
});
