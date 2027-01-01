import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import American from '@civ-clone/base-civilization-american/American';

export class FranklinDRoosevelt extends Leader {
  static civilization(): typeof Civilization {
    return American;
  }

  name(): string {
    return 'Franklin D. Roosevelt';
  }
}

export default FranklinDRoosevelt;
