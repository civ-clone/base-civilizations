import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Venetian from '../Venetian';

export class FrancescoFoscari extends Leader {
  static civilization(): typeof Civilization {
    return Venetian;
  }

  name(): string {
    return 'Francesco Foscari';
  }
}

export default FrancescoFoscari;
