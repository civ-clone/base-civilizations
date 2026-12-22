import { Attributes } from '../Attributes';

/**
 * The Malagasy civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Malagasy',
  nation: 'the Merina Kingdom',
  colors: ['#FFFFFF', '#007E3A'],
  awayColors: [
    ['#007E3A', '#FFFFFF'],
    ['#B92B0D', '#FFFFFF'],
  ],
};

export default attributes;
