import { Attributes } from '../Attributes';

/**
 * The Maya civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Maya',
  nation: 'The Maya',
  colors: ['#3EC1B0', '#7B2D26'],
  awayColors: [
    ['#7B2D26', '#3EC1B0'],
    ['#F0E2C0', '#7B2D26'],
  ],
};

export default attributes;
