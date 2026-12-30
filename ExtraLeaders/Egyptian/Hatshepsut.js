"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Hatshepsut = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Egyptian_1 = require("@civ-clone/base-civilization-egyptian/Egyptian");
class Hatshepsut extends Leader_1.default {
    static civilization() {
        return Egyptian_1.default;
    }
    name() {
        return 'Hatshepsut';
    }
}
exports.Hatshepsut = Hatshepsut;
exports.default = Hatshepsut;
//# sourceMappingURL=Hatshepsut.js.map