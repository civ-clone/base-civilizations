import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Mongol from '@civ-clone/base-civilization-mongol/Mongol';

export class KublaiKhan extends Leader {
  static civilization(): typeof Civilization {
    return Mongol;
  }

  name(): string {
    return 'Kublai Khan';
  }
}

export default KublaiKhan;
