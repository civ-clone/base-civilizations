import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Arabian from '../Arabian';

export class Saladin extends Leader {
  static civilization(): typeof Civilization {
    return Arabian;
  }

  name(): string {
    return 'Saladin';
  }
}

export default Saladin;
