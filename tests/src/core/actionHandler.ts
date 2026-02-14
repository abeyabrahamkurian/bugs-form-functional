import { Locator } from "playwright";

export async function performAction(locator: Locator, action: string, value?: string) {
  switch (action.toLowerCase()) {
    case "click":
      await locator.click();
      break;
    case "fill":
      if (!value) throw new Error("Fill action requires a value");
      await locator.fill(value);
      break;
    case "check":
      await locator.check();
      break;
    case "uncheck":
      await locator.uncheck();
      break;
    case "select":
      if (!value) throw new Error("Select action requires a value");
      await locator.selectOption({ label: value });
      break;
    default:
      throw new Error(`Unknown action: ${action}`);
  }
}
