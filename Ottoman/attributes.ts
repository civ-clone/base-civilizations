import { Attributes } from '../Attributes';

/**
 * The Ottoman civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 *
 * Turquoise, the colour of Iznik's tiles, comes before the flag's red, which is all but Canada's.
 */
export const attributes: Attributes = {
  people: 'Ottoman',
  nation: 'The Ottomans',
  colors: ['#0E808C', '#FFFFFF'],
  awayColors: [
    ['#E30A17', '#FFFFFF'],
    ['#1E7F3C', '#FFFFFF'],
    ['#FFFFFF', '#1E7F3C'],
  ],
};

export default attributes;
