import { Attributes } from '../Attributes';

/**
 * The Canadian civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Canadian',
  nation: 'Canada',
  colors: ['#D80621', '#FFFFFF'],
  awayColors: [
    ['#1F6E43', '#FFFFFF'],
    ['#FFFFFF', '#D80621'],
  ],
};

export default attributes;
