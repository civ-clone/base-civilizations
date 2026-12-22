import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Yoruba from '../Yoruba';

export class Abiodun extends Leader {
  static civilization(): typeof Civilization {
    return Yoruba;
  }

  name(): string {
    return 'Abiodun';
  }
}

export default Abiodun;
