import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Sioux from '@civ-clone/base-civilization-sioux/Sioux';

export class RedCloud extends Leader {
  static civilization(): typeof Civilization {
    return Sioux;
  }

  name(): string {
    return 'Red Cloud';
  }
}

export default RedCloud;
