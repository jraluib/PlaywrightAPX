import { test as base, createBdd } from 'playwright-bdd';
import { PracticeFormPage } from '../pages/PracticeFormPage';

type Fixtures = {
  practiceFormPage: PracticeFormPage;
};

export const test = base.extend<Fixtures>({
  // Block ad/analytics traffic that slows down or overlaps demoqa.com
  page: async ({ page }, use) => {
    await page.route(/(googlesyndication|doubleclick|googleadservices|adservice\.google|google-analytics)/, (route) => route.abort());
    await use(page);
  },

  practiceFormPage: async ({ page }, use) => {
    await use(new PracticeFormPage(page));
  },
});

export const { Given, When, Then } = createBdd(test);
export { expect } from '@playwright/test';
