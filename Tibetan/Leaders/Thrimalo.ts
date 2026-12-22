import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Tibetan from '../Tibetan';

export class Thrimalo extends Leader {
  static civilization(): typeof Civilization {
    return Tibetan;
  }

  name(): string {
    return 'Thrimalö';
  }
}

export default Thrimalo;
