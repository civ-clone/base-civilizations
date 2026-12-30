import { Attributes } from '../Attributes';

/**
 * The Hittite civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Hittite',
  nation: 'Hatti',
  colors: ['#7A6A53', '#F0E2C0'],
  awayColors: [
    ['#9ED0C4', '#5E4B3C'],
    ['#F0E2C0', '#5E4B3C'],
  ],
};

export default attributes;
