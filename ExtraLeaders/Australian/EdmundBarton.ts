import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Australian from '@civ-clone/base-civilization-australian/Australian';

export class EdmundBarton extends Leader {
  static civilization(): typeof Civilization {
    return Australian;
  }

  name(): string {
    return 'Edmund Barton';
  }
}

export default EdmundBarton;
