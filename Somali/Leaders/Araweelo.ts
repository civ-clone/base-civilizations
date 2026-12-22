import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Somali from '../Somali';

export class Araweelo extends Leader {
  static civilization(): typeof Civilization {
    return Somali;
  }

  name(): string {
    return 'Araweelo';
  }
}

export default Araweelo;
