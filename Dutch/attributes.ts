import { Attributes } from '../Attributes';

/**
 * The Dutch civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Dutch',
  nation: 'The Netherlands',
  colors: ['#FF7F11', '#1F3A70'],
  awayColors: [
    ['#1F3A70', '#FF7F11'],
    ['#AE1C28', '#FFFFFF'],
  ],
};

export default attributes;
