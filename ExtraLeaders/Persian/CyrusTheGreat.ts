import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Persian from '@civ-clone/base-civilization-persian/Persian';

export class CyrusTheGreat extends Leader {
  static civilization(): typeof Civilization {
    return Persian;
  }

  name(): string {
    return 'Cyrus the Great';
  }
}

export default CyrusTheGreat;
