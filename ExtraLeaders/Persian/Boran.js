"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Boran = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Persian_1 = require("@civ-clone/base-civilization-persian/Persian");
class Boran extends Leader_1.default {
    static civilization() {
        return Persian_1.default;
    }
    name() {
        return 'Boran';
    }
}
exports.Boran = Boran;
exports.default = Boran;
//# sourceMappingURL=Boran.js.map