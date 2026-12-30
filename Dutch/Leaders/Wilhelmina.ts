import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Dutch from '../Dutch';

export class Wilhelmina extends Leader {
  static civilization(): typeof Civilization {
    return Dutch;
  }

  name(): string {
    return 'Wilhelmina';
  }
}

export default Wilhelmina;
