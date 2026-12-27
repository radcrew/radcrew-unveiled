import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import { ROLE_TEAMS, ROLE_TYPES, type JobRole } from "@/content/careers";
import { SamplePill } from "@components/SamplePill";
import { EMPTY_ROLE_FILTERS, filterRoles, type RoleFilters } from "./filter-roles";

const controlClassName =
  "min-h-12 rounded-[10px] border border-border bg-card px-3.5 text-[0.9375rem] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary";

export const OpenRoles = ({ roles }: { roles: JobRole[] }) => {
  const [filters, setFilters] = useState<RoleFilters>(EMPTY_ROLE_FILTERS);
  const visible = filterRoles(roles, filters);

  return (
    <div className="flex flex-col gap-6">
      <form role="search" aria-label="Filter roles" onSubmit={(event) => event.preventDefault()} className="flex flex-wrap gap-3">
        <div className="flex min-w-0 flex-[2_1_280px] items-center gap-2.5 rounded-[10px] border border-border bg-card px-3.5 focus-within:ring-2 focus-within:ring-primary">
          <Search aria-hidden="true" className="h-4 w-4 text-muted-foreground" />
          <label htmlFor="role-search" className="sr-only">
            Search roles
          </label>
          <input
            id="role-search"
            type="search"
            value={filters.query}
            onChange={(event) => setFilters((current) => ({ ...current, query: event.target.value }))}
            placeholder="Search by role or skill"
            className="min-h-11 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-muted-foreground"
          />
        </div>
        <label htmlFor="role-team" className="sr-only">
          Team
        </label>
        <select
          id="role-team"
          value={filters.team}
          onChange={(event) => setFilters((current) => ({ ...current, team: event.target.value as RoleFilters["team"] }))}
          className={`${controlClassName} flex-[1_1_160px]`}
        >
          <option value="all">All teams</option>
          {ROLE_TEAMS.map((team) => (
            <option key={team} value={team}>
              {team}
            </option>
          ))}
        </select>
        <label htmlFor="role-type" className="sr-only">
          Employment type
        </label>
        <select
          id="role-type"
          value={filters.type}
          onChange={(event) => setFilters((current) => ({ ...current, type: event.target.value as RoleFilters["type"] }))}
          className={`${controlClassName} flex-[1_1_160px]`}
        >
          <option value="all">All types</option>
          {ROLE_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </form>

      <p aria-live="polite" className="text-sm text-muted-foreground">
        Showing {visible.length} of {roles.length} roles
      </p>

      {visible.length > 0 ? (
        <div className="overflow-x-auto rounded-[14px] border border-border bg-card">
          <table className="w-full min-w-[720px] border-collapse text-left">
            <thead className="bg-white/[0.03] text-sm text-muted-foreground">
              <tr>
                <th scope="col" className="w-[44%] px-6 py-3.5 font-medium">
                  Role
                </th>
                <th scope="col" className="w-[18%] px-6 py-3.5 font-medium">
                  Team
                </th>
                <th scope="col" className="w-[18%] px-6 py-3.5 font-medium">
                  Location
                </th>
                <th scope="col" className="w-[20%] px-6 py-3.5 font-medium">
                  Type
                </th>
              </tr>
            </thead>
            <tbody>
              {visible.map((role) => (
                <tr key={role.slug} className="group border-t border-border transition-colors hover:bg-white/[0.03]">
                  <th scope="row" className="px-6 py-5 text-[1.1875rem] font-medium tracking-[-0.01em]">
                    <span className="flex flex-wrap items-center gap-3">
                      <Link to={`/careers/${role.slug}`} className="transition-colors hover:text-primary">
                        {role.title}
                      </Link>
                      <SamplePill note={role.sample} />
                    </span>
                  </th>
                  <td className="px-6 py-5 text-muted-foreground">{role.team}</td>
                  <td className="px-6 py-5 text-muted-foreground">{role.location}</td>
                  <td className="px-6 py-5">
                    <span className="flex items-center justify-between gap-4">
                      {role.type}
                      <ArrowRight
                        aria-hidden="true"
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="flex flex-col items-start gap-4 rounded-[14px] border border-dashed border-border bg-card p-8">
          <p className="font-medium">No roles match those filters.</p>
          <button
            type="button"
            onClick={() => setFilters(EMPTY_ROLE_FILTERS)}
            className="rounded-lg border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-white/5"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
};
