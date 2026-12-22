import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Danish from '../Danish';

export class MargaretI extends Leader {
  static civilization(): typeof Civilization {
    return Danish;
  }

  name(): string {
    return 'Margaret I';
  }
}

export default MargaretI;
