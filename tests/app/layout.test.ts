import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

describe("RootLayout", () => {
  it("tolerates browser extensions adding attributes to the body before hydration", () => {
    const source = readFileSync(resolve("app/layout.tsx"), "utf8");

    expect(source).toContain("<body suppressHydrationWarning>");
  });
});
