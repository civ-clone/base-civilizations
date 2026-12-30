import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Hittite from '../Hittite';

export class HattusiliI extends Leader {
  static civilization(): typeof Civilization {
    return Hittite;
  }

  name(): string {
    return 'Hattusili I';
  }
}

export default HattusiliI;
