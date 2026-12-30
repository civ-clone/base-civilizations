import { Attributes } from '../Attributes';

/**
 * The Korean civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Korean',
  nation: 'Korea',
  colors: ['#C9D6E8', '#B3202A'],
  awayColors: [
    ['#B3202A', '#C9D6E8'],
    ['#1F3C88', '#FFFFFF'],
  ],
};

export default attributes;
