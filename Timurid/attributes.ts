import { Attributes } from '../Attributes';

/**
 * The Timurid civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Timurid',
  nation: 'the Timurid Empire',
  colors: ['#1F3F8F', '#3EC1C9'],
  awayColors: [
    ['#3EC1C9', '#1F3F8F'],
    ['#3F6FB0', '#F0F0F0'],
  ],
};

export default attributes;
