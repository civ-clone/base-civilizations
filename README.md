# base-civilizations

Civilizations for civ-clone beyond those with a `base-civilization-*` package of their own, from the city states of
later Civilization games, Civilization V's mostly (civ-clone/web-renderer#2298). Like `base-civilization-spanish`, it
registers nothing: a game's rules (the Civilizations add-on, say) register what they want from `roster`.

- `civilizations`: 43 civilizations, each `[Civilization, leaders, attributes, cityNames]`, the capital first.
- `cityStates`: 8 single cities (Venice, Monaco, …), whose attributes say `cityStateOnly`: they only ever play as city
  states.
- `extraLeaders`: more leaders for civilizations of other packages (Boudica for the Celts, Peter the Great for the
  Russians, …).
- `cityNameMoves` and `extraCityNames`: names another package's civilization has that belong to one of these (Sumer's
  cities, which the Babylonian list has), and more names for those (Babylon's own).

`registerCivilizations(game, [[Civilization, leaders], …])` (`lib/registerCivilizations`) registers a rule set's own
civilizations, with the names, colours and cities of those whose packages register none (`ownNothing`), and city names for
anybody (`spareCityNames`).

`unplaced` has eight of the civilizations (Arabian, Byzantine, Dutch, Hittite, Iroquois, Korean, Mayan and Ottoman) and
some of the leaders again, where they were before `roster` had them: Civilization III's rules take them from there. Use
`roster` in anything new.

Each civilization's `attributes` has `people`, `nation`, `colors` (fill, then edge, from the flag first) and
`awayColors`, other pairs from the same sources for a game whose colours would otherwise clash.

The leaders are mostly rulers or heads of state, at least two for each civilization where history gives them, including a
woman wherever one ruled; no one living is included. The others led in another way: Joan of Arc and Henry the
Navigator, the founders of the Haudenosaunee and their speaker Canasatego, Puduhepa and Theodora (Justinian's empress),
who governed beside their husbands, and Kösem Sultan and the Holy Roman Empire's Theophanu, who were regents.

`roster` imports every civilization it lists, so a game using it needs its peer dependencies installed: the
`base-civilization-*` packages whose civilizations get extra leaders or lend and borrow city names.
