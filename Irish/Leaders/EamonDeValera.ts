import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Irish from '../Irish';

export class EamonDeValera extends Leader {
  static civilization(): typeof Civilization {
    return Irish;
  }

  name(): string {
    return 'Éamon de Valera';
  }
}

export default EamonDeValera;
