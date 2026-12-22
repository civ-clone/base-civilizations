import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Latvian from '../Latvian';

export class JanisCakste extends Leader {
  static civilization(): typeof Civilization {
    return Latvian;
  }

  name(): string {
    return 'Jānis Čakste';
  }
}

export default JanisCakste;
