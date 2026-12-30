import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Byzantine from '../Byzantine';

export class Theodora extends Leader {
  static civilization(): typeof Civilization {
    return Byzantine;
  }

  name(): string {
    return 'Theodora';
  }
}

export default Theodora;
