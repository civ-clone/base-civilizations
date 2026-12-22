"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Boudica = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Celtic_1 = require("@civ-clone/base-civilization-celtic/Celtic");
class Boudica extends Leader_1.default {
    static civilization() {
        return Celtic_1.default;
    }
    name() {
        return 'Boudica';
    }
}
exports.Boudica = Boudica;
exports.default = Boudica;
//# sourceMappingURL=Boudica.js.map