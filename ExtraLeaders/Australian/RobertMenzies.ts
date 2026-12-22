import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Australian from '@civ-clone/base-civilization-australian/Australian';

export class RobertMenzies extends Leader {
  static civilization(): typeof Civilization {
    return Australian;
  }

  name(): string {
    return 'Robert Menzies';
  }
}

export default RobertMenzies;
