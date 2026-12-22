import { Attributes } from '../Attributes';

/**
 * The Latvian civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Latvian',
  nation: 'Latvia',
  colors: ['#9E3039', '#FFFFFF'],
  awayColors: [
    ['#FFFFFF', '#9E3039'],
    ['#1F3F7A', '#F2C200'],
  ],
};

export default attributes;
