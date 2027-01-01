"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KublaiKhan = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Mongol_1 = require("@civ-clone/base-civilization-mongol/Mongol");
class KublaiKhan extends Leader_1.default {
    static civilization() {
        return Mongol_1.default;
    }
    name() {
        return 'Kublai Khan';
    }
}
exports.KublaiKhan = KublaiKhan;
exports.default = KublaiKhan;
//# sourceMappingURL=KublaiKhan.js.map