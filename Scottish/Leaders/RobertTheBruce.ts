import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Scottish from '../Scottish';

export class RobertTheBruce extends Leader {
  static civilization(): typeof Civilization {
    return Scottish;
  }

  name(): string {
    return 'Robert the Bruce';
  }
}

export default RobertTheBruce;
