# Level Rooms and Dice Animation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Allow entering every level room to read its book while enforcing progression: Level 2 gameplay only after boss pass; Level 3 remains book-only, and Level 2 gameplay remains a single dice roll.

**Architecture:** Keep existing level select, book screen, progress state, and dice gate. Add Level 3 as a room/book route only, make Level 2 room accessible independent of boss completion while guarding the dice action in both renderer and controller, and render a six-face CSS cube whose final orientation is derived from the already-selected die result.

**Tech Stack:** Vanilla JavaScript modules, CSS 3D transforms, Node built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-03-level-rooms-dice-animation-design.md`

## Global Constraints

- Preserve Level 1 flow and existing quiz/boss evaluation.
- Level 2 only supports a single die toss and its animation/result.
- Level 3 may show a theory book, never a play or toss action.
- Add no dependencies; respect reduced motion and accessible result labels.

## Review Focus

- Level 2 room opened before boss must not expose a usable toss action.
- Direct controller invocation of `toss-die` before boss pass must not roll.
- Level 3 book return must return to Level 3 room, not Level 2/game.
- Each cube face orientation must map the correct die value to the visible top face.
- Reduced-motion and rapid repeated tosses must not show stale or incorrect results.

---

### Task 1: Room routing, books, and progression guard

**Files:**
- Modify: `js/core/gameController.js`
- Modify: `js/ui/renderers.js`
- Modify: `index.html` if new screen markup is required (prefer reuse existing room/book screens)
- Test: `tests/renderer.test.mjs`, `tests/session.test.mjs` or a focused controller test

**Interfaces:**
- Reuse `SCREEN.MODE_SELECT`, `SCREEN.FORMULA_BOOK`, `SCREEN.DICE_GATE`, `progress.quizCompleted`, and `progress.bossPassed`.
- Add only the minimum state needed to distinguish Level 3 room/book from Level 2, preserving book return target.

- [ ] Add failing tests for Level 2 pre-boss room/book access with disabled play action, Level 2 post-boss dice access, and Level 3 book-only/no-play UI.
- [ ] Run the focused tests and verify expected failures.
- [ ] Implement routing so choosing Level 2 enters its room before/without boss; retain boss as the Level 2 play gate after Sukar. Choosing Level 3 enters its book/room and returns there, with no game path.
- [ ] Guard Level 2 play/toss at controller boundary; retain visual disabled state before boss.
- [ ] Run focused and full test suites.

### Task 2: 3D dice roll animation

**Files:**
- Modify: `js/ui/renderers.js`
- Modify: `css/redesign.css`
- Modify: `js/core/gameController.js` only if toss concurrency/animation lifecycle needs a minimal guard
- Test: `tests/renderer.test.mjs` plus dice behavior tests in `tests/gameFlow.test.mjs` or focused test

**Interfaces:**
- Keep `drawDie()` as the source of the random result.
- Keep session `phase` and `dieResult`; animation final orientation must be deterministic from the selected result.

- [ ] Add a failing test/assertion that the rendered die has six faces and result-specific final orientation/label mapping.
- [ ] Implement a CSS 3D cube and face transforms using the existing die result; avoid new dependencies.
- [ ] Keep the existing single-roll flow, prevent repeated toss while rolling, preserve reduced-motion behavior, and avoid animating layout properties.
- [ ] Run tests, JavaScript syntax checks, and browser verification for each result value, reduced-motion, Level 2 pre/post boss, and Level 3 book-only behavior.

### Task 3: Documentation and delivery

**Files:**
- Modify: `docs/PROGRESS.md`
- Modify: `docs/ARCHITECTURE.md` and `docs/CONCEPT_GDD.md` only if the current written level unlock description is stale.

- [ ] Document new room, unlock, and Level 3 book-only behavior.
- [ ] Run `node --test tests/*.test.mjs`, `node --check` for changed JS, and `git diff --check`.
- [ ] Verify responsive browser paths and confirm remote/local repository state before reporting.
