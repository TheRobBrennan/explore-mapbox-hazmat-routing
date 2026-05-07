# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

The repository is a **Mapbox hazmat routing exploration project** that uses **Next.js** with **Docker** for containerization. It uses **Node.js** and has a `package.json` that defines the following scripts:

* `npm run dev` – Starts the Next.js development server (local, without Docker)
* `npm run build` – Builds the Next.js application for production
* `npm start` – Starts the production server (local, without Docker)
* `npm run docker:dev` – Starts the development environment using Docker Compose
* `npm run docker:dev:build` – Builds and starts the development environment using Docker Compose
* `npm run docker:start` – Builds and starts the production environment using Docker Compose
* `npm run docker:down` – Stops and removes all Docker containers
* `npm test` – runs `npm run test:workflows`.
* `npm run test:workflows` – executes the local workflow test harness.

## Development Commands

| Command | Purpose |
| --------- | --------- |
| `npm ci` | Installs the exact dependency versions from `package-lock.json`. |
| `npm run dev` | Starts the Next.js development server with hot-reloading (local, without Docker). |
| `npm run build` | Creates an optimized production build of the application. |
| `npm start` | Starts the production server (after running `npm run build`, local without Docker). |
| `npm run docker:dev` | Starts the development environment using Docker Compose with hot-reloading. |
| `npm run docker:dev:build` | Builds and starts the development environment using Docker Compose. |
| `npm run docker:start` | Builds and starts the production environment using Docker Compose. |
| `npm run docker:down` | Stops and removes all Docker containers (both dev and production). |
| `npm test` | Runs all available tests (currently only the workflow tests). |
| `npm run test:workflows` | Runs the `test-workflows.sh` script which uses **act** to simulate GitHub Actions locally. |
| `act --list` | Lists the workflow files that act can run. |
| `act <workflow>` | Runs a specific workflow locally. |

### Running the workflow tests locally

```sh
# Install act if you don't have it
brew install act

# Run all tests
npm test

# Run a specific workflow (e.g. pr-title-check.yml)
act -W .github/workflows/pr-title-check.yml
```

The `test-workflows.sh` script cleans up any orphaned act containers before each run.

## Project Structure

```text
explore-mapbox-hazmat-routing/  # Repository root
├── .github/                   # GitHub Actions workflows & docs
│   ├── workflows/             # YAML workflow files
│   ├── docs/                  # Documentation for workflows
│   ├── scripts/               # Utility scripts (e.g., GPG key generation)
│   ├── test-data/             # Test data for local workflow testing
│   └── test-workflows.sh      # Script to run workflow tests locally
├── .windsurf/                 # Style-rule enforcement files
│   ├── rules/                 # Global rules for code style and workflows
│   └── workflows/             # Windsurf workflow definitions
├── .claude/                   # Claude Code configuration
├── src/                       # Next.js application source code
├── public/                    # Static assets
├── Dockerfile                 # Production Docker image definition
├── Dockerfile.dev             # Development Docker image definition
├── docker-compose.yml         # Production Docker Compose configuration
├── docker-compose.dev.yml     # Development Docker Compose configuration
├── package.json               # Node scripts and metadata
├── next.config.ts             # Next.js configuration
├── tsconfig.json              # TypeScript configuration
└── CLAUDE.md                  # This file
```

The key folders are:

* **`.github`** – contains the three workflows that run on pushes to `main` or when a PR is opened/edited.
* **`.windsurf`** – configuration for style-checking rules and workflow automation.
* **`.claude`** – configuration for Claude Code AI assistant.
* **`src`** – the Next.js application source code.
* **`Dockerfile` / `docker-compose.yml`** – containerization setup for running the application.

## GitHub Actions Overview

1. **`pr-title-check.yml`** – Ensures PR titles follow the Conventional Commit format.
2. **`version-bump.yml`** – Automates semantic version bumps based on the commit title of the merge.
3. **`ghcr-cleanup.yml`** – Cleans up unused GitHub Container Registry images.

The scripts rely on `act` for local testing of GitHub Actions workflows. When pushed to GitHub, the workflows are triggered automatically.

## Quick Tips for New Contributors

* When adding new files or directories, run `npm test` to verify the workflows still pass.
* Use `act` locally before pushing to avoid long CI failures.
* Keep PR titles in the format `feat: …` or `fix!: …` – see the PR title check workflow for details.
* Follow the branch naming convention: `YYYY.MM.DD/descriptive-name` (e.g., `2026.05.07/add-routing-feature`).

### Branch, Write, Review, Ship

| Step | Action | Command |
| --- | --- | --- |
| 1 | Create a date-prefixed branch | `git checkout -b $(date +%Y.%m.%d)/branch-name && git push --set-upstream origin $(date +%Y.%m.%d)/branch-name` |
| 2 | Edit or add files | Edit files locally. |
| 3 | Pause for review | Verify changes, fix linter warnings. |
| 4 | Commit | Stage relevant files, use a semantic commit and sign: `git commit -S -m "feat: <desc>"` |
| 5 | Push and create PR | `gh pr create --title "feat: <description>" --body "..."` |
| 6 | Review diff | `gh pr diff <PR_NUMBER>` |
| 7 | Auto-approve & watch CI | `gh pr review <PR_NUMBER> --approve && gh pr checks <PR_NUMBER> --watch` |
| 8 | Merge & delete branch | `gh pr merge <PR_NUMBER> --merge --delete-branch` |
| 9 | Sync main | `git checkout main && git pull` |

### Merge & Release

| Action | Command | Description |
| --- | --- | --- |
| Create a PR | `gh pr create --title "feat: <description>" --body "..."` | Open a GitHub pull request |
| Review & Approve | `gh pr review <PR_NUMBER> --approve` | Approve the PR |
| Watch CI | `gh pr checks <PR_NUMBER> --watch` | Watch CI status |
| Merge PR | `gh pr merge <PR_NUMBER> --merge --delete-branch` | Merge the PR and delete branch |
| Sync main | `git checkout main && git pull` | Pull latest main |

---

> This repository is a Mapbox hazmat routing exploration project for testing routing capabilities with hazardous material constraints.
