import type { Fighter, StatusId } from "../types";

export const hasStatus = (fighter: Fighter, id: StatusId) => fighter.statuses.some((s) => s.id === id);
