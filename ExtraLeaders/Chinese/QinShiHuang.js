"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.QinShiHuang = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Chinese_1 = require("@civ-clone/base-civilization-chinese/Chinese");
class QinShiHuang extends Leader_1.default {
    static civilization() {
        return Chinese_1.default;
    }
    name() {
        return 'Qin Shi Huang';
    }
}
exports.QinShiHuang = QinShiHuang;
exports.default = QinShiHuang;
//# sourceMappingURL=QinShiHuang.js.map