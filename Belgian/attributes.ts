import { Attributes } from '../Attributes';

/**
 * The Belgian civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Belgian',
  nation: 'Belgium',
  colors: ['#2D2926', '#FDDA24'],
  awayColors: [
    ['#EF3340', '#2D2926'],
    ['#FDDA24', '#EF3340'],
  ],
};

export default attributes;
