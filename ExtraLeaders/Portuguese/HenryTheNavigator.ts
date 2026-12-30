import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Portuguese from '../../Portuguese/Portuguese';

export class HenryTheNavigator extends Leader {
  static civilization(): typeof Civilization {
    return Portuguese;
  }

  name(): string {
    return 'Henry the Navigator';
  }
}

export default HenryTheNavigator;
