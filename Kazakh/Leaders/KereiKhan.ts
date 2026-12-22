import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Kazakh from '../Kazakh';

export class KereiKhan extends Leader {
  static civilization(): typeof Civilization {
    return Kazakh;
  }

  name(): string {
    return 'Kerei Khan';
  }
}

export default KereiKhan;
