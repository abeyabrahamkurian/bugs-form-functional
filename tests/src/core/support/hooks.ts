import { Before, After } from '@cucumber/cucumber';
import { CustomWorld } from './world';

Before(async function (this: CustomWorld) {
  await this.init(); // now it exists
});

After(async function (this: CustomWorld) {
  await this.close(); // now it exists
});
