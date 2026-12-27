import { describe, expect, it } from "vitest";
import { crew } from "./crew";

describe("crew", () => {
  it("lists each member once, keyed by GitHub handle", () => {
    const handles = crew.map((member) => member.handle);
    expect(new Set(handles).size).toBe(handles.length);
    for (const handle of handles) expect(handle).toMatch(/^[A-Za-z0-9-]+$/);
  });

  it("names Rad Code as the CEO", () => {
    const ceo = crew.find((member) => member.handle === "heyradcode");
    expect(ceo?.name).toBe("Rad Code");
    expect(ceo?.role).toMatch(/CEO/);
  });
});
