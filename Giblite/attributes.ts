import { Attributes } from '../Attributes';

/**
 * The Giblite city state's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Giblite',
  nation: 'Byblos',
  colors: ['#00A651', '#FFFFFF'],
  awayColors: [['#7B2D6B', '#F2E3C6']],
  cityStateOnly: true,
};

export default attributes;
