# DemoQA Playwright BDD Framework (TypeScript + Gherkin)

Feature-file driven tests for https://demoqa.com/automation-practice-form using
[`playwright-bdd`](https://github.com/vitalets/playwright-bdd) - Gherkin scenarios run on the
native Playwright test runner (parallelism, traces, HTML report, fixtures all work as usual).

## Structure
```
├── features/practice-form.feature  # Gherkin scenarios (the "what")
├── steps/practice-form.steps.ts    # Step definitions (glue)
├── pages/                          # Page objects (the "how")
├── fixtures/test-fixtures.ts       # Playwright fixtures + Given/When/Then exports
├── test-data/                      # Typed data + upload file
├── playwright.config.ts            # defineBddConfig -> generates specs in .features-gen/
└── tsconfig.json
```

## How it works
`bddgen` reads `features/*.feature`, matches steps from `steps/` and writes Playwright specs
into `.features-gen/`. Then `playwright test` runs them. The npm scripts do both.

## Setup
```bash
npm install
npx playwright install --with-deps
```

## Run
```bash
npm test                  # generate + run everything
npm run test:smoke        # @smoke scenarios
npm run test:negative     # @negative scenarios
npm run test:chromium     # one browser
npm run test:headed
npm run test:ui
npm run report            # open HTML report
```

## Writing a new scenario
1. Add the scenario to a `.feature` file (reuse existing steps where possible).
2. If a step is new, `npm run bddgen` will list the missing step snippet - paste it into `steps/`.
3. Put UI logic in the page object, not in the step.
