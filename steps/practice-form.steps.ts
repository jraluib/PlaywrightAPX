import { DataTable } from 'playwright-bdd';
import { Given, When, Then, expect } from '../fixtures/test-fixtures';
import { studentFromTable } from '../test-data/formData';

Given('I am on the Practice Form page', async ({ practiceFormPage }) => {
  await practiceFormPage.open();
});

When('I fill the form with the following details:', async ({ practiceFormPage }, table: DataTable) => {
  await practiceFormPage.fillForm(studentFromTable(table.rowsHash()));
});

When('I submit the form', async ({ practiceFormPage }) => {
  await practiceFormPage.submit();
});

When('I close the confirmation modal', async ({ practiceFormPage }) => {
  await practiceFormPage.closeModal();
});

Then('the form should display the key fields', async ({ practiceFormPage: form }) => {
  await expect(form.heading).toBeVisible();
  await expect(form.firstName).toBeVisible();
  await expect(form.lastName).toBeVisible();
  await expect(form.mobile).toBeVisible();
  await expect(form.submitButton).toBeVisible();
});

Then('the confirmation modal should be displayed with title {string}', async ({ practiceFormPage }, title: string) => {
  await expect(practiceFormPage.modalTitle).toHaveText(title);
});

Then('the confirmation modal should show:', async ({ practiceFormPage }, table: DataTable) => {
  await expect(practiceFormPage.modalTitle).toBeVisible();
  for (const [label, expected] of Object.entries(table.rowsHash())) {
    expect.soft(await practiceFormPage.getSubmittedValue(label), `Modal value for "${label}"`).toBe(expected);
  }
});

Then('the confirmation modal should not be displayed', async ({ practiceFormPage }) => {
  await expect(practiceFormPage.modal).toBeHidden();
});

Then('the {string} field should be marked invalid', async ({ practiceFormPage }, fieldName: string) => {
  await practiceFormPage.expectFieldInvalid(practiceFormPage.getField(fieldName));
});
