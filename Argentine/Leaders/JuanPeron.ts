import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Argentine from '../Argentine';

export class JuanPeron extends Leader {
  static civilization(): typeof Civilization {
    return Argentine;
  }

  name(): string {
    return 'Juan Perón';
  }
}

export default JuanPeron;
