import { Attributes } from '../Attributes';

/**
 * The Tibetan civilization's attributes: a game's rules register them (core-civilization's
 *  `AttributeRegistry`), as nothing here registers itself. See `Attributes`.
 */
export const attributes: Attributes = {
  people: 'Tibetan',
  nation: 'the Tibetan Empire',
  colors: ['#F2A900', '#6B1F1F'],
  awayColors: [
    ['#6B1F1F', '#F2A900'],
    ['#1B3F94', '#FFD100'],
  ],
};

export default attributes;
