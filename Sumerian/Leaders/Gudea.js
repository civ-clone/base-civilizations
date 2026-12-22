"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Gudea = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Sumerian_1 = require("../Sumerian");
class Gudea extends Leader_1.default {
    static civilization() {
        return Sumerian_1.default;
    }
    name() {
        return 'Gudea';
    }
}
exports.Gudea = Gudea;
exports.default = Gudea;
//# sourceMappingURL=Gudea.js.map