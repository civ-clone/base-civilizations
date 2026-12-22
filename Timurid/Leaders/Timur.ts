import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Timurid from '../Timurid';

export class Timur extends Leader {
  static civilization(): typeof Civilization {
    return Timurid;
  }

  name(): string {
    return 'Timur';
  }
}

export default Timur;
