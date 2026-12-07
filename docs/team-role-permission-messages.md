# Clear messages when a team role blocks an action

## Problem
A user who could see a team's links got `new row violates row-level security policy for table "links"`
when creating one. Only `owner` and `editor` may write (RLS); the likely cause is a `viewer`/`analyst`
role, not yet confirmed in the database.

## Changes
- `src/lib/db-errors.ts`: maps RLS (`42501`) and `PLAN_LIMIT:` errors to readable messages.
- Link create/edit/favorite and collection create/edit/delete/move use readable messages.
- Updates and deletes that RLS blocks silently (zero rows) no longer report success.
- Bulk import shows the real reason per row.

No database or permission changes.
