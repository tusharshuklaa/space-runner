import { expect, test } from "bun:test";
import getRunShortcutAction from "../get-run-shortcut-action";

test("S starts or restarts from idle and game over", () => {
  expect(getRunShortcutAction({ key: "s", phase: "idle", paused: false, blocked: false })).toBe(
    "start",
  );
  expect(getRunShortcutAction({ key: "S", phase: "gameover", paused: false, blocked: false })).toBe(
    "start",
  );
});

test("S pauses countdown or play and resumes the paused Run", () => {
  expect(
    getRunShortcutAction({ key: "s", phase: "countdown", paused: false, blocked: false }),
  ).toBe("pause");
  expect(getRunShortcutAction({ key: "s", phase: "playing", paused: false, blocked: false })).toBe(
    "pause",
  );
  expect(getRunShortcutAction({ key: "s", phase: "playing", paused: true, blocked: false })).toBe(
    "resume",
  );
});

test("S is ignored during dying, when a control is blocked, and on repeats", () => {
  expect(
    getRunShortcutAction({ key: "s", phase: "dying", paused: false, blocked: false }),
  ).toBeUndefined();
  expect(
    getRunShortcutAction({ key: "s", phase: "idle", paused: false, blocked: true }),
  ).toBeUndefined();
  expect(
    getRunShortcutAction({ key: "s", phase: "idle", paused: false, blocked: false, repeat: true }),
  ).toBeUndefined();
  expect(
    getRunShortcutAction({ key: "r", phase: "idle", paused: false, blocked: false }),
  ).toBeUndefined();
  expect(
    getRunShortcutAction({ key: "Space", phase: "playing", paused: false, blocked: false }),
  ).toBeUndefined();
  expect(
    getRunShortcutAction({ key: undefined, phase: "idle", paused: false, blocked: false }),
  ).toBeUndefined();
});
