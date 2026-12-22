import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Canadian from '../Canadian';

export class WilfridLaurier extends Leader {
  static civilization(): typeof Civilization {
    return Canadian;
  }

  name(): string {
    return 'Wilfrid Laurier';
  }
}

export default WilfridLaurier;
