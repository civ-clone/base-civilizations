/**
 * A civilization's attributes, as `base-civilization-*` packages have registered theirs.
 *
 * - `people`: what one of them is called, and what is theirs.
 * - `nation`: what they are called together (a city state's is its city).
 * - `colors`: the first fills a unit's shield and a city's tile; the second is the shield's edge and the city. Taken
 *    from the flag first, then the coat of arms, then an older flag, then a colour people associate with them.
 * - `awayColors`: other pairs from the same sources, for a game that seats two civilizations whose colours are too
 *    alike.
 * - `cityStateOnly`: a single city, which only ever plays as a city state.
 */
export interface Attributes {
  people: string;
  nation: string;
  colors: [string, string];
  awayColors: [string, string][];
  cityStateOnly?: true;
}

export default Attributes;
