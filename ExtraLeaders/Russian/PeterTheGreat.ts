import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Russian from '@civ-clone/base-civilization-russian/Russian';

export class PeterTheGreat extends Leader {
  static civilization(): typeof Civilization {
    return Russian;
  }

  name(): string {
    return 'Peter the Great';
  }
}

export default PeterTheGreat;
