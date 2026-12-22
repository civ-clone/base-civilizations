import { Attributes } from '../Attributes';

/**
 * The Sumerian civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Sumerian',
  nation: 'Sumer',
  colors: ['#A33B20', '#F3EBDD'],
  awayColors: [
    ['#26619C', '#F3EBDD'],
    ['#1F4E80', '#D4AF37'],
  ],
};

export default attributes;
