import { Attributes } from '../Attributes';

/**
 * The Scottish civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Scottish',
  nation: 'Scotland',
  colors: ['#FCD116', '#C8102E'],
  awayColors: [
    ['#005EB8', '#FFFFFF'],
    ['#C8102E', '#FCD116'],
  ],
};

export default attributes;
