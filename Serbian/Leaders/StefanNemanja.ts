import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Serbian from '../Serbian';

export class StefanNemanja extends Leader {
  static civilization(): typeof Civilization {
    return Serbian;
  }

  name(): string {
    return 'Stefan Nemanja';
  }
}

export default StefanNemanja;
