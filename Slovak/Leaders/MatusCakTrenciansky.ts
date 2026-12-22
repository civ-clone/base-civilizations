import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Slovak from '../Slovak';

export class MatusCakTrenciansky extends Leader {
  static civilization(): typeof Civilization {
    return Slovak;
  }

  name(): string {
    return 'Matúš Čák Trenčiansky';
  }
}

export default MatusCakTrenciansky;
