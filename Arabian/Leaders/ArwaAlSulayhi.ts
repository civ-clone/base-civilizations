import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Arabian from '../Arabian';

export class ArwaAlSulayhi extends Leader {
  static civilization(): typeof Civilization {
    return Arabian;
  }

  name(): string {
    return 'Arwa al-Sulayhi';
  }
}

export default ArwaAlSulayhi;
