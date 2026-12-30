import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Mayan from '../Mayan';

export class KinichJanaabPakal extends Leader {
  static civilization(): typeof Civilization {
    return Mayan;
  }

  name(): string {
    return 'K’inich Janaab’ Pakal';
  }
}

export default KinichJanaabPakal;
