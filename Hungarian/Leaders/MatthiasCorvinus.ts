import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Hungarian from '../Hungarian';

export class MatthiasCorvinus extends Leader {
  static civilization(): typeof Civilization {
    return Hungarian;
  }

  name(): string {
    return 'Matthias Corvinus';
  }
}

export default MatthiasCorvinus;
