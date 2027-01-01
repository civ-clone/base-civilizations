import { AttributeRegistry } from '@civ-clone/core-civilization/AttributeRegistry';
import { CityNameRegistry } from '@civ-clone/core-civilization/CityNameRegistry';
import Civilization from '@civ-clone/core-civilization/Civilization';
import { CivilizationRegistry } from '@civ-clone/core-civilization/CivilizationRegistry';
import Leader from '@civ-clone/core-civilization/Leader';
import { LeaderRegistry } from '@civ-clone/core-civilization/LeaderRegistry';
/** The registries this fills, named after `Game`'s slots, so a rule set can pass its game. */
export interface CivilizationRegistries {
  attributes: AttributeRegistry;
  cityNames: CityNameRegistry;
  civilizations: CivilizationRegistry;
  leaders: LeaderRegistry;
}
/**
 * A rule set's own civilizations and their leaders, in the order given, into `game`'s registries: with the names, colours
 *  and cities of those whose packages register none, and `spares`, city names for anybody.
 *
 * The names `cityNameMoves` has go from one of them to the other (Babylon's list has Sumer's cities), and one that any of
 *  them has isn't a spare. Others that two lists share stay in both.
 *
 * It's for a game with no other civilizations yet, once: what adds to those of a rule set looks at what they have first,
 *  as the civilizations add-on does.
 */
export declare const registerCivilizations: (
  game: CivilizationRegistries,
  civilizations: [typeof Civilization, (typeof Leader)[]][],
  spares?: string[]
) => void;
export default registerCivilizations;
