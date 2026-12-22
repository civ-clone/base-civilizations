"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Oranmiyan = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Yoruba_1 = require("../Yoruba");
class Oranmiyan extends Leader_1.default {
    static civilization() {
        return Yoruba_1.default;
    }
    name() {
        return 'Oranmiyan';
    }
}
exports.Oranmiyan = Oranmiyan;
exports.default = Oranmiyan;
//# sourceMappingURL=Oranmiyan.js.map