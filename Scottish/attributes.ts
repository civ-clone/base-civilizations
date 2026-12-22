import { Attributes } from '../Attributes';

/**
 * The Scottish civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Scottish',
  nation: 'Scotland',
  colors: ['#005EB8', '#FFFFFF'],
  awayColors: [
    ['#FCD116', '#C8102E'],
    ['#C8102E', '#FCD116'],
  ],
};

export default attributes;
