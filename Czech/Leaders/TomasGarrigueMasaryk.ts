import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Czech from '../Czech';

export class TomasGarrigueMasaryk extends Leader {
  static civilization(): typeof Civilization {
    return Czech;
  }

  name(): string {
    return 'Tomáš Garrigue Masaryk';
  }
}

export default TomasGarrigueMasaryk;
