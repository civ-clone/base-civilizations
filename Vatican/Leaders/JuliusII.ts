import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Vatican from '../Vatican';

export class JuliusII extends Leader {
  static civilization(): typeof Civilization {
    return Vatican;
  }

  name(): string {
    return 'Julius II';
  }
}

export default JuliusII;
