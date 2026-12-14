# CLAUDE.md

## Setup commands
- Install deps: `npm i`
- Run tests (Android and iOS in parallel): `npm run wdio`
- Run a single feature: `npx wdio run ./wdio.conf.ts --spec ./features/OnAppLoad.feature`
- Only scenarios matching the `TAGS` tag expression in `.env` run (default `@test`); override per run, e.g. `TAGS='@smoke' npm run wdio`
- Capabilities connect to Appium on port 4723 (Android) and 4724 (iOS), e.g. `appium` and `appium server -p 4724`

## Stack
- node.js
- webdriverio
- appium
- android studio
- xcode
- docker

## Testing
- Run tests: `npm run wdio`

## Screenshots
- When comparing a page between Android and iOS, save the screenshots to `reports/screenshots/compare/`
  (create the folder if missing), named `<page>-android.png` and `<page>-ios.png`, e.g. `products-android.png`.
- Build the side-by-side image with `npm run compare:screenshots -- <page>` (needs Docker; see `docker/screenshot-compare/`).
  It writes `reports/screenshots/compare/<page>-compare.png`.

## Code style
- TypeScript strict mode
- Single quotes, no semicolons
- Use functional patterns where possible

## Repository structure
- `config/`: Config modules and webdriver hooks
- `utils/`: Utility classes and modules
- `types/`: Types and interfaces
- `features/pages/`: Page object model and page specific selectors
- `features/step-definitions/`: Cucumber step definitions
- `features/**/*.features`: Feature file for scenario tests
- `wdio.conf.ts`: Automation configuration and capabilities

## Architecture
- Keep Page Object Module class methods simple.
- Pass step variables inside the IWorld object of the step function.
- When creating step definition that referencing an IWorld object, 
  document which step should be the pre-requisite to get the needed variable.
- Separate UI actions and data manipulation/verification into their own Page Object Model methods.
- When getting element selectors, prioritize getting the Accessibility ID if available
- When updating the selector object of a Page Object Model, the selector name should be a description of what the selector is,
  and it has an object as the value with properties for android or ios specific selector,
  unless it's a Accessibility ID which you can reference it as default.

## Coding Conventions
- Use TypeScript for new application code.
- Prefer named exports for reusable modules.
- Keep public functions documented when behavior is not obvious.
