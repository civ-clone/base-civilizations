import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Ukrainian from '../Ukrainian';

export class IvanMazepa extends Leader {
  static civilization(): typeof Civilization {
    return Ukrainian;
  }

  name(): string {
    return 'Ivan Mazepa';
  }
}

export default IvanMazepa;
