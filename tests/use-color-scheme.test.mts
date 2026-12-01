import { afterEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  getSnapshot,
  toggleColorScheme,
  useColorScheme,
} from "../hooks/use-color-scheme.ts";

const originalWindow = globalThis.window;
const originalDocument = globalThis.document;

function mockDom({
  systemDark = true,
  initialStored = null as string | null,
  throwOnStorage = false,
} = {}) {
  const store = new Map<string, string>();
  if (initialStored) store.set("color-scheme", initialStored);

  let metaContent = "light dark";
  const dispatched: string[] = [];

  const localStorage = {
    getItem(key: string) {
      if (throwOnStorage) throw new Error("blocked");
      return store.get(key) ?? null;
    },
    setItem(key: string, val: string) {
      if (throwOnStorage) throw new Error("blocked");
      store.set(key, val);
    },
    removeItem(key: string) {
      if (throwOnStorage) throw new Error("blocked");
      store.delete(key);
    },
  };

  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      localStorage,
      matchMedia: () => ({ matches: systemDark }),
      dispatchEvent: (ev: Event) => {
        dispatched.push(ev.type);
        return true;
      },
    },
  });

  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: {
      querySelector: (sel: string) =>
        sel === 'meta[name="color-scheme"]'
          ? {
              setAttribute(_name: string, val: string) {
                metaContent = val;
              },
            }
          : null,
    },
  });

  return {
    store,
    dispatched,
    getMetaContent: () => metaContent,
  };
}

afterEach(() => {
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: originalWindow,
  });
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: originalDocument,
  });
});

describe("useColorScheme", () => {
  it("falls back to system preference and updates meta tag on toggle", () => {
    const dom = mockDom({ systemDark: true });
    assert.equal(getSnapshot(), "dark");

    toggleColorScheme();
    assert.equal(dom.store.get("color-scheme"), "light");
    assert.equal(dom.getMetaContent(), "light");
    assert.deepEqual(dom.dispatched, ["color-scheme-change"]);
    assert.equal(getSnapshot(), "light");

    toggleColorScheme();
    assert.equal(dom.store.has("color-scheme"), false);
    assert.equal(dom.getMetaContent(), "light dark");
    assert.equal(getSnapshot(), "dark");
  });

  it("handles blocked localStorage without throwing", () => {
    const dom = mockDom({ systemDark: false, throwOnStorage: true });
    assert.equal(getSnapshot(), "light");
    assert.doesNotThrow(() => toggleColorScheme());
    assert.equal(dom.getMetaContent(), "dark");
    assert.deepEqual(dom.dispatched, ["color-scheme-change"]);
  });

  it("renders deterministic dark snapshot on the server", () => {
    function Probe() {
      const { scheme } = useColorScheme();
      return React.createElement("span", null, scheme);
    }
    const html = renderToStaticMarkup(React.createElement(Probe));
    assert.equal(html, "<span>dark</span>");
  });
});
