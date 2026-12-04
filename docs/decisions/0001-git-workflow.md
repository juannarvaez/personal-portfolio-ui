# 1. Git workflow: pull requests, squash merge and Conventional Commits

Date: 2026-12-03 · Status: Accepted

## Context

Until now, commits went straight to `main` with free-form messages. There is no CI yet, so
nothing stops a broken change from reaching `main`, and the history does not say what kind of
change each commit is.

## Options

1. **Commit directly to `main`.** Fastest for a solo project, but no checkpoint before a change
   lands.
2. **Git Flow** (`develop`, `release/*`, `hotfix/*`). Built for planned releases and several
   teams; ceremony without benefit for a site that deploys continuously.
3. **Short-lived branches, pull requests and squash merge**, with Conventional Commits checked
   by commitlint.

## Decision

Option 3. Every change goes through a pull request and lands as one squash commit whose title
follows Conventional Commits. A `commit-msg` hook runs commitlint, and `npm run check` runs every
check locally until CI exists.

## Consequences

- `main` stays releasable, and each commit on it maps to one reviewed pull request.
- The history can generate a changelog later, because every commit has a type.
- Small changes take a few more steps (branch, pull request, merge).
- The squash commit is created on GitHub, so the hook cannot check it: the pull request title
  must follow the format.
