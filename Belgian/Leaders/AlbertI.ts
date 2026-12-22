import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Belgian from '../Belgian';

export class AlbertI extends Leader {
  static civilization(): typeof Civilization {
    return Belgian;
  }

  name(): string {
    return 'Albert I';
  }
}

export default AlbertI;
