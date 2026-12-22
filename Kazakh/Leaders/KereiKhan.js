"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KereiKhan = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Kazakh_1 = require("../Kazakh");
class KereiKhan extends Leader_1.default {
    static civilization() {
        return Kazakh_1.default;
    }
    name() {
        return 'Kerei Khan';
    }
}
exports.KereiKhan = KereiKhan;
exports.default = KereiKhan;
//# sourceMappingURL=KereiKhan.js.map