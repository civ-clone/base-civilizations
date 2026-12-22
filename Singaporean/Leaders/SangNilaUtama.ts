import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Singaporean from '../Singaporean';

export class SangNilaUtama extends Leader {
  static civilization(): typeof Civilization {
    return Singaporean;
  }

  name(): string {
    return 'Sang Nila Utama';
  }
}

export default SangNilaUtama;
