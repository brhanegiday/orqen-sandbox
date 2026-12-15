# orqen-sandbox

A minimal Node.js sandbox repository used for simple test/demo workflows.

## Current status

This repository is intentionally minimal and currently includes:

- `package.json` (project metadata only)
- `test/hello.test.js` (a single Node test)

### In scope today

- Basic sandbox test execution using Node's built-in test runner.
- Documentation of the lightweight workflow used for planning and implementation.

### Out of scope / not implemented

- No frontend/backend application structure.
- No build system, linting setup, or CI configuration in this repo.
- No npm scripts are defined in `package.json`.

## Workflow (high level)

At a process level, work typically follows this flow:

1. Task is defined (for example, from a work tracker).
2. A code-aware plan is prepared.
3. Plan is explicitly approved.
4. Implementation is completed within the approved scope.
5. Changes are prepared for review.

This describes process expectations, not additional runtime features in this repository.

## Repository layout

- `package.json` — package name and privacy flag.
- `test/hello.test.js` — minimal Node test (`sandbox works`).

## Setup

### Prerequisite

- Node.js installed (version with `node:test` support; Node 18+ recommended).

### Install dependencies

There are currently no dependencies to install.

If desired, you can still run:

```bash
npm install
```

This will create/update lockfile metadata, but no packages are required by current code.

## Development and test

Because there are no npm scripts defined, run tests directly with Node:

```bash
node --test
```

Expected current test coverage: one test named `sandbox works` in `test/hello.test.js`.

## Security / secrets

This README intentionally includes no credentials, `.env` values, or other secrets.
