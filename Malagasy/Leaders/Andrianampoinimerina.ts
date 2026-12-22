import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Malagasy from '../Malagasy';

export class Andrianampoinimerina extends Leader {
  static civilization(): typeof Civilization {
    return Malagasy;
  }

  name(): string {
    return 'Andrianampoinimerina';
  }
}

export default Andrianampoinimerina;
