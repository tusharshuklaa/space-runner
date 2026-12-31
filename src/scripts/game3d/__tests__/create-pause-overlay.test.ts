import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import createPauseOverlay from "../create-pause-overlay";

interface MockEl {
  tagName: string;
  className: string;
  textContent: string;
  type?: string;
  children: MockEl[];
  attributes: Map<string, string>;
  listeners: Map<string, ((e: unknown) => void)[]>;
  focusCalls: number;
  blurCalls: number;
  removed: boolean;
  classList: {
    add: (c: string) => void;
    remove: (c: string) => void;
    contains: (c: string) => boolean;
  };
  setAttribute: (k: string, v: string) => void;
  getAttribute: (k: string) => string | undefined;
  append: (...nodes: MockEl[]) => void;
  appendChild: (node: MockEl) => void;
  addEventListener: (type: string, fn: (e: unknown) => void) => void;
  removeEventListener: (type: string, fn: (e: unknown) => void) => void;
  focus: () => void;
  blur: () => void;
  remove: () => void;
}

const makeEl = (tag: string): MockEl => {
  const classes = new Set<string>();
  const el: MockEl = {
    tagName: tag.toUpperCase(),
    className: "",
    textContent: "",
    children: [],
    attributes: new Map(),
    listeners: new Map(),
    focusCalls: 0,
    blurCalls: 0,
    removed: false,
    classList: {
      add: (c) => {
        for (const part of c.split(/\s+/)) if (part) classes.add(part);
      },
      remove: (c) => {
        for (const part of c.split(/\s+/)) classes.delete(part);
      },
      contains: (c) => classes.has(c) || el.className.split(/\s+/).includes(c),
    },
    setAttribute: (k, v) => {
      el.attributes.set(k, v);
    },
    getAttribute: (k) => el.attributes.get(k),
    append: (...nodes) => {
      el.children.push(...nodes);
    },
    appendChild: (node) => {
      el.children.push(node);
    },
    addEventListener: (type, fn) => {
      const list = el.listeners.get(type) ?? [];
      list.push(fn);
      el.listeners.set(type, list);
    },
    removeEventListener: (type, fn) => {
      const list = el.listeners.get(type) ?? [];
      el.listeners.set(
        type,
        list.filter((item) => item !== fn),
      );
    },
    focus: () => {
      el.focusCalls += 1;
    },
    blur: () => {
      el.blurCalls += 1;
    },
    remove: () => {
      el.removed = true;
    },
  };
  return el;
};

describe("createPauseOverlay", () => {
  const prevDocument = globalThis.document;
  let docListeners: Map<string, ((e: unknown) => void)[]>;

  beforeEach(() => {
    docListeners = new Map();
    Object.assign(globalThis, {
      document: {
        createElement: (tag: string) => makeEl(tag),
        addEventListener: (type: string, fn: (e: unknown) => void) => {
          const list = docListeners.get(type) ?? [];
          list.push(fn);
          docListeners.set(type, list);
        },
        removeEventListener: (type: string, fn: (e: unknown) => void) => {
          const list = docListeners.get(type) ?? [];
          docListeners.set(
            type,
            list.filter((item) => item !== fn),
          );
        },
      },
    });
  });

  afterEach(() => {
    Object.assign(globalThis, { document: prevDocument });
  });

  test("exposes modal dialog semantics, traps Tab/Shift+Tab on Resume while visible, and cleans up on hide/dispose", () => {
    const parent = makeEl("body");
    let resumeCalls = 0;
    const overlayApi = createPauseOverlay(parent as unknown as HTMLElement, () => {
      resumeCalls += 1;
    });

    const section = parent.children[0];
    expect(section.getAttribute("role")).toBe("dialog");
    expect(section.getAttribute("aria-modal")).toBe("true");
    const card = section.children[0];
    const resumeBtn = card.children[1];
    expect(resumeBtn.textContent).toBe("Resume");

    // Seed classList.contains("hidden") as real DOM does from className.
    section.className = "pauseOverlay";
    section.classList.add("hidden");

    overlayApi.show();
    expect(section.classList.contains("hidden")).toBe(false);
    expect(resumeBtn.focusCalls).toBe(1);

    const dispatchTab = (shiftKey: boolean) => {
      let prevented = false;
      for (const fn of docListeners.get("keydown") ?? []) {
        fn({
          key: "Tab",
          shiftKey,
          preventDefault: () => {
            prevented = true;
          },
        });
      }
      return prevented;
    };

    expect(dispatchTab(false)).toBe(true);
    expect(resumeBtn.focusCalls).toBe(2);
    expect(dispatchTab(true)).toBe(true);
    expect(resumeBtn.focusCalls).toBe(3);

    // Clicking Resume triggers callback.
    for (const fn of resumeBtn.listeners.get("click") ?? []) fn({});
    expect(resumeCalls).toBe(1);

    // Hiding detaches keydown listener and blurs Resume.
    overlayApi.hide();
    expect(section.classList.contains("hidden")).toBe(true);
    expect(resumeBtn.blurCalls).toBe(1);
    expect(dispatchTab(false)).toBe(false);

    overlayApi.dispose();
    expect(section.removed).toBe(true);
  });
});
