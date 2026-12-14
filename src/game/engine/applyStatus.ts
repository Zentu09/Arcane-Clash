import { STATUSES } from "../data/statuses";
import type { Fighter, StatusId } from "../types";

// Re-applying refreshes the duration instead of stacking.
export function applyStatus(target: Fighter, id: StatusId): void {
  target.statuses = [...target.statuses.filter((s) => s.id !== id), { id, turns: STATUSES[id].turns }];
}
