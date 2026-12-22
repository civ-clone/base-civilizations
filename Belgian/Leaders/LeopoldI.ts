import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Belgian from '../Belgian';

export class LeopoldI extends Leader {
  static civilization(): typeof Civilization {
    return Belgian;
  }

  name(): string {
    return 'Leopold I';
  }
}

export default LeopoldI;
