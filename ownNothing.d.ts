import Civilization from '@civ-clone/core-civilization/Civilization';
/**
 * The civilizations whose packages register no names, colours or cities as they're imported, with what each would have:
 *  all of this package's, and four that have packages of their own. A game's rules register them (`registerCivilizations`).
 */
export declare const ownNothing: [
  civilization: typeof Civilization,
  attributes: {
    [name: string]: unknown;
  },
  cityNames: string[]
][];
export default ownNothing;
