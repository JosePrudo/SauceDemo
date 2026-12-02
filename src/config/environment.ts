/**
 * Centralized test configuration. Every value can be overridden through environment variables
 * so that no environment-specific data is hardcoded in tests or page objects.
 */
export const environment = {
    baseUrl: process.env.BASE_URL ?? 'https://www.saucedemo.com',
    stepDelayMs: Number(process.env.STEP_DELAY_MS ?? 1200),
    browserChannel: process.env.BROWSER_CHANNEL ?? 'chrome',
    headless: process.env.HEADLESS === 'true',
    credentials: {
        // Public demo credentials published on the SauceDemo login page.
        username: process.env.SAUCE_USERNAME ?? 'standard_user',
        password: process.env.SAUCE_PASSWORD ?? 'secret_sauce',
    },
} as const;
