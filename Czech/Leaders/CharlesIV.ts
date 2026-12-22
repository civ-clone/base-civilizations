import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Czech from '../Czech';

export class CharlesIV extends Leader {
  static civilization(): typeof Civilization {
    return Czech;
  }

  name(): string {
    return 'Charles IV';
  }
}

export default CharlesIV;
