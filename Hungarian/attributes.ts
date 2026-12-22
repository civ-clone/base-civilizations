import { Attributes } from '../Attributes';

/**
 * The Hungarian civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Hungarian',
  nation: 'Hungary',
  colors: ['#477050', '#FFFFFF'],
  awayColors: [
    ['#CE2939', '#FFFFFF'],
    ['#FFFFFF', '#477050'],
  ],
};

export default attributes;
