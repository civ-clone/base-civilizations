import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Iroquois from '../Iroquois';

export class Canasatego extends Leader {
  static civilization(): typeof Civilization {
    return Iroquois;
  }

  name(): string {
    return 'Canasatego';
  }
}

export default Canasatego;
