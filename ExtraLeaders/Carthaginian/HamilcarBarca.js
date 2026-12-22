"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HamilcarBarca = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Carthaginian_1 = require("@civ-clone/base-civilization-carthaginian/Carthaginian");
class HamilcarBarca extends Leader_1.default {
    static civilization() {
        return Carthaginian_1.default;
    }
    name() {
        return 'Hamilcar Barca';
    }
}
exports.HamilcarBarca = HamilcarBarca;
exports.default = HamilcarBarca;
//# sourceMappingURL=HamilcarBarca.js.map