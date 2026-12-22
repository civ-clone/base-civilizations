import Attributes from './Attributes';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
/** A civilization, its leaders, its attributes and its city names, the capital first. */
export type RosterEntry = [
  typeof Civilization,
  (typeof Leader)[],
  Attributes,
  string[]
];
/**
 * The civilizations this package brings, in a fixed order: a game registering them should keep it, as a random draw
 *  picks from the registry in that order. New ones go at the end.
 */
export declare const civilizations: RosterEntry[];
/** Single cities, which only ever play as city states (`cityStateOnly`), in a fixed order as above. */
export declare const cityStates: RosterEntry[];
/** More leaders for civilizations of other packages, for a game that has them. */
export declare const extraLeaders: [typeof Civilization, (typeof Leader)[]][];
/**
 * City names another civilization's package gives it that one of these has too: a game with both should give the name
 *  to the second, so no two cities share it (Sumer's cities, which the Babylonian list has, say, or Kyzyl, the Tuvans'
 *  capital, which the Russian list has).
 */
export declare const cityNameMoves: [
  string,
  typeof Civilization,
  typeof Civilization
][];
/** More city names for civilizations of other packages, after their own, for a game that has them. */
export declare const extraCityNames: [typeof Civilization, string[]][];
