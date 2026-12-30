import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import { RosterEntry } from './roster';
/**
 * Civilizations that `roster`'s `civilizations` will have once each has what the Civilizations add-on gives every one of
 *  those: a start on the Earth maps, and its leaders' attitudes. Until then they are here, for a game's rules that need
 *  neither from the add-on (Civilization III's).
 */
export declare const unplacedCivilizations: RosterEntry[];
/** More leaders for civilizations that are elsewhere, whose attitudes the add-on doesn't have yet either. */
export declare const unplacedLeaders: [
  typeof Civilization,
  (typeof Leader)[]
][];
