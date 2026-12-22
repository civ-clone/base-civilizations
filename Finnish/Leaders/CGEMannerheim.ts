import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Finnish from '../Finnish';

export class CGEMannerheim extends Leader {
  static civilization(): typeof Civilization {
    return Finnish;
  }

  name(): string {
    return 'C. G. E. Mannerheim';
  }
}

export default CGEMannerheim;
