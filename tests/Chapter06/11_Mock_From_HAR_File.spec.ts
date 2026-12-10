// Import playwright module
import { test, expect } from '@playwright/test';
import path from 'path';

test('Mock API from HAR file in playwright', async ({ page }) => {

    // Replay the API response from a HAR file
    await page.routeFromHAR(path.resolve(__dirname, '../../har/fruits.har'), {
        url: '*/**/api/v1/fruits',
        update: false
    });

    // Go to URL
    await page.goto('https://demo.playwright.dev/api-mocking/');

    // Validate text
    await expect(page.getByText('Strawberry')).toBeVisible();
    await expect(page.getByText('playwright typescript by testers talk')).toBeVisible();
    await expect(page.getByText('playwright javascript by testers talk')).toBeVisible();
    await expect(page.getByText('cypress by testers talk')).toBeVisible();
    await expect(page.getByText('api testing by testers talk')).toBeVisible();
});