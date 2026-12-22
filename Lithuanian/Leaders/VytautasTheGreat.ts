import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Lithuanian from '../Lithuanian';

export class VytautasTheGreat extends Leader {
  static civilization(): typeof Civilization {
    return Lithuanian;
  }

  name(): string {
    return 'Vytautas the Great';
  }
}

export default VytautasTheGreat;
