# GitHub Release Checklist

Use this before making Ada Su public on GitHub.

## Repository Basics

- Set the repository description: "Local-first water reminder and friendly challenge web app."
- Add Topics: `water-reminder`, `hydration`, `local-first`, `mobile-web`, `turkish`.
- Add the mobile screenshot to the repository preview or README when a stable image is chosen.
- Confirm the default branch is `main`.
- Confirm GitHub Pages serves the app from `https://trugurpala.github.io/ada-su/`.

## Community Profile

- Confirm README, LICENSE, CONTRIBUTING, CODE_OF_CONDUCT, SECURITY, issue templates, PR template, and test workflow appear in GitHub's community profile panel.
- Keep the README honest about the app being static, local-first, and browser-open-only for reminders.
- Pin a first issue for small copy, accessibility, or mobile layout improvements.

## Safety

- Enable private Vulnerability reporting if the repository owner account supports it.
- Do not add analytics, accounts, backend services, ads, secrets, or paid integrations without a new design pass.
- Keep shared challenge cards local and user-triggered.

## First Publish

- Run `npm.cmd test`.
- Run `npm run smoke`; the test starts and stops its own local server.
- Turn on Branch protection after the first push: require the Test workflow before merging.
- Create a short release note that frames the project as a small community gift, not a medical or health guarantee.
