import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Polish from '../Polish';

export class JanIIISobieski extends Leader {
  static civilization(): typeof Civilization {
    return Polish;
  }

  name(): string {
    return 'Jan III Sobieski';
  }
}

export default JanIIISobieski;
