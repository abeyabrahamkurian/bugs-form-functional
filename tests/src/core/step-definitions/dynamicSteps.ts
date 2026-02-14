import { performAction } from "../actionHandler";
import { getLocator } from "../locatorMap";
import { CustomWorld } from "../support/world";
import { expect } from "playwright/test";
import { Given, When, Then, setWorldConstructor } from "@cucumber/cucumber";


// Open Bugs Form

Given('I open the Bugs Form', async function (this: CustomWorld) {
  await this.page.goto('https://qa-practice.netlify.app/bugs-form');
});

// LABEL VERIFICATION
Then(/^"(.+?)" label should be "(.+?)"$/, async function (this: CustomWorld, element: string, expected: string) {
  const locator = getLocator(this.page, element, "label");
  const text = await locator.textContent();
  expect(text?.trim()).toBe(expected);
});

// VALIDATION MESSAGES
Then(/^validation message for "(.+?)" should be "(.+?)"$/, async function (this: CustomWorld, element: string, expected: string) {
  const locator = getLocator(this.page, element);
  const message = await locator.evaluate((el: any) => el.validationMessage || '');
  expect(message.trim()).toBe(expected);
});

// SUCCESS MESSAGE
Then(/^success message should be "(.+?)"$/, async function (this: CustomWorld, expected: string) {
  const locator = getLocator(this.page, 'Success Message', "result");
  const text = await locator.textContent();
  expect(text?.trim()).toBe(expected);
});

// SUBMITTED DATA VERIFICATION
Then(/^submitted data for "(.+?)" should be "(.+?)"$/, async function (this: CustomWorld, element: string, expected: string) {
  const locator = getLocator(this.page, element, "result");
  const text = await locator.textContent();
  expect(text?.trim()).toBe(expected);
});

// CLICK / CHECK / UNCHECK actions
When(/^I perform "(click|check|uncheck)" on "(.+?)"$/, async function (this: CustomWorld, action: string, element: string) {
  const locator = getLocator(this.page, element);
  await performAction(locator, action);
});

// FILL / SELECT actions
When(/^I perform "(fill|select)" on "(.+?)" with "(.+?)"$/, async function (this: CustomWorld, action: string, element: string, value: string) {
  const locator = getLocator(this.page, element);
  await performAction(locator, action, value);
});
