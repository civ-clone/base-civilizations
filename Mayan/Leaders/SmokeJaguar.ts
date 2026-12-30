import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Mayan from '../Mayan';

export class SmokeJaguar extends Leader {
  static civilization(): typeof Civilization {
    return Mayan;
  }

  name(): string {
    return 'Smoke Jaguar';
  }
}

export default SmokeJaguar;
