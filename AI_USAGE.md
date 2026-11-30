# AI Usage

## Tools used

- ChatGPT
- OpenAI Codex

## Assistance used

ChatGPT was used throughout the development process to understand the assignment requirements, plan the application architecture, design the database schema, and assist with Django REST Framework and React TypeScript implementation.

It also helped with role-based access control, warehouse operations, validation, concurrency handling, frontend polling, Playwright test development, and deployment guidance.

Codex assisted with repository-level implementation, debugging, configuration changes, database connection issues, deployment scripts, and documentation.

## Verification and corrections

- Verified the PostgreSQL connection using a Django shell command.
- Successfully executed Django migrations on Neon PostgreSQL.
- Diagnosed database configuration issues involving SQLite and PostgreSQL selection.
- Reviewed the deployment build script and Vercel routing configuration.
- Identified missing evaluation credentials as a cause of Playwright test failures.
- Deployed the Django backend on Render and verified the health endpoint.
- Deployed the React frontend on Vercel and manually verified that the hosted application was working.
- Used AI-assisted source code review to check configuration, permissions, inventory workflows, and polling logic.

## Remaining uncertainties

Complete authenticated Playwright test execution has not yet been confirmed. Full test results and any known failures are documented in the README.

The hosted application uses free-tier infrastructure, which may introduce cold starts and temporary delays.

## Technical ownership

AI was used as a development and debugging assistant. I am responsible for the submitted implementation, engineering decisions, verification, and documented limitations.
