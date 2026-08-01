# Ada Su Identity Design

## Goal

Turn the Seda Su app into Ada Su for the user's daughter, while keeping the existing local-first water reminder behavior, tests, GitHub readiness, and mobile visual system.

## Assumptions

- The daughter's name is Ada.
- Her age was not provided, so the app must not show "23 years old" or any guessed age.
- This pass is local and reversible; it does not publish, push, deploy, or create a remote repository.
- Historical Divan process notes can stay under `docs/superpowers`, but the public README should use plain project language.

## User-Facing Changes

- App title, header, share card, README, community files, issue templates, and package metadata use "Ada Su".
- The header context changes from "23 yaşında, İstanbul temposunda" to a timeless Ada line.
- Share text says "Ada bugün..." and the share file becomes `ada-su-meydan-okuma.png`.
- Public README replaces the internal Divan decision log with simple project principles.
- The app remains honest about being local-first and browser-open-only for reminders.

## Technical Changes

- Keep the existing hydration storage key `su-fermani-state-v1` to avoid deleting local progress.
- Rename motivation storage to `ada-su-motivation-v1`; losing only old motivation badges is acceptable for an identity reset.
- Rename internal race flags from `isSeda` to `isAda`.
- Update tests before implementation so the identity change is guarded.

## Testing

- UI copy tests must require Ada Su and reject Seda, 23-year-old copy, and public README Divan jargon.
- Motivation tests must require Ada in the friend race.
- Share-card tests must require Ada copy and file name through browser smoke.
- Community-profile tests must require `ada-su` metadata and project principles.
- Full `npm.cmd test` and browser smoke must pass.

## Self Review

- No guessed child age is introduced.
- No external publication is included.
- Scope is a focused identity and public-copy change.
