import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Sidonian from '../Sidonian';

export class EshmunazarII extends Leader {
  static civilization(): typeof Civilization {
    return Sidonian;
  }

  name(): string {
    return 'Eshmunazar II';
  }
}

export default EshmunazarII;
