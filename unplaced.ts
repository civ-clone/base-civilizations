import Arabian from './Arabian/Arabian';
import Byzantine from './Byzantine/Byzantine';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Cleopatra from './ExtraLeaders/Egyptian/Cleopatra';
import Dutch from './Dutch/Dutch';
import Egyptian from '@civ-clone/base-civilization-egyptian/Egyptian';
import French from '@civ-clone/base-civilization-french/French';
import Hatshepsut from './ExtraLeaders/Egyptian/Hatshepsut';
import HenryTheNavigator from './ExtraLeaders/Portuguese/HenryTheNavigator';
import Hittite from './Hittite/Hittite';
import Iroquois from './Iroquois/Iroquois';
import JoanOfArc from './ExtraLeaders/French/JoanOfArc';
import Korean from './Korean/Korean';
import Leader from '@civ-clone/core-civilization/Leader';
import LouisXIV from './ExtraLeaders/French/LouisXIV';
import Mayan from './Mayan/Mayan';
import Ottoman from './Ottoman/Ottoman';
import Portuguese from './Portuguese/Portuguese';
import { RosterEntry, civilizations } from './roster';

const placed: (typeof Civilization)[] = [
  Arabian,
  Byzantine,
  Dutch,
  Hittite,
  Iroquois,
  Korean,
  Mayan,
  Ottoman,
];

/**
 * The eight civilizations that were here before `roster` had them, which Civilization III's rules take from here: the
 *  same entries as `roster`'s `civilizations`.
 *
 * @deprecated take them from `roster`.
 */
export const unplacedCivilizations: RosterEntry[] = civilizations.filter(
  ([CivilizationType]) => placed.includes(CivilizationType)
);

/**
 * The leaders that were here before `roster` had them.
 *
 * @deprecated take them from `roster`'s `extraLeaders`, and the Portuguese from its `civilizations`.
 */
export const unplacedLeaders: [typeof Civilization, (typeof Leader)[]][] = [
  [Egyptian, [Cleopatra, Hatshepsut]],
  [French, [JoanOfArc, LouisXIV]],
  [Portuguese, [HenryTheNavigator]],
];
