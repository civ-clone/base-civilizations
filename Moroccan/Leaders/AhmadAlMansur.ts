import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Moroccan from '../Moroccan';

export class AhmadAlMansur extends Leader {
  static civilization(): typeof Civilization {
    return Moroccan;
  }

  name(): string {
    return 'Ahmad al-Mansur';
  }
}

export default AhmadAlMansur;
