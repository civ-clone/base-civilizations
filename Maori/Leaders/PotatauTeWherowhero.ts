import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Maori from '../Maori';

export class PotatauTeWherowhero extends Leader {
  static civilization(): typeof Civilization {
    return Maori;
  }

  name(): string {
    return 'Pōtatau Te Wherowhero';
  }
}

export default PotatauTeWherowhero;
