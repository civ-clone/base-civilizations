import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Bulgarian from '../Bulgarian';

export class IvanAsenII extends Leader {
  static civilization(): typeof Civilization {
    return Bulgarian;
  }

  name(): string {
    return 'Ivan Asen II';
  }
}

export default IvanAsenII;
