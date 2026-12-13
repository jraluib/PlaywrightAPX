import { Locator, Page } from '@playwright/test';

/** Regex that matches the WHOLE text (so "Mr." does not also match "Mrs."). */
export function exactText(text: string): RegExp {
    const escaped = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`^\\s*${escaped}\\s*$`);
}

/**
 * Picks an option from a react-select dropdown (the custom, non-<select> kind).
 * Open the dropdown by clicking it, then click the option whose text matches exactly.
 * react-select gives every option an id like "react-select-3-option-0", which is a
 * stable hook that does not depend on the generated CSS class names.
 */
export async function selectReactOption(page: Page, dropdown: Locator, optionText: string): Promise<void> {
    await dropdown.click();
    await page.locator('[id*="-option-"]').filter({ hasText: exactText(optionText) }).click();
}