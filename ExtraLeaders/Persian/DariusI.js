"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DariusI = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Persian_1 = require("@civ-clone/base-civilization-persian/Persian");
class DariusI extends Leader_1.default {
    static civilization() {
        return Persian_1.default;
    }
    name() {
        return 'Darius I';
    }
}
exports.DariusI = DariusI;
exports.default = DariusI;
//# sourceMappingURL=DariusI.js.map