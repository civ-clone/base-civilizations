import { RosterEntry, civilizations } from './roster';
import { Carthaginian } from '@civ-clone/base-civilization-carthaginian/Carthaginian';
import { Celtic } from '@civ-clone/base-civilization-celtic/Celtic';
import Civilization from '@civ-clone/core-civilization/Civilization';
import { Persian } from '@civ-clone/base-civilization-persian/Persian';
import { Spanish } from '@civ-clone/base-civilization-spanish/Spanish';
import carthaginianAttributes from '@civ-clone/base-civilization-carthaginian/attributes';
import carthaginianCityNames from '@civ-clone/base-civilization-carthaginian/cityNames';
import celticAttributes from '@civ-clone/base-civilization-celtic/attributes';
import celticCityNames from '@civ-clone/base-civilization-celtic/cityNames';
import persianAttributes from '@civ-clone/base-civilization-persian/attributes';
import persianCityNames from '@civ-clone/base-civilization-persian/cityNames';
import spanishAttributes from '@civ-clone/base-civilization-spanish/attributes';
import spanishCityNames from '@civ-clone/base-civilization-spanish/cityNames';

/**
 * The civilizations whose packages register no names, colours or cities as they're imported, with what each would have:
 *  all of this package's, and four that have packages of their own. A game's rules register them (`registerCivilizations`).
 */
export const ownNothing: [
  civilization: typeof Civilization,
  attributes: { [name: string]: unknown },
  cityNames: string[]
][] = [
  [Carthaginian, carthaginianAttributes, carthaginianCityNames],
  [Celtic, celticAttributes, celticCityNames],
  [Persian, persianAttributes, persianCityNames],
  [Spanish, spanishAttributes, spanishCityNames],
  ...civilizations.map(
    ([civilization, , attributes, cityNames]: RosterEntry): [
      typeof Civilization,
      { [name: string]: unknown },
      string[]
    ] => [civilization, { ...attributes }, cityNames]
  ),
];

export default ownNothing;
