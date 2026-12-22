import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Carthaginian from '@civ-clone/base-civilization-carthaginian/Carthaginian';

export class HamilcarBarca extends Leader {
  static civilization(): typeof Civilization {
    return Carthaginian;
  }

  name(): string {
    return 'Hamilcar Barca';
  }
}

export default HamilcarBarca;
