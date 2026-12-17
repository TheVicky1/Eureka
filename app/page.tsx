/**
 * `/` — the home page, which is the workspace itself: the same shell
 * `/workspace` renders, entered with the sidebar folded (see
 * `defaultNavCollapsed`). The classic OpenMAIC home is gone; there is no
 * fallback to it.
 *
 * The workspace keeps its own URLs: once something is open the shell mirrors
 * it to `/workspace?…`, so existing deep links and their query keep working.
 * `/workspace` redirects here when the workbench gate is off, so this page
 * must never redirect back.
 */
import { WorkspaceEntry } from '@/components/workbench/WorkspaceEntry';

export default function Page() {
  return <WorkspaceEntry />;
}
