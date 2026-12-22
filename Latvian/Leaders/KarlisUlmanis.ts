import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Latvian from '../Latvian';

export class KarlisUlmanis extends Leader {
  static civilization(): typeof Civilization {
    return Latvian;
  }

  name(): string {
    return 'Kārlis Ulmanis';
  }
}

export default KarlisUlmanis;
