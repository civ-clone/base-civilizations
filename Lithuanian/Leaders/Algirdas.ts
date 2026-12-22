import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Lithuanian from '../Lithuanian';

export class Algirdas extends Leader {
  static civilization(): typeof Civilization {
    return Lithuanian;
  }

  name(): string {
    return 'Algirdas';
  }
}

export default Algirdas;
