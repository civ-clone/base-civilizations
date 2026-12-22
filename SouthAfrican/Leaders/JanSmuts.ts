import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import SouthAfrican from '../SouthAfrican';

export class JanSmuts extends Leader {
  static civilization(): typeof Civilization {
    return SouthAfrican;
  }

  name(): string {
    return 'Jan Smuts';
  }
}

export default JanSmuts;
