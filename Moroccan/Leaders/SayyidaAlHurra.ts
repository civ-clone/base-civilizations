import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Moroccan from '../Moroccan';

export class SayyidaAlHurra extends Leader {
  static civilization(): typeof Civilization {
    return Moroccan;
  }

  name(): string {
    return 'Sayyida al-Hurra';
  }
}

export default SayyidaAlHurra;
