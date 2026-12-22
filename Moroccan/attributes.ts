import { Attributes } from '../Attributes';

/**
 * The Moroccan civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Moroccan',
  nation: 'Morocco',
  colors: ['#E03A3E', '#00331A'],
  awayColors: [
    ['#00331A', '#E03A3E'],
    ['#006233', '#F2E8D5'],
  ],
};

export default attributes;
