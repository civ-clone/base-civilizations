import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Afghan from '../Afghan';

export class AmanullahKhan extends Leader {
  static civilization(): typeof Civilization {
    return Afghan;
  }

  name(): string {
    return 'Amanullah Khan';
  }
}

export default AmanullahKhan;
