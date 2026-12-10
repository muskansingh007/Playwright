import { Locator, Page } from "@playwright/test";

export class HomePage {
    readonly page: Page;
    readonly searchTextbox: Locator;

    constructor(page: Page) {
        this.page = page;

        // Elements
        this.searchTextbox = page.getByRole('combobox').first();
    }

    // Methods
    async goToURL() {
        const url = process.env.DuckDuckGo_URL;
        if (!url) {
            throw new Error('DuckDuckGo_URL is not configured');
        }

        const environment = process.env.TEST_EXECUTION_ENV ?? 'qa';
        await this.page.goto(url);
        console.log(`Tests are running in ${environment} env.`);
    }

    async searchWithKeywords(keyword: string) {
        await this.searchTextbox.click();
        await this.searchTextbox.fill(keyword);
        await this.searchTextbox.press('Enter');
    }
}