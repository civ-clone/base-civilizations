import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Brazilian from '@civ-clone/base-civilization-brazilian/Brazilian';

export class IsabelPrincessImperial extends Leader {
  static civilization(): typeof Civilization {
    return Brazilian;
  }

  name(): string {
    return 'Isabel, Princess Imperial';
  }
}

export default IsabelPrincessImperial;
