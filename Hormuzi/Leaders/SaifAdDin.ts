import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Hormuzi from '../Hormuzi';

export class SaifAdDin extends Leader {
  static civilization(): typeof Civilization {
    return Hormuzi;
  }

  name(): string {
    return 'Saif ad-Din';
  }
}

export default SaifAdDin;
