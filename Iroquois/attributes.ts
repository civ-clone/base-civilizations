import { Attributes } from '../Attributes';

/**
 * The Iroquois civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Iroquois',
  nation: 'The Haudenosaunee',
  colors: ['#7F6BC4', '#F2F0E6'],
  awayColors: [
    ['#F2F0E6', '#4B3B8F'],
    ['#4B3B8F', '#F2F0E6'],
  ],
};

export default attributes;
