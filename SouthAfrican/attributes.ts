import { Attributes } from '../Attributes';

/**
 * The South African civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'South African',
  nation: 'South Africa',
  colors: ['#005E38', '#FFB81C'],
  awayColors: [
    ['#001489', '#FFB81C'],
    ['#000000', '#FFB81C'],
  ],
};

export default attributes;
