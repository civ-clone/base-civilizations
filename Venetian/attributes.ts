import { Attributes } from '../Attributes';

/**
 * The Venetian city state's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Venetian',
  nation: 'Venice',
  colors: ['#8F0A1A', '#F2C200'],
  awayColors: [['#F2C200', '#8F0A1A']],
  cityStateOnly: true,
};

export default attributes;
