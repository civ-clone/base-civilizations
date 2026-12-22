"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NelsonMandela = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const SouthAfrican_1 = require("../SouthAfrican");
class NelsonMandela extends Leader_1.default {
    static civilization() {
        return SouthAfrican_1.default;
    }
    name() {
        return 'Nelson Mandela';
    }
}
exports.NelsonMandela = NelsonMandela;
exports.default = NelsonMandela;
//# sourceMappingURL=NelsonMandela.js.map