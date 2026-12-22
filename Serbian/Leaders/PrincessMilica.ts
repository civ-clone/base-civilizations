import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Serbian from '../Serbian';

export class PrincessMilica extends Leader {
  static civilization(): typeof Civilization {
    return Serbian;
  }

  name(): string {
    return 'Princess Milica';
  }
}

export default PrincessMilica;
