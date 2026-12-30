import { Attributes } from '../Attributes';

/**
 * The Arabian civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Arabian',
  nation: 'Arabia',
  colors: ['#D9B65D', '#0B4F3A'],
  awayColors: [
    ['#0B4F3A', '#F4F1E1'],
    ['#F4F1E1', '#1A1A1A'],
  ],
};

export default attributes;
