import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Yoruba from '../Yoruba';

export class Orompoto extends Leader {
  static civilization(): typeof Civilization {
    return Yoruba;
  }

  name(): string {
    return 'Orompoto';
  }
}

export default Orompoto;
