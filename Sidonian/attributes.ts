import { Attributes } from '../Attributes';

/**
 * The Sidonian city state's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Sidonian',
  nation: 'Sidon',
  colors: ['#7B1F5C', '#FFFFFF'],
  awayColors: [
    ['#FFFFFF', '#007A3D'],
    ['#ED1C24', '#FFFFFF'],
  ],
  cityStateOnly: true,
};

export default attributes;
