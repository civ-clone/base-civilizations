import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Hormuzi from '../Hormuzi';

export class TuranShah extends Leader {
  static civilization(): typeof Civilization {
    return Hormuzi;
  }

  name(): string {
    return 'Turan Shah';
  }
}

export default TuranShah;
