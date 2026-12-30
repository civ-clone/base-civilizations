import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Arabian from '../Arabian';

export class HarunAlRashid extends Leader {
  static civilization(): typeof Civilization {
    return Arabian;
  }

  name(): string {
    return 'Harun al-Rashid';
  }
}

export default HarunAlRashid;
