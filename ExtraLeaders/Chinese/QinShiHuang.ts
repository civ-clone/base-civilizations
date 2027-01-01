import Civilization from '@civ-clone/core-civilization/Civilization';
import Leader from '@civ-clone/core-civilization/Leader';
import Chinese from '@civ-clone/base-civilization-chinese/Chinese';

export class QinShiHuang extends Leader {
  static civilization(): typeof Civilization {
    return Chinese;
  }

  name(): string {
    return 'Qin Shi Huang';
  }
}

export default QinShiHuang;
