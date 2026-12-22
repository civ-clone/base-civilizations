import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import SouthAfrican from '../SouthAfrican';

export class LouisBotha extends Leader {
  static civilization(): typeof Civilization {
    return SouthAfrican;
  }

  name(): string {
    return 'Louis Botha';
  }
}

export default LouisBotha;
