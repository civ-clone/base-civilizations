import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import SouthAfrican from '../SouthAfrican';

export class NelsonMandela extends Leader {
  static civilization(): typeof Civilization {
    return SouthAfrican;
  }

  name(): string {
    return 'Nelson Mandela';
  }
}

export default NelsonMandela;
