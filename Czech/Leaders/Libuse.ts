import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Czech from '../Czech';

export class Libuse extends Leader {
  static civilization(): typeof Civilization {
    return Czech;
  }

  name(): string {
    return 'Libuše';
  }
}

export default Libuse;
