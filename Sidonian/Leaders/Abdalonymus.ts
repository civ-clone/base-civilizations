import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Sidonian from '../Sidonian';

export class Abdalonymus extends Leader {
  static civilization(): typeof Civilization {
    return Sidonian;
  }

  name(): string {
    return 'Abdalonymus';
  }
}

export default Abdalonymus;
