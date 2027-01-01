import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Portuguese from '../Portuguese';

export class JoaoII extends Leader {
  static civilization(): typeof Civilization {
    return Portuguese;
  }

  name(): string {
    return 'João II';
  }
}

export default JoaoII;
