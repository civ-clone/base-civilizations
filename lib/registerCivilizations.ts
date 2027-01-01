import { cityNameMoves, extraCityNames } from '../roster';
import Attribute from '@civ-clone/core-civilization/Attribute';
import { AttributeRegistry } from '@civ-clone/core-civilization/AttributeRegistry';
import CityName from '@civ-clone/core-civilization/CityName';
import { CityNameRegistry } from '@civ-clone/core-civilization/CityNameRegistry';
import Civilization from '@civ-clone/core-civilization/Civilization';
import { CivilizationRegistry } from '@civ-clone/core-civilization/CivilizationRegistry';
import Leader from '@civ-clone/core-civilization/Leader';
import { LeaderRegistry } from '@civ-clone/core-civilization/LeaderRegistry';
import { ownNothing } from '../ownNothing';
import { spareCityNames } from '../spareCityNames';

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
 * A name two of them have goes to the one it belongs to (`cityNameMoves`: Babylon's list has Sumer's cities), and one that
 *  any of them has isn't a spare.
 */
export const registerCivilizations = (
  game: CivilizationRegistries,
  civilizations: [typeof Civilization, (typeof Leader)[]][],
  spares: string[] = spareCityNames
): void => {
  const types = civilizations.map(([civilization]) => civilization),
    theirs = <T extends [typeof Civilization, ...unknown[]]>(rows: T[]): T[] =>
      rows.filter(([civilization]) => types.includes(civilization));

  game.civilizations.register(...types);
  game.leaders.register(...civilizations.flatMap(([, leaders]) => leaders));

  cityNameMoves
    .filter(([, from, to]) => types.includes(from) && types.includes(to))
    .forEach(([name, from]): void =>
      game.cityNames.unregister(
        ...game.cityNames.filter(
          (entry: CityName): boolean =>
            entry.name() === name && entry.civilization() === from
        )
      )
    );

  theirs(ownNothing).forEach(([civilization, attributes, names]): void => {
    Object.entries(attributes).forEach(([name, value]): void =>
      game.attributes.register(new Attribute(civilization, name, value))
    );
    names.forEach((name, index): void =>
      game.cityNames.register(new CityName(name, civilization, index === 0))
    );
  });

  theirs(extraCityNames).forEach(([civilization, names]): void =>
    names.forEach((name): void =>
      game.cityNames.register(new CityName(name, civilization))
    )
  );

  spares
    .filter(
      (name) =>
        game.cityNames.filter((entry: CityName) => entry.name() === name)
          .length === 0
    )
    .forEach((name): void => game.cityNames.register(new CityName(name, null)));
};

export default registerCivilizations;
