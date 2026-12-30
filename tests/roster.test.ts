import {
  RosterEntry,
  cityNameMoves,
  cityStates,
  civilizations,
  extraCityNames,
  extraLeaders,
} from '../roster';
import { unplacedCivilizations, unplacedLeaders } from '../unplaced';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import { expect } from 'chai';
import { typeNameOf } from '@civ-clone/core-data-object/DataObject';

const colour = /^#[0-9A-F]{6}$/;

const all: RosterEntry[] = [
  ...civilizations,
  ...cityStates,
  ...unplacedCivilizations,
];

describe('roster', (): void => {
  it('has 34 civilizations, 8 city states and 8 civilizations with no start on the Earth yet', (): void => {
    expect(civilizations).to.have.length(34);
    expect(cityStates).to.have.length(8);
    expect(unplacedCivilizations).to.have.length(8);
  });

  it('has each civilization once, extending Civilization directly and saved by its own name', (): void => {
    expect(
      new Set(all.map(([CivilizationType]) => CivilizationType)).size
    ).to.equal(all.length);

    all.forEach(([CivilizationType]): void => {
      expect(Object.getPrototypeOf(CivilizationType)).to.equal(Civilization);
      expect(typeNameOf(CivilizationType)).to.equal(CivilizationType.name);
    });
  });

  it('gives every class a name no other has, so a save can tell them apart', (): void => {
    const names = [
      ...all.map(([CivilizationType]) => CivilizationType.name),
      ...all.flatMap(([, leaders]) =>
        leaders.map((LeaderType) => LeaderType.name)
      ),
      ...[...extraLeaders, ...unplacedLeaders].flatMap(([, leaders]) =>
        leaders.map((LeaderType) => LeaderType.name)
      ),
    ];

    expect(new Set(names).size).to.equal(names.length);
  });

  it('has leaders for each, at least two for each civilization, belonging to it', (): void => {
    all.forEach(([CivilizationType, leaders]): void => {
      expect(leaders.length, CivilizationType.name).to.be.at.least(
        cityStates.some(([CityState]) => CityState === CivilizationType) ? 1 : 2
      );

      leaders.forEach((LeaderType): void => {
        expect(Object.getPrototypeOf(LeaderType)).to.equal(Leader);
        expect(LeaderType.civilization()).to.equal(CivilizationType);
        expect(new LeaderType().name()).to.be.a('string').and.not.equal('');
      });
    });
  });

  it('has extra leaders belonging to the civilization they are listed with', (): void => {
    [...extraLeaders, ...unplacedLeaders].forEach(
      ([CivilizationType, leaders]): void => {
        expect(leaders).to.not.be.empty;
        leaders.forEach((LeaderType): void => {
          expect(Object.getPrototypeOf(LeaderType)).to.equal(Leader);
          expect(LeaderType.civilization()).to.equal(CivilizationType);
        });
      }
    );
  });

  it('has a people, a nation, two colours and away colours for each', (): void => {
    all.forEach(([CivilizationType, , attributes]): void => {
      expect(attributes.people, CivilizationType.name)
        .to.be.a('string')
        .and.not.equal('');
      expect(attributes.nation, CivilizationType.name)
        .to.be.a('string')
        .and.not.equal('');
      expect(attributes.colors).to.have.length(2);
      [attributes.colors, ...attributes.awayColors].forEach((pair): void => {
        expect(pair).to.have.length(2);
        pair.forEach((value) =>
          expect(value, CivilizationType.name).to.match(colour)
        );
        expect(pair[0], CivilizationType.name).to.not.equal(pair[1]);
      });
    });
  });

  it('marks city states, and only city states, city-state only, with their one city', (): void => {
    [...civilizations, ...unplacedCivilizations].forEach(
      ([, , attributes]) => expect(attributes.cityStateOnly).to.be.undefined
    );
    cityStates.forEach(([CivilizationType, , attributes, cityNames]): void => {
      expect(attributes.cityStateOnly, CivilizationType.name).to.equal(true);
      expect(cityNames).to.eql([attributes.nation]);
    });
  });

  it('has at least 20 city names for each civilization, none repeated anywhere in the roster', (): void => {
    [...civilizations, ...unplacedCivilizations].forEach(
      ([CivilizationType, , , cityNames]) =>
        expect(cityNames.length, CivilizationType.name).to.be.at.least(20)
    );

    const names = [
      ...all.flatMap(([, , , cityNames]) => cityNames),
      ...extraCityNames.flatMap(([, cityNames]) => cityNames),
    ];

    expect(names.filter((name, index) => names.indexOf(name) !== index)).to.eql(
      []
    );
    names.forEach((name) =>
      expect(name.trim()).to.equal(name).and.not.equal('')
    );
  });

  it('moves names only to a roster civilization that has them', (): void => {
    cityNameMoves.forEach(([name, From, To]): void => {
      const [, , , cityNames] = all.find(
        ([CivilizationType]) => CivilizationType === To
      )!;

      expect(cityNames, name).to.include(name);
      expect(From).to.not.equal(To);
    });
  });
});
