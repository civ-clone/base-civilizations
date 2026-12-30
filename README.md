# base-civilizations

Civilizations for civ-clone beyond those with a `base-civilization-*` package of their own, from the city states of
later Civilization games, Civilization V's mostly (civ-clone/web-renderer#2298). Like `base-civilization-spanish`, it
registers nothing: a game's rules (the Civilizations add-on, say) register what they want from `roster`.

- `civilizations`: 34 civilizations, each `[Civilization, leaders, attributes, cityNames]`, the capital first.
- `cityStates`: 8 single cities (Venice, Monaco, …), whose attributes say `cityStateOnly`: they only ever play as city
  states.
- `extraLeaders`: more leaders for civilizations of other packages (Boudica for the Celts, Dido for Carthage, …).
- `cityNameMoves` and `extraCityNames`: names another package's civilization has that belong to one of these (Sumer's
  cities, which the Babylonian list has), and more names for those (Babylon's own).

`unplaced` has 8 more civilizations (Arabian, Byzantine, Dutch, Hittite, Iroquois, Korean, Mayan and Ottoman) and more
leaders for three others, for Civilization III's rules (civ-clone/web-renderer#2548). They move to `roster` once the
Civilizations add-on has a start on the Earth maps and attitudes for them.

Each civilization's `attributes` has `people`, `nation`, `colors` (fill, then edge, from the flag first) and
`awayColors`, other pairs from the same sources for a game whose colours would otherwise clash.

The leaders are rulers or heads of state (Joan of Arc, Henry the Navigator and the founders of the Haudenosaunee apart), at least two for each civilization where history gives them, including a woman
wherever one ruled; no one living is included.

`roster` imports every civilization it lists, so a game using it needs its peer dependencies installed: the
`base-civilization-*` packages whose civilizations get extra leaders or lend and borrow city names.
