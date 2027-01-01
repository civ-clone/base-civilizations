import { Babylonian } from '@civ-clone/base-civilization-babylonian/Babylonian';
import CityName from '@civ-clone/core-civilization/CityName';
import { AttributeRegistry } from '@civ-clone/core-civilization/AttributeRegistry';
import { CityNameRegistry } from '@civ-clone/core-civilization/CityNameRegistry';
import Civilization from '@civ-clone/core-civilization/Civilization';
import { CivilizationRegistry } from '@civ-clone/core-civilization/CivilizationRegistry';
import { Gilgamesh } from '../Sumerian/Leaders/Gilgamesh';
import Leader from '@civ-clone/core-civilization/Leader';
import { LeaderRegistry } from '@civ-clone/core-civilization/LeaderRegistry';
import { Spanish } from '@civ-clone/base-civilization-spanish/Spanish';
import { Sumerian } from '../Sumerian/Sumerian';
import { expect } from 'chai';
import { extraCityNames } from '../roster';
import { ownNothing } from '../ownNothing';
import { registerCivilizations } from '../lib/registerCivilizations';
import { spareCityNames } from '../spareCityNames';

const setUp = (
  civilizations: [typeof Civilization, (typeof Leader)[]][],
  spares?: string[]
) => {
  const game = {
    attributes: new AttributeRegistry(),
    cityNames: new CityNameRegistry(),
    civilizations: new CivilizationRegistry(),
    leaders: new LeaderRegistry(),
  };

  // As its package does, as it's imported.
  ['Babylon', 'Ur'].forEach((name, index) =>
    game.cityNames.register(new CityName(name, Babylonian, index === 0))
  );
  registerCivilizations(game, civilizations, spares);

  return {
    game,
    names: (civilization: typeof Civilization | null): string[] =>
      game.cityNames
        .filter((entry: CityName) => entry.civilization() === civilization)
        .map((entry: CityName) => entry.name()),
  };
};

describe('registerCivilizations', (): void => {
  it('registers a rule set’s civilizations and leaders in its order', (): void => {
    const { game } = setUp([
      [Sumerian, [Gilgamesh]],
      [Spanish, []],
    ]);

    expect(game.civilizations.entries().map(({ name }) => name)).to.deep.equal([
      'Sumerian',
      'Spanish',
    ]);
    expect(game.leaders.entries().map(({ name }) => name)).to.deep.equal([
      'Gilgamesh',
    ]);
  });

  it('has the names and colours of those whose packages register none', (): void => {
    const { game, names } = setUp([[Spanish, []]]);

    expect(names(Spanish)).to.deep.equal(
      ownNothing.find(([civilization]) => civilization === Spanish)![2]
    );
    expect(
      game.cityNames
        .filter((entry: CityName) => entry.capital())
        .map((entry: CityName) => entry.name())
    ).to.deep.equal(['Babylon', names(Spanish)[0]]);
    expect(
      game.attributes
        .filter((attribute) => attribute.civilization() === Spanish)
        .map((attribute) => attribute.name())
    ).to.include.members(['people', 'nation', 'colors']);
    // Nothing of a civilization that isn't there.
    expect(names(Sumerian)).to.deep.equal([]);
  });

  it('gives a name two have to the one it belongs to, and only where both are there', (): void => {
    expect(setUp([[Babylonian, []]]).names(Babylonian)).to.include('Ur');

    const { names } = setUp([
      [Babylonian, []],
      [Sumerian, [Gilgamesh]],
    ]);

    expect(names(Babylonian)).not.to.include('Ur');
    expect(names(Sumerian)).to.include('Ur');
  });

  it('adds the names a civilization’s own list is short of, after its own', (): void => {
    const [civilization, extra] = extraCityNames[0],
      { names } = setUp([[civilization, []]]);

    expect(names(civilization).slice(-extra.length)).to.deep.equal(extra);
    expect(
      setUp([])
        .names(civilization)
        .filter((name) => extra.includes(name))
    ).to.deep.equal([]);
  });

  it('has names for anybody that are nobody’s', (): void => {
    expect(setUp([], ['Ur', 'Oslo']).names(null)).to.deep.equal(['Oslo']);
    expect(setUp([]).names(null)).to.deep.equal(spareCityNames);
  });
});
