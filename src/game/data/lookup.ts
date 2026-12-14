import { AFFINITIES } from "./affinities";
import { BATTLEFIELDS } from "./battlefields";
import { WEAPONS } from "./weapons";

export const getAffinity = (id: string) => AFFINITIES.find((a) => a.id === id)!;
export const getWeapon = (id: string) => WEAPONS.find((w) => w.id === id)!;
export const getBattlefield = (id: string) => BATTLEFIELDS.find((b) => b.id === id)!;
