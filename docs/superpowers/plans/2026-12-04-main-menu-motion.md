# Main Menu Motion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add subtle motion to the existing main-menu orbit and coin illustrations without changing its static design.

**Architecture:** CSS-only keyframes in `css/redesign.css`, gated by `#main-menu.is-active`; reduced-motion users receive no decorative motion. No markup or JS changes.

**Tech Stack:** Existing CSS, Node built-in test runner, browser preview.

**Spec:** `docs/superpowers/specs/2026-12-04-main-menu-motion-design.md`

## Global Constraints

- Preserve current style and static layout.
- Add no dependencies, assets, HTML, or JavaScript.
- Run only while the main menu is active; disable under `prefers-reduced-motion: reduce`.

## Review Focus

- Reduced-motion disables every added loop.
- Moving coins stay within the existing exhibit on phone viewports.
- Navigating away removes the animation by selector gating.

---

### Task 1: Animate existing main-menu illustrations

**Files:**
- Modify: `css/redesign.css`
- Test: `tests/main-menu-motion.test.mjs`

- [ ] Add a test for active-screen selector gating, both coin and orbit animations, and reduced-motion override; run it and confirm it fails.
- [ ] Add minimal CSS keyframes for slow orbit rotation and distinct gentle coin floats; gate all selectors on `#main-menu.is-active` and disable them under reduced motion.
- [ ] Run focused test, full `node --test tests/*.test.mjs`, and `git diff --check`.
- [ ] Verify localhost at desktop and mobile widths, then report the preview URL and test result.
