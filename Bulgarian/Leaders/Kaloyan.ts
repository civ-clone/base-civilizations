import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Bulgarian from '../Bulgarian';

export class Kaloyan extends Leader {
  static civilization(): typeof Civilization {
    return Bulgarian;
  }

  name(): string {
    return 'Kaloyan';
  }
}

export default Kaloyan;
