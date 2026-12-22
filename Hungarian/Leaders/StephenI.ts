import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Hungarian from '../Hungarian';

export class StephenI extends Leader {
  static civilization(): typeof Civilization {
    return Hungarian;
  }

  name(): string {
    return 'Stephen I';
  }
}

export default StephenI;
