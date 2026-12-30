"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KosemSultan = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Ottoman_1 = require("../Ottoman");
class KosemSultan extends Leader_1.default {
    static civilization() {
        return Ottoman_1.default;
    }
    name() {
        return 'Kösem Sultan';
    }
}
exports.KosemSultan = KosemSultan;
exports.default = KosemSultan;
//# sourceMappingURL=KosemSultan.js.map