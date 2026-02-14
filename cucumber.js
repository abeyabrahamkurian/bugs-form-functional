module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: [
      "tests/src/core/support/world.ts",
      "tests/src/core/support/hooks.ts",
      "tests/src/core/step-definitions/dynamicSteps.ts"
    ],
    format: ["progress"],
    paths: ["tests/UI_Tests/features/bugs-form.feature"], // <- feature file location
    publishQuiet: true
  }
};
