import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Nepalese from '../Nepalese';

export class JungBahadurRana extends Leader {
  static civilization(): typeof Civilization {
    return Nepalese;
  }

  name(): string {
    return 'Jung Bahadur Rana';
  }
}

export default JungBahadurRana;
