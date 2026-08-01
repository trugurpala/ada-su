# Seda Su GitHub Community Gift Design

## Goal

Prepare Seda Su to be shared on GitHub as a small community gift: clear, welcoming, easy to run, easy to contribute to, and honest about its local-first limits.

## Context

GitHub's public community profile guidance checks for community health files such as README, LICENSE, CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, and issue templates. Seda Su currently has app code, tests, README, and Divan design/plan history, but lacks the wider open-source packaging.

## Assumptions

- The user's instruction to decide and apply covers local, reversible repository changes.
- Publishing to GitHub, pushing a branch, creating a remote repository, or opening a PR is outside this pass unless separately approved.
- The project remains a static app with no backend, accounts, telemetry, or external services.

## Ten Divan Decisions

1. ADOPT: Keep the existing app, tests, and Seda-specific identity.
2. ADAPT: Rewrite README as a welcoming open-source landing page, not only a local run note.
3. REFERENCE: Align repository structure with GitHub community profile expectations.
4. ADOPT: Add an MIT license so reuse is clear.
5. ADAPT: Add contribution guidelines that fit a tiny vanilla web app.
6. ADOPT: Add a code of conduct to make community expectations explicit.
7. ADAPT: Add a security policy that avoids promising formal support but gives a reporting path.
8. ADOPT: Add issue templates for bug reports and feature ideas.
9. ADAPT: Add a pull request template and local CI workflow for tests.
10. REJECT: Do not add accounts, live social backend, deployment, analytics, paid services, or secrets.

## Deliverables

- `README.md` with project story, demo/run steps, features, limits, contribution path, and license pointer.
- `LICENSE` using MIT terms.
- `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, and `SECURITY.md`.
- `.github/ISSUE_TEMPLATE/bug_report.md`
- `.github/ISSUE_TEMPLATE/feature_request.md`
- `.github/pull_request_template.md`
- `.github/workflows/test.yml`
- Tests updated where visible README copy changes need guarding.

## Testing

- `npm.cmd test` must pass.
- Browser smoke against `http://127.0.0.1:4173/` must pass when the existing local server is serving the repository.
- A file-presence check must confirm the community files and GitHub workflow paths exist.

## Self Review

- Scope is focused on GitHub readiness, not publication.
- The design uses the ten requested Divan decision labels.
- No external write action is included.
- The app behavior remains unchanged except for documentation and repository metadata.
