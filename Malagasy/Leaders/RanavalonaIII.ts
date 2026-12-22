import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Malagasy from '../Malagasy';

export class RanavalonaIII extends Leader {
  static civilization(): typeof Civilization {
    return Malagasy;
  }

  name(): string {
    return 'Ranavalona III';
  }
}

export default RanavalonaIII;
