import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import French from '@civ-clone/base-civilization-french/French';

export class CharlesDeGaulle extends Leader {
  static civilization(): typeof Civilization {
    return French;
  }

  name(): string {
    return 'Charles de Gaulle';
  }
}

export default CharlesDeGaulle;
