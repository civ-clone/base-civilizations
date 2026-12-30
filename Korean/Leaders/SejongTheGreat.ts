import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Korean from '../Korean';

export class SejongTheGreat extends Leader {
  static civilization(): typeof Civilization {
    return Korean;
  }

  name(): string {
    return 'Sejong the Great';
  }
}

export default SejongTheGreat;
