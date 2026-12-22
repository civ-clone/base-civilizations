import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Timurid from '../Timurid';

export class ShahRukh extends Leader {
  static civilization(): typeof Civilization {
    return Timurid;
  }

  name(): string {
    return 'Shah Rukh';
  }
}

export default ShahRukh;
