import { Attributes } from '../Attributes';

/**
 * The Tuvan civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Tuvan',
  nation: 'Tuva',
  colors: ['#0099D8', '#FFFFFF'],
  awayColors: [
    ['#0099D8', '#1B1B1B'],
    ['#FFE000', '#0066B3'],
  ],
};

export default attributes;
