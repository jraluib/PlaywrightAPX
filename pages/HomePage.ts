import { expect, Locator, Page } from '@playwright/test';
import { exactText } from './helpers';

/** The six category cards shown on the home page. */
export type Category =
    | 'Elements'
    | 'Forms'
    | 'Alerts, Frame & Windows'
    | 'Widgets'
    | 'Interactions'
    | 'Book Store Application';

/** Page object for https://demoqa.com/ (header logo, training banner, category cards, footer). */
export class HomePage {
    private readonly logoLink: Locator;
    private readonly logoImage: Locator;
    private readonly bannerLink: Locator;
    private readonly bannerImage: Locator;
    private readonly categoryCards: Locator;
    private readonly categoryTitles: Locator;
    private readonly footerText: Locator;

    constructor(private readonly page: Page) {
        this.logoLink = page.locator('header a');
        this.logoImage = page.locator('header a img');
        this.bannerLink = page.locator('.home-banner a');
        this.bannerImage = page.locator('.home-banner img.banner-image');
        // Each card is an <a href="/forms"> wrapping an <h5> title, so links are stable hooks.
        this.categoryCards = page.locator('.category-cards a[href]');
        this.categoryTitles = page.locator('.category-cards .card-body h5');
        this.footerText = page.locator('footer span');
    }

    // ---------- Navigation ----------
    async goto(): Promise<void> {
        await this.page.goto('/');
        // The cards are rendered by JavaScript, so wait for them as the "page is ready" signal.
        await expect(this.categoryCards.first()).toBeVisible();
    }

    // ---------- Header ----------
    async expectLogoVisible(): Promise<void> {
        await expect(this.logoImage).toBeVisible();
    }

    async clickLogo(): Promise<void> {
        await this.logoLink.click();
    }

    // ---------- Banner (opens the Selenium training site in a NEW tab) ----------
    async expectBannerVisible(altText?: string): Promise<void> {
        await expect(this.bannerImage).toBeVisible();
        if (altText) {
            await expect(this.bannerImage).toHaveAttribute('alt', altText);
        }
    }

    /** Clicks the banner and returns the new tab so the test can assert on it. */
    async clickBanner(): Promise<Page> {
        const [newTab] = await Promise.all([
            this.page.waitForEvent('popup'),      // start listening BEFORE the click
            this.bannerLink.click(),
        ]);
        await newTab.waitForLoadState('domcontentloaded');
        return newTab;
    }

    // ---------- Category cards ----------
    /** The card whose title matches exactly, e.g. categoryCard('Forms'). */
    categoryCard(title: Category): Locator {
        return this.categoryCards.filter({ has: this.page.locator('h5', { hasText: exactText(title) }) });
    }

    async openCategory(title: Category): Promise<void> {
        await this.categoryCard(title).click();
    }

    async getCategoryTitles(): Promise<string[]> {
        const titles = await this.categoryTitles.allTextContents();
        return titles.map((t) => t.trim());
    }

    async expectCategories(titles: Category[]): Promise<void> {
        await expect(this.categoryTitles).toHaveText(titles);   // also checks the order and count
    }

    async expectCategoryLink(title: Category, path: string): Promise<void> {
        await expect(this.categoryCard(title)).toHaveAttribute('href', path);
    }

    async expectUrlToContain(path: string): Promise<void> {
        await expect(this.page).toHaveURL(new RegExp(path));
    }

    // ---------- Footer ----------
    // Note: fixtures/base.ts hides <footer> to keep ads out of the way, so check its text, not its visibility.
    async expectFooterContains(text: string): Promise<void> {
        await expect(this.footerText).toContainText(text);
    }
}