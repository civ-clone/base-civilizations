import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import HolyRoman from '../HolyRoman';

export class FrederickBarbarossa extends Leader {
  static civilization(): typeof Civilization {
    return HolyRoman;
  }

  name(): string {
    return 'Frederick Barbarossa';
  }
}

export default FrederickBarbarossa;
