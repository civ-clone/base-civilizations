import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Hungarian from '../Hungarian';

export class LajosKossuth extends Leader {
  static civilization(): typeof Civilization {
    return Hungarian;
  }

  name(): string {
    return 'Lajos Kossuth';
  }
}

export default LajosKossuth;
