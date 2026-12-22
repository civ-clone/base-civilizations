import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Somali from '../Somali';

export class AdenAbdullahOsman extends Leader {
  static civilization(): typeof Civilization {
    return Somali;
  }

  name(): string {
    return 'Aden Abdullah Osman';
  }
}

export default AdenAbdullahOsman;
