import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Ottoman from '../Ottoman';

export class MehmedII extends Leader {
  static civilization(): typeof Civilization {
    return Ottoman;
  }

  name(): string {
    return 'Mehmed II';
  }
}

export default MehmedII;
