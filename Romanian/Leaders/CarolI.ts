import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Romanian from '../Romanian';

export class CarolI extends Leader {
  static civilization(): typeof Civilization {
    return Romanian;
  }

  name(): string {
    return 'Carol I';
  }
}

export default CarolI;
