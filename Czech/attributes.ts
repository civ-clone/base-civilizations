import { Attributes } from '../Attributes';

/**
 * The Czech civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Czech',
  nation: 'Czechia',
  colors: ['#FFFFFF', '#11457E'],
  awayColors: [
    ['#11457E', '#FFFFFF'],
    ['#D7141A', '#FFFFFF'],
  ],
};

export default attributes;
