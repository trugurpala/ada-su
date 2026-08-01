# Seda Su GitHub Community Polish Design

## Goal

Finish the GitHub community gift packaging that already exists by removing confusing package metadata and adding a practical maintainer checklist for the first public GitHub release.

## Current Findings

- ADOPT: README, MIT license, contribution guide, code of conduct, security policy, issue templates, PR template, workflow, and community-profile tests already exist.
- ADOPT: `npm.cmd test` currently verifies the community files.
- ADAPT: `package.json` still uses the old `su-fermani` package name and `private: true`, which reads like a closed/private project.
- REFERENCE: GitHub repository launches benefit from explicit maintainer tasks such as setting description, topics, screenshot, private vulnerability reporting, and branch protection.
- REJECT: There is no remote configured, so this pass must not push, create a repository, publish to npm, or deploy.

## Ten Divan Decisions

1. ADOPT: Keep the current app experience and community health files.
2. ADOPT: Keep the existing GitHub issue, PR, and CI workflow templates.
3. ADAPT: Rename package metadata from `su-fermani` to `seda-su`.
4. ADAPT: Remove `private: true` so the local metadata does not imply a closed project.
5. REFERENCE: Add package `description`, `license`, and `keywords` for repository scanners and readers.
6. ADAPT: Add a `smoke` script that runs the browser smoke test when the local server is available.
7. REFERENCE: Add `docs/GITHUB_RELEASE_CHECKLIST.md` for the maintainer's first public GitHub release.
8. ADAPT: Test package metadata and checklist presence through `tests/community-profile.test.js`.
9. REJECT: Do not add npm publishing config, package registry automation, secrets, or tokens.
10. REJECT: Do not push to GitHub or create a remote repository in this pass.

## Deliverables

- `package.json` with community-facing metadata and scripts.
- `docs/GITHUB_RELEASE_CHECKLIST.md` with concise release steps.
- `tests/community-profile.test.js` expanded to guard metadata and checklist content.

## Testing

- `node --test tests/community-profile.test.js` must fail before implementation and pass after.
- `npm.cmd test` must pass after implementation.

## Self Review

- Scope stays local and reversible.
- No external writes or publication steps are included.
- The ten decisions are explicit and mapped to files.
