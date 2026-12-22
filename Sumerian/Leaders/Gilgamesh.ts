import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Sumerian from '../Sumerian';

export class Gilgamesh extends Leader {
  static civilization(): typeof Civilization {
    return Sumerian;
  }

  name(): string {
    return 'Gilgamesh';
  }
}

export default Gilgamesh;
