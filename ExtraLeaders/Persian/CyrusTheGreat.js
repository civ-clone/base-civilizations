"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CyrusTheGreat = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Persian_1 = require("@civ-clone/base-civilization-persian/Persian");
class CyrusTheGreat extends Leader_1.default {
    static civilization() {
        return Persian_1.default;
    }
    name() {
        return 'Cyrus the Great';
    }
}
exports.CyrusTheGreat = CyrusTheGreat;
exports.default = CyrusTheGreat;
//# sourceMappingURL=CyrusTheGreat.js.map