import type { JobRole, RoleTeam, RoleType } from "@components/home/placeholder-content";

export type RoleFilters = {
  query: string;
  team: RoleTeam | "all";
  type: RoleType | "all";
};

export const EMPTY_ROLE_FILTERS: RoleFilters = { query: "", team: "all", type: "all" };

/**
 * Narrows the open roles by team, employment type and a free-text query. The
 * query matches the title, team, summary and requirements, case-insensitively,
 * so "rust" finds the Solana role even though Rust only appears in its title.
 */
export const filterRoles = (roles: JobRole[], { query, team, type }: RoleFilters): JobRole[] => {
  const needle = query.trim().toLowerCase();
  return roles.filter(
    (role) =>
      (team === "all" || role.team === team) &&
      (type === "all" || role.type === type) &&
      (!needle ||
        [role.title, role.team, role.summary, ...role.requirements].some((text) => text.toLowerCase().includes(needle))),
  );
};
