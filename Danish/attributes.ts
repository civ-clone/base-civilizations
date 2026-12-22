import { Attributes } from '../Attributes';

/**
 * The Danish civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Danish',
  nation: 'Denmark',
  colors: ['#C8102E', '#FFFFFF'],
  awayColors: [
    ['#FFFFFF', '#C8102E'],
    ['#0B3D91', '#F2C300'],
  ],
};

export default attributes;
