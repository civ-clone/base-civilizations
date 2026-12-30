import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Dutch from '../Dutch';

export class WilliamOfOrange extends Leader {
  static civilization(): typeof Civilization {
    return Dutch;
  }

  name(): string {
    return 'William of Orange';
  }
}

export default WilliamOfOrange;
