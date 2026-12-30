"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OsmanI = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Ottoman_1 = require("../Ottoman");
class OsmanI extends Leader_1.default {
    static civilization() {
        return Ottoman_1.default;
    }
    name() {
        return 'Osman I';
    }
}
exports.OsmanI = OsmanI;
exports.default = OsmanI;
//# sourceMappingURL=OsmanI.js.map