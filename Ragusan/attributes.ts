import { Attributes } from '../Attributes';

/**
 * The Ragusan city state's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Ragusan',
  nation: 'Ragusa',
  colors: ['#FFFFFF', '#C8102E'],
  awayColors: [['#C8102E', '#FFFFFF']],
  cityStateOnly: true,
};

export default attributes;
