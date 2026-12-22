import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Tibetan from '../Tibetan';

export class FifthDalaiLama extends Leader {
  static civilization(): typeof Civilization {
    return Tibetan;
  }

  name(): string {
    return '5th Dalai Lama';
  }
}

export default FifthDalaiLama;
