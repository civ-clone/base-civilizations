import { Attributes } from '../Attributes';

/**
 * The Nepalese civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Nepalese',
  nation: 'Nepal',
  colors: ['#DC143C', '#00153F'],
  awayColors: [
    ['#00153F', '#DC143C'],
    ['#DC143C', '#FFFFFF'],
  ],
};

export default attributes;
