"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SejongTheGreat = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Korean_1 = require("../Korean");
class SejongTheGreat extends Leader_1.default {
    static civilization() {
        return Korean_1.default;
    }
    name() {
        return 'Sejong the Great';
    }
}
exports.SejongTheGreat = SejongTheGreat;
exports.default = SejongTheGreat;
//# sourceMappingURL=SejongTheGreat.js.map