import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Singaporean from '../Singaporean';

export class LeeKuanYew extends Leader {
  static civilization(): typeof Civilization {
    return Singaporean;
  }

  name(): string {
    return 'Lee Kuan Yew';
  }
}

export default LeeKuanYew;
