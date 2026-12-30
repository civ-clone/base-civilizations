import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Hittite from '../Hittite';

export class SuppiluliumaI extends Leader {
  static civilization(): typeof Civilization {
    return Hittite;
  }

  name(): string {
    return 'Suppiluliuma I';
  }
}

export default SuppiluliumaI;
