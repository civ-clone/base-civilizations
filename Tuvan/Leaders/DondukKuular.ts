import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Tuvan from '../Tuvan';

export class DondukKuular extends Leader {
  static civilization(): typeof Civilization {
    return Tuvan;
  }

  name(): string {
    return 'Donduk Kuular';
  }
}

export default DondukKuular;
