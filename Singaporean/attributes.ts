import { Attributes } from '../Attributes';

/**
 * The Singaporean city state's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Singaporean',
  nation: 'Singapore',
  colors: ['#EF3340', '#FFFFFF'],
  awayColors: [
    ['#012169', '#EF3340'],
    ['#FFFFFF', '#EF3340'],
  ],
  cityStateOnly: true,
};

export default attributes;
