import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Irish from '../Irish';

export class MichaelCollins extends Leader {
  static civilization(): typeof Civilization {
    return Irish;
  }

  name(): string {
    return 'Michael Collins';
  }
}

export default MichaelCollins;
