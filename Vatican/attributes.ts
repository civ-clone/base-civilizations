import { Attributes } from '../Attributes';

/**
 * The Vatican city state's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Vatican',
  nation: 'Vatican City',
  colors: ['#FFE000', '#B5121B'],
  awayColors: [['#FFFFFF', '#8A6D10']],
  cityStateOnly: true,
};

export default attributes;
