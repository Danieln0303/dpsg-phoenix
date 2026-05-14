import { expect, test, describe } from "bun:test";
import { cn } from "./utils";

describe("cn utility", () => {
  test("merges class names", () => {
    expect(cn("px-2", "py-2")).toBe("px-2 py-2");
  });

  test("handles conditional classes", () => {
    expect(cn("px-2", true && "py-2", false && "p-4")).toBe("px-2 py-2");
  });

  test("handles objects", () => {
    expect(cn({ "px-2": true, "py-2": false })).toBe("px-2");
  });

  test("handles arrays", () => {
    expect(cn(["px-2", "py-2"])).toBe("px-2 py-2");
  });

  test("merges tailwind classes correctly", () => {
    expect(cn("px-2 py-2", "p-4")).toBe("p-4");
  });

  test("handles complex merging", () => {
    expect(cn("text-red-500 bg-blue-500", "text-green-500")).toBe(
      "bg-blue-500 text-green-500",
    );
  });

  test("handles undefined and null", () => {
    expect(cn("px-2", undefined, null, "py-2")).toBe("px-2 py-2");
  });
});
