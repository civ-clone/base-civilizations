import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Tibetan from '../Tibetan';

export class SongtsenGampo extends Leader {
  static civilization(): typeof Civilization {
    return Tibetan;
  }

  name(): string {
    return 'Songtsen Gampo';
  }
}

export default SongtsenGampo;
