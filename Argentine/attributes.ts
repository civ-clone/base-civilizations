import { Attributes } from '../Attributes';

/**
 * The Argentine civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Argentine',
  nation: 'Argentina',
  colors: ['#74ACDF', '#843511'],
  awayColors: [
    ['#F6B40E', '#843511'],
    ['#FFFFFF', '#74ACDF'],
  ],
};

export default attributes;
