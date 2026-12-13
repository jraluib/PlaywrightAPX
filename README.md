# Playwright BDD Framework (TypeScript + Gherkin) by Jayson Romel Luib
https://demoqa.com

Automates the Student Registration Form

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

How to run scripts

1. Go to terminal and type npm run test

How to get test results
1. In Terminal type npx playwright show-report
2. In folder search for C:\Users\jraluib\IdeaProjects\demoqa-playwright-framework\playwright-rep and open index.html

