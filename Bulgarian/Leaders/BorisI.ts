import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Bulgarian from '../Bulgarian';

export class BorisI extends Leader {
  static civilization(): typeof Civilization {
    return Bulgarian;
  }

  name(): string {
    return 'Boris I';
  }
}

export default BorisI;
