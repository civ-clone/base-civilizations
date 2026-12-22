import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Sumerian from '../Sumerian';

export class Shulgi extends Leader {
  static civilization(): typeof Civilization {
    return Sumerian;
  }

  name(): string {
    return 'Shulgi';
  }
}

export default Shulgi;
