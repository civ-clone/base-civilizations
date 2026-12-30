import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Ottoman from '../Ottoman';

export class KosemSultan extends Leader {
  static civilization(): typeof Civilization {
    return Ottoman;
  }

  name(): string {
    return 'Kösem Sultan';
  }
}

export default KosemSultan;
