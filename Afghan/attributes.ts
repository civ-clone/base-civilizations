import { Attributes } from '../Attributes';

/**
 * The Afghan civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Afghan',
  nation: 'Afghanistan',
  colors: ['#007A36', '#000000'],
  awayColors: [
    ['#D32011', '#000000'],
    ['#007A36', '#FFFFFF'],
  ],
};

export default attributes;
