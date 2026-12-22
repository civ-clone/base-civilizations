import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Danish from '../Danish';

export class ValdemarI extends Leader {
  static civilization(): typeof Civilization {
    return Danish;
  }

  name(): string {
    return 'Valdemar I';
  }
}

export default ValdemarI;
