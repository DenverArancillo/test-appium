# CLAUDE.md

## Setup commands
- Install deps: `pnpm install`
- Start dev server: `pnpm dev`
- Run tests: `pnpm test`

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
- Keep Page Object Module methods simple
- Pass step variables inside the IWorld object of the step function
- When creating step definition that referencing an IWorld object, 
  document which step should be the pre-requisite to get the needed variable
- Separate UI actions and data manipulation/verification into their own Page Object Model methods
- When getting element selectors, prioritize getting the Accessibility ID if available

## Coding Conventions
- Use TypeScript for new application code.
- Prefer named exports for reusable modules.
- Keep public functions documented when behavior is not obvious.
