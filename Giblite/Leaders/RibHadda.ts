import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Giblite from '../Giblite';

export class RibHadda extends Leader {
  static civilization(): typeof Civilization {
    return Giblite;
  }

  name(): string {
    return 'Rib-Hadda';
  }
}

export default RibHadda;
