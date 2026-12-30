import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Iroquois from '../Iroquois';

export class Jigonhsasee extends Leader {
  static civilization(): typeof Civilization {
    return Iroquois;
  }

  name(): string {
    return 'Jigonhsasee';
  }
}

export default Jigonhsasee;
