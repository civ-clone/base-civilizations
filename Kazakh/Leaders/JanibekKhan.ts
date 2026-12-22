import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Kazakh from '../Kazakh';

export class JanibekKhan extends Leader {
  static civilization(): typeof Civilization {
    return Kazakh;
  }

  name(): string {
    return 'Janibek Khan';
  }
}

export default JanibekKhan;
