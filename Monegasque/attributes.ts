import { Attributes } from '../Attributes';

/**
 * The Monégasque city state's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Monégasque',
  nation: 'Monaco',
  colors: ['#CE1126', '#FFFFFF'],
  awayColors: [['#FFFFFF', '#CE1126']],
  cityStateOnly: true,
};

export default attributes;
