import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Monegasque from '../Monegasque';

export class LouiseHippolyte extends Leader {
  static civilization(): typeof Civilization {
    return Monegasque;
  }

  name(): string {
    return 'Louise Hippolyte';
  }
}

export default LouiseHippolyte;
