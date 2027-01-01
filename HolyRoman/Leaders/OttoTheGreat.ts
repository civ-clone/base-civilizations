import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import HolyRoman from '../HolyRoman';

export class OttoTheGreat extends Leader {
  static civilization(): typeof Civilization {
    return HolyRoman;
  }

  name(): string {
    return 'Otto the Great';
  }
}

export default OttoTheGreat;
