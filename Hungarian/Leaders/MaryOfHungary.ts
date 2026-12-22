import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Hungarian from '../Hungarian';

export class MaryOfHungary extends Leader {
  static civilization(): typeof Civilization {
    return Hungarian;
  }

  name(): string {
    return 'Mary of Hungary';
  }
}

export default MaryOfHungary;
