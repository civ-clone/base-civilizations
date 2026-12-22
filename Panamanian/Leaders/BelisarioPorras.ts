import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Panamanian from '../Panamanian';

export class BelisarioPorras extends Leader {
  static civilization(): typeof Civilization {
    return Panamanian;
  }

  name(): string {
    return 'Belisario Porras';
  }
}

export default BelisarioPorras;
