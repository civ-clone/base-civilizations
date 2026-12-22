import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Ragusan from '../Ragusan';

export class RectorOfRagusa extends Leader {
  static civilization(): typeof Civilization {
    return Ragusan;
  }

  name(): string {
    return 'Rector of Ragusa';
  }
}

export default RectorOfRagusa;
