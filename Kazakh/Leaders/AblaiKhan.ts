import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Kazakh from '../Kazakh';

export class AblaiKhan extends Leader {
  static civilization(): typeof Civilization {
    return Kazakh;
  }

  name(): string {
    return 'Ablai Khan';
  }
}

export default AblaiKhan;
