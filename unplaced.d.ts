import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import { RosterEntry } from './roster';
/**
 * The eight civilizations that were here before `roster` had them, which Civilization III's rules take from here: the
 *  same entries as `roster`'s `civilizations`.
 *
 * @deprecated take them from `roster`.
 */
export declare const unplacedCivilizations: RosterEntry[];
/**
 * The leaders that were here before `roster` had them.
 *
 * @deprecated take them from `roster`'s `extraLeaders`, and the Portuguese from its `civilizations`.
 */
export declare const unplacedLeaders: [
  typeof Civilization,
  (typeof Leader)[]
][];
