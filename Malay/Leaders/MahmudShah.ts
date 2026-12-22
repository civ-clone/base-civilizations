import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Malay from '../Malay';

export class MahmudShah extends Leader {
  static civilization(): typeof Civilization {
    return Malay;
  }

  name(): string {
    return 'Mahmud Shah';
  }
}

export default MahmudShah;
