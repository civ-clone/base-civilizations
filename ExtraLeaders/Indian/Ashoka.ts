import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Indian from '@civ-clone/base-civilization-indian/Indian';

export class Ashoka extends Leader {
  static civilization(): typeof Civilization {
    return Indian;
  }

  name(): string {
    return 'Ashoka';
  }
}

export default Ashoka;
