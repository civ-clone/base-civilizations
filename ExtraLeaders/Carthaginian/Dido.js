"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Dido = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Carthaginian_1 = require("@civ-clone/base-civilization-carthaginian/Carthaginian");
class Dido extends Leader_1.default {
    static civilization() {
        return Carthaginian_1.default;
    }
    name() {
        return 'Dido';
    }
}
exports.Dido = Dido;
exports.default = Dido;
//# sourceMappingURL=Dido.js.map