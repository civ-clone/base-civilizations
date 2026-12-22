import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Colombian from '../Colombian';

export class FranciscoDePaulaSantander extends Leader {
  static civilization(): typeof Civilization {
    return Colombian;
  }

  name(): string {
    return 'Francisco de Paula Santander';
  }
}

export default FranciscoDePaulaSantander;
