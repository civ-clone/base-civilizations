import { Attributes } from '../Attributes';

/**
 * The Irish civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Irish',
  nation: 'Ireland',
  colors: ['#169B62', '#FFFFFF'],
  awayColors: [
    ['#169B62', '#FF883E'],
    ['#0A3A7A', '#E8B90F'],
  ],
};

export default attributes;
