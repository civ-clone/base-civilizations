import { Attributes } from '../Attributes';

/**
 * The Colombian civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Colombian',
  nation: 'Colombia',
  colors: ['#FCD116', '#003893'],
  awayColors: [
    ['#003893', '#FCD116'],
    ['#CE1126', '#FCD116'],
  ],
};

export default attributes;
