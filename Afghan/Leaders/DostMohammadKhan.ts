import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Afghan from '../Afghan';

export class DostMohammadKhan extends Leader {
  static civilization(): typeof Civilization {
    return Afghan;
  }

  name(): string {
    return 'Dost Mohammad Khan';
  }
}

export default DostMohammadKhan;
