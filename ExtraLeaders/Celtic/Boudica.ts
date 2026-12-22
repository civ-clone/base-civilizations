import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Celtic from '@civ-clone/base-civilization-celtic/Celtic';

export class Boudica extends Leader {
  static civilization(): typeof Civilization {
    return Celtic;
  }

  name(): string {
    return 'Boudica';
  }
}

export default Boudica;
