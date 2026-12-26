import { describe, expect, it } from "vitest";
import { placeholderRoles } from "@components/home/placeholder-content";
import { EMPTY_ROLE_FILTERS, filterRoles } from "./filter-roles";

const titles = (roles: { title: string }[]) => roles.map((role) => role.title);

describe("filterRoles", () => {
  it("returns every role when no filter is set", () => {
    expect(filterRoles(placeholderRoles, EMPTY_ROLE_FILTERS)).toHaveLength(placeholderRoles.length);
  });

  it("narrows by team", () => {
    const web3 = filterRoles(placeholderRoles, { ...EMPTY_ROLE_FILTERS, team: "Web3" });
    expect(web3.length).toBeGreaterThan(0);
    expect(web3.every((role) => role.team === "Web3")).toBe(true);
  });

  it("combines team and employment type", () => {
    const result = filterRoles(placeholderRoles, { query: "", team: "Web3", type: "Contract" });
    expect(titles(result)).toEqual(["Solana Engineer (Rust)"]);
  });

  it("matches the query case-insensitively against title and requirements", () => {
    expect(titles(filterRoles(placeholderRoles, { ...EMPTY_ROLE_FILTERS, query: "  KUBERNETES " }))).toEqual([
      "Platform Engineer (Kubernetes)",
    ]);
    // "Python" only appears in the AI role's requirements, not its title.
    expect(titles(filterRoles(placeholderRoles, { ...EMPTY_ROLE_FILTERS, query: "python" }))).toEqual([
      "AI Engineer, LLM Systems",
    ]);
  });

  it("returns nothing when no role matches", () => {
    expect(filterRoles(placeholderRoles, { ...EMPTY_ROLE_FILTERS, query: "cobol" })).toEqual([]);
  });
});

describe("placeholderRoles", () => {
  it("gives every role a unique slug, since the slug is its URL", () => {
    const slugs = placeholderRoles.map((role) => role.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
