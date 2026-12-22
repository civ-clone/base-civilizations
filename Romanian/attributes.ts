import { Attributes } from '../Attributes';

/**
 * The Romanian civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Romanian',
  nation: 'Romania',
  colors: ['#002B7F', '#FCD116'],
  awayColors: [
    ['#FCD116', '#CE1126'],
    ['#CE1126', '#FCD116'],
  ],
};

export default attributes;
