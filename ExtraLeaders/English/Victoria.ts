import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import English from '@civ-clone/base-civilization-english/English';

export class Victoria extends Leader {
  static civilization(): typeof Civilization {
    return English;
  }

  name(): string {
    return 'Victoria';
  }
}

export default Victoria;
