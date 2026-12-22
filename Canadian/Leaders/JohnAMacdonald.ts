import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Canadian from '../Canadian';

export class JohnAMacdonald extends Leader {
  static civilization(): typeof Civilization {
    return Canadian;
  }

  name(): string {
    return 'John A. Macdonald';
  }
}

export default JohnAMacdonald;
