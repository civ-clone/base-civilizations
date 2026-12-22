import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Persian from '@civ-clone/base-civilization-persian/Persian';

export class Boran extends Leader {
  static civilization(): typeof Civilization {
    return Persian;
  }

  name(): string {
    return 'Boran';
  }
}

export default Boran;
