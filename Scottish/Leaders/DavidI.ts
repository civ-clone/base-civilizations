import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Scottish from '../Scottish';

export class DavidI extends Leader {
  static civilization(): typeof Civilization {
    return Scottish;
  }

  name(): string {
    return 'David I';
  }
}

export default DavidI;
