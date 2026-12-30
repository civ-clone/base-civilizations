import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Mayan from '../Mayan';

export class LadySixSky extends Leader {
  static civilization(): typeof Civilization {
    return Mayan;
  }

  name(): string {
    return 'Lady Six Sky';
  }
}

export default LadySixSky;
