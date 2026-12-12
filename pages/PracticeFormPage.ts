import { expect, Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { StudentData } from '../test-data/formData';

export class PracticeFormPage extends BasePage {
  // ---- Locators ----
  readonly heading: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly mobile: Locator;
  readonly dateOfBirth: Locator;
  readonly subjectsInput: Locator;
  readonly uploadPicture: Locator;
  readonly currentAddress: Locator;
  readonly stateDropdown: Locator;
  readonly cityDropdown: Locator;
  readonly submitButton: Locator;
  readonly modal: Locator;
  readonly modalTitle: Locator;
  readonly modalCloseButton: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Practice Form' });
    this.firstName = page.locator('#firstName');
    this.lastName = page.locator('#lastName');
    this.email = page.locator('#userEmail');
    this.mobile = page.locator('#userNumber');
    this.dateOfBirth = page.locator('#dateOfBirthInput');
    this.subjectsInput = page.locator('#subjectsInput');
    this.uploadPicture = page.locator('#uploadPicture');
    this.currentAddress = page.locator('#currentAddress');
    this.stateDropdown = page.locator('#state');
    this.cityDropdown = page.locator('#city');
    this.submitButton = page.locator('#submit');
    this.modal = page.locator('.modal-content');
    this.modalTitle = page.locator('#example-modal-sizes-title-lg');
    this.modalCloseButton = page.locator('#closeLargeModal');
  }

  // ---- Actions ----
  async open(): Promise<void> {
    await this.goto('/automation-practice-form');
    await expect(this.heading).toBeVisible();
    await this.removeAdOverlays();
  }

  /** Radio inputs are visually hidden, so click the label. */
  async selectGender(gender: string): Promise<void> {
    await this.page.locator('#genterWrapper').getByText(gender, { exact: true }).click();
  }

  async enterDateOfBirth(date: string): Promise<void> {
    await this.dateOfBirth.click();
    await this.page.keyboard.press('Control+A');
    await this.page.keyboard.type(date);
    await this.page.keyboard.press('Enter');
  }

  async addSubjects(subjects: string[]): Promise<void> {
    for (const subject of subjects) {
      await this.subjectsInput.fill(subject);
      await this.page.locator('.subjects-auto-complete__option').getByText(subject, { exact: true }).click();
    }
  }

  async selectHobbies(hobbies: string[]): Promise<void> {
    for (const hobby of hobbies) {
      await this.page.locator('#hobbiesWrapper').getByText(hobby, { exact: true }).click();
    }
  }

  async selectStateAndCity(state: string, city: string): Promise<void> {
    await this.stateDropdown.click();
    await this.page.locator('#stateCity-wrapper').getByText(state, { exact: true }).click();
    await this.cityDropdown.click();
    await this.page.locator('#stateCity-wrapper').getByText(city, { exact: true }).click();
  }

  /** Fills the whole form; optional fields are skipped when empty. */
  async fillForm(data: StudentData): Promise<void> {
    await this.firstName.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    if (data.email) await this.email.fill(data.email);
    await this.selectGender(data.gender);
    await this.mobile.fill(data.mobile);
    if (data.dateOfBirth) await this.enterDateOfBirth(data.dateOfBirth);
    if (data.subjects.length) await this.addSubjects(data.subjects);
    if (data.hobbies.length) await this.selectHobbies(data.hobbies);
    if (data.picturePath) await this.uploadPicture.setInputFiles(data.picturePath);
    if (data.address) await this.currentAddress.fill(data.address);
    if (data.state && data.city) await this.selectStateAndCity(data.state, data.city);
  }

  async submit(): Promise<void> {
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click();
  }

  async closeModal(): Promise<void> {
    await this.modalCloseButton.click();
  }

  // ---- Assertions / helpers ----
  /** Maps a friendly field name (as written in feature files) to its locator. */
  getField(name: string): Locator {
    const fields: Record<string, Locator> = {
      'first name': this.firstName,
      'last name': this.lastName,
      'email': this.email,
      'mobile': this.mobile,
    };
    const locator = fields[name.toLowerCase()];
    if (!locator) throw new Error(`Unknown field "${name}". Known fields: ${Object.keys(fields).join(', ')}`);
    return locator;
  }

  /** Returns the value shown next to a label in the submission modal table. */
  async getSubmittedValue(label: string): Promise<string> {
    const row = this.modal.locator('tbody tr').filter({ has: this.page.getByRole('cell', { name: label, exact: true }) });
    return (await row.locator('td').nth(1).innerText()).trim();
  }

  async expectSubmissionSuccess(data: StudentData): Promise<void> {
    await expect(this.modalTitle).toHaveText('Thanks for submitting the form');
    expect(await this.getSubmittedValue('Student Name')).toBe(`${data.firstName} ${data.lastName}`);
    expect(await this.getSubmittedValue('Gender')).toBe(data.gender);
    expect(await this.getSubmittedValue('Mobile')).toBe(data.mobile);
    if (data.email) expect(await this.getSubmittedValue('Student Email')).toBe(data.email);
    if (data.subjects.length) expect(await this.getSubmittedValue('Subjects')).toBe(data.subjects.join(', '));
    if (data.hobbies.length) expect(await this.getSubmittedValue('Hobbies')).toBe(data.hobbies.join(', '));
    if (data.address) expect(await this.getSubmittedValue('Address')).toBe(data.address);
    if (data.state && data.city) expect(await this.getSubmittedValue('State and City')).toBe(`${data.state} ${data.city}`);
  }

  /** A field is flagged invalid by the browser once the form is validated. */
  async expectFieldInvalid(field: Locator): Promise<void> {
    await expect(field).toHaveCSS('border-color', 'rgb(220, 53, 69)');
  }
}
