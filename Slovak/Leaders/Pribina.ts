import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Slovak from '../Slovak';

export class Pribina extends Leader {
  static civilization(): typeof Civilization {
    return Slovak;
  }

  name(): string {
    return 'Pribina';
  }
}

export default Pribina;
