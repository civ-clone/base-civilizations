import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Canadian from '../Canadian';

export class LesterBPearson extends Leader {
  static civilization(): typeof Civilization {
    return Canadian;
  }

  name(): string {
    return 'Lester B. Pearson';
  }
}

export default LesterBPearson;
