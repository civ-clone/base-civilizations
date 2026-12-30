import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Byzantine from '../Byzantine';

export class BasilII extends Leader {
  static civilization(): typeof Civilization {
    return Byzantine;
  }

  name(): string {
    return 'Basil II';
  }
}

export default BasilII;
