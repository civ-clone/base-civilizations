import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Monegasque from '../Monegasque';

export class AlbertIOfMonaco extends Leader {
  static civilization(): typeof Civilization {
    return Monegasque;
  }

  name(): string {
    return 'Albert I of Monaco';
  }
}

export default AlbertIOfMonaco;
