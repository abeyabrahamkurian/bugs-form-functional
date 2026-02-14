import { Page, Locator } from "playwright";

export type LocatorContext = "input" | "label" | "result";

const inputMap: Record<string, string> = {
  "First Name": "#firstName",
  "Last Name": "#lastName",
  "Phone": "#phone",
  "Email": "#emailAddress",
  "Password": "#password",
  "Country": "#countries_dropdown_menu",
  "Terms": "#exampleCheck1",
  "Register": "#registerBtn",
  "Success Message": "#message",
};

const labelMap: Record<string, string> = {
  "First Name": ".form-group:has(#firstName) > label",
  "Last Name": ".form-group:has(#lastName) > label",
  "Phone": ".form-group:has(#phone) > label",
  "Email": ".form-group:has(#emailAddress) > label",
  "Password": ".form-group:has(#password) > label",
  "Country": ".form-group:has(#countries_dropdown_menu) > label",
  "Terms": "label[for='exampleCheck1']",
};

const resultMap: Record<string, string> = {
  "First Name": "#resultFn",
  "Last Name": "#resultLn",
  "Phone": "#resultPhone",
  "Email": "#resultEmail",
  "Country": "#country",
  "Success Message": "#message",
};

export function getLocator(page: Page, element: string, context: LocatorContext = "input"): Locator {
  const maps: Record<LocatorContext, Record<string, string>> = {
    input: inputMap,
    label: labelMap,
    result: resultMap,
  };

  const map = maps[context];
  const selector = map[element];
  if (!selector) throw new Error(`No locator found for element: "${element}" in context: "${context}"`);
  return page.locator(selector);
}
