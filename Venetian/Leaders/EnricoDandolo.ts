import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Venetian from '../Venetian';

export class EnricoDandolo extends Leader {
  static civilization(): typeof Civilization {
    return Venetian;
  }

  name(): string {
    return 'Enrico Dandolo';
  }
}

export default EnricoDandolo;
