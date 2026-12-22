import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Nepalese from '../Nepalese';

export class JayasthitiMalla extends Leader {
  static civilization(): typeof Civilization {
    return Nepalese;
  }

  name(): string {
    return 'Jayasthiti Malla';
  }
}

export default JayasthitiMalla;
