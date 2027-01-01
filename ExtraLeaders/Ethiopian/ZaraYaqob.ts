import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Ethiopian from '@civ-clone/base-civilization-ethiopian/Ethiopian';

export class ZaraYaqob extends Leader {
  static civilization(): typeof Civilization {
    return Ethiopian;
  }

  name(): string {
    return 'Zara Yaqob';
  }
}

export default ZaraYaqob;
