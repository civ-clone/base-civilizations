import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Sumerian from '../Sumerian';

export class Kubaba extends Leader {
  static civilization(): typeof Civilization {
    return Sumerian;
  }

  name(): string {
    return 'Kubaba';
  }
}

export default Kubaba;
