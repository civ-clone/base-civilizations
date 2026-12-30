import { Attributes } from '../Attributes';

/**
 * The Byzantine civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Byzantine',
  nation: 'Byzantium',
  colors: ['#A8145A', '#E8C468'],
  awayColors: [
    ['#E8C468', '#7A1F5C'],
    ['#5C1A6B', '#E8C468'],
  ],
};

export default attributes;
