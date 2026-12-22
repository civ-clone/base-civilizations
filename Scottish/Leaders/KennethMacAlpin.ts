import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Scottish from '../Scottish';

export class KennethMacAlpin extends Leader {
  static civilization(): typeof Civilization {
    return Scottish;
  }

  name(): string {
    return 'Kenneth MacAlpin';
  }
}

export default KennethMacAlpin;
