"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LouisXIV = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const French_1 = require("@civ-clone/base-civilization-french/French");
class LouisXIV extends Leader_1.default {
    static civilization() {
        return French_1.default;
    }
    name() {
        return 'Louis XIV';
    }
}
exports.LouisXIV = LouisXIV;
exports.default = LouisXIV;
//# sourceMappingURL=LouisXIV.js.map