// Turns raw Supabase/Postgres errors into messages a user can act on.

type DbError = { code?: string; message?: string };

export const NO_EDIT_PERMISSION =
  "Your role in this team is view-only. Ask the team owner to make you an Editor, or switch to another team.";

export function friendlyDbError(error: DbError, fallback: string): string {
  if (error.message?.includes("PLAN_LIMIT:")) {
    return error.message.replace(/^.*PLAN_LIMIT:\s*/, "");
  }
  // 42501 = insufficient_privilege, raised when a row-level security policy rejects a write.
  if (error.code === "42501") return NO_EDIT_PERMISSION;
  return error.message || fallback;
}
