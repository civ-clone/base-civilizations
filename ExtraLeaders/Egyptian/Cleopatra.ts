import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Egyptian from '@civ-clone/base-civilization-egyptian/Egyptian';

export class Cleopatra extends Leader {
  static civilization(): typeof Civilization {
    return Egyptian;
  }

  name(): string {
    return 'Cleopatra';
  }
}

export default Cleopatra;
