import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Hormuzi from '../Hormuzi';

export class BahauddinAyaz extends Leader {
  static civilization(): typeof Civilization {
    return Hormuzi;
  }

  name(): string {
    return 'Bahauddin Ayaz';
  }
}

export default BahauddinAyaz;
