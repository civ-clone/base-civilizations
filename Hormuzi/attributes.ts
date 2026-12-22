import { Attributes } from '../Attributes';

/**
 * The Hormuzi city state's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Hormuzi',
  nation: 'Hormuz',
  colors: ['#B7410E', '#F2E3C6'],
  awayColors: [['#F2E3C6', '#B7410E']],
  cityStateOnly: true,
};

export default attributes;
