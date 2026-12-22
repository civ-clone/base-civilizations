import { Attributes } from '../Attributes';

/**
 * The Lithuanian civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Lithuanian',
  nation: 'the Grand Duchy of Lithuania',
  colors: ['#006A44', '#FDB913'],
  awayColors: [
    ['#C1272D', '#FFFFFF'],
    ['#FDB913', '#006A44'],
  ],
};

export default attributes;
