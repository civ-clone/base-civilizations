import { Attributes } from '../Attributes';

/**
 * The Malay civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Malay',
  nation: 'the Malacca Sultanate',
  colors: ['#010066', '#FFCC00'],
  awayColors: [
    ['#CC0001', '#FFFFFF'],
    ['#FFCC00', '#010066'],
  ],
};

export default attributes;
