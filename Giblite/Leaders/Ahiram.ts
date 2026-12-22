import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Giblite from '../Giblite';

export class Ahiram extends Leader {
  static civilization(): typeof Civilization {
    return Giblite;
  }

  name(): string {
    return 'Ahiram';
  }
}

export default Ahiram;
