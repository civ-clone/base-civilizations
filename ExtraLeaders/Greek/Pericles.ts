import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Greek from '@civ-clone/base-civilization-greek/Greek';

export class Pericles extends Leader {
  static civilization(): typeof Civilization {
    return Greek;
  }

  name(): string {
    return 'Pericles';
  }
}

export default Pericles;
