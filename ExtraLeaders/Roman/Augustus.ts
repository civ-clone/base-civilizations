import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Roman from '@civ-clone/base-civilization-roman/Roman';

export class Augustus extends Leader {
  static civilization(): typeof Civilization {
    return Roman;
  }

  name(): string {
    return 'Augustus';
  }
}

export default Augustus;
