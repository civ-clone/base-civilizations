"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Theodora = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Byzantine_1 = require("../Byzantine");
class Theodora extends Leader_1.default {
    static civilization() {
        return Byzantine_1.default;
    }
    name() {
        return 'Theodora';
    }
}
exports.Theodora = Theodora;
exports.default = Theodora;
//# sourceMappingURL=Theodora.js.map