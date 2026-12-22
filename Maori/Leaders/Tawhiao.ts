import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Maori from '../Maori';

export class Tawhiao extends Leader {
  static civilization(): typeof Civilization {
    return Maori;
  }

  name(): string {
    return 'Tāwhiao';
  }
}

export default Tawhiao;
