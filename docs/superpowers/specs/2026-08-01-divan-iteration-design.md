# Seda Su Divan Iteration Design

## Scope

Improve the local Seda Su web app through ten small Divan decisions using the ADOPT / ADAPT / REFERENCE / REJECT language. Keep the app serverless, mobile-first, and focused on Seda's daily water habit in Istanbul.

## Assumptions

- The user's prior "do not ask" and "all decisions are yours" instructions provide bounded pre-authorization for local, reversible app edits.
- Social features remain share-card and local challenge mechanics only; no accounts, external writes, live leaderboard, or deployment.
- The existing iPhone-inspired sage, white, lavender, and mist-blue visual identity stays, but the social surface becomes more useful and lively.

## Ten Divan Decisions

1. ADOPT: Keep the simple 8-glass goal and single primary "I drank a glass" action.
2. ADAPT: Make the social panel feel like a daily challenge, not only a share button.
3. REFERENCE: Use Seda's 23-year-old Istanbul context in visible copy without making it noisy.
4. ADOPT: Keep badges, streak, score, celebration, and share-card generation.
5. ADAPT: Add a friendly local rival progress model so the challenge has a target to beat.
6. ADAPT: Add a "closest friend to beat" cue based on current score.
7. REFERENCE: Surface daily time-of-day guidance for Istanbul routines.
8. ADAPT: Add a small seven-day rhythm strip so progress feels continuous.
9. REJECT: Do not add login, backend, friend invites, push services, or large dependencies in this pass.
10. ADOPT: Preserve accessibility, reduced-motion support, local storage resilience, and existing tests.

## UI Changes

- Header gains a short, modern Seda/Istanbul line.
- Progress section gains a compact daily insight under the motivational message.
- Social panel gains a friend race strip, closest rival text, and a weekly rhythm strip.
- Share card and share text include the rival target and challenge tone.
- Copy avoids Ottoman terms and stays current, warm, and direct.

## Data Flow

- `motivation-state.js` remains the source for score, streak, badges, daily messages, friend race state, daily insight, and weekly rhythm.
- `app.js` renders new derived data and passes race data to the share-card module.
- `share-card.js` keeps the same public share/download behavior, with optional rival fields.
- Existing app state remains backward-compatible.

## Testing

- Add unit coverage for friend race selection, daily insight, weekly rhythm, and share text.
- Update UI-copy tests for new social and Istanbul language.
- Extend browser smoke to verify the new challenge widgets render and still do not overflow.

## Self Review

- No unresolved placeholders.
- Scope is one local web-app improvement pass.
- No external publishing, secrets, account changes, or destructive actions.
- The ten decisions map to concrete UI or behavior changes.
