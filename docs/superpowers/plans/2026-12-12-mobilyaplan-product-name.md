# MobilyaPlan Product Name Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Keep MobilyaPlan as the product name on every English surface and make the test suite discover tests automatically.

**Architecture:** A shared locale-independent `ProductWordmark` owns wordmark markup. Behavior tests render the logo, App shell, and BlogPortal through React SSR and inspect translations plus SEO/JSON-LD. A Node script discovers all test files so no hand-maintained list can drift.

**Tech Stack:** Astro 5, React 19 SSR, TypeScript, Node test runner with `tsx`.

**Spec:** `docs/superpowers/specs/2026-12-12-mobilyaplan-product-name-design.md`

## Global Constraints

- Product name is exactly `MobilyaPlan` in Turkish and English.
- Preserve lowercase furnituredraw host compatibility.
- Do not change pricing, checkout, legal, or visual design.
- Do not commit generated `dist/`.
- Keep durable docs under `docs/superpowers/`; ignore ephemeral `.superpowers/` workspace files.

## Tasks

### Task 1: Pin the product name across all surfaces

- [x] Add failing translation, SEO/JSON-LD, logo, App shell, BlogPortal, and shared-wordmark tests.
- [x] Replace the remaining BlogPortal alias with `ProductWordmark`.
- [x] Clean retired aliases from unused legacy templates and comments.
- [x] Verify 45 tests, typecheck, build, alias scan, and static Turkish/English HTML.
- [x] Capture before/after QA evidence from fork `main` to the branch.
- [x] Commit `test: pin MobilyaPlan branding across every surface`.

### Task 2: Improve test discovery and track durable docs

- [x] Replace the hardcoded test list with `scripts/run-tests.mjs`.
- [x] Commit the `.superpowers/` ignore rule for ephemeral workspace files.
- [x] Add the spec and plan under `docs/superpowers/`.
- [x] Run `npm test`, typecheck, and build after the script change.
- [x] Commit and push the review follow-up to the fork PR.

### Task 3: Release after approval

- [ ] Obtain approval before merging or deploying.
- [ ] Verify the production `/en` and BlogPortal surfaces after deployment.
