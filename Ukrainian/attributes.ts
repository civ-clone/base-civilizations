import { Attributes } from '../Attributes';

/**
 * The Ukrainian civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Ukrainian',
  nation: 'Ukraine',
  colors: ['#0057B7', '#FFD700'],
  awayColors: [
    ['#FFD700', '#0057B7'],
    ['#0057B7', '#FFFFFF'],
  ],
};

export default attributes;
