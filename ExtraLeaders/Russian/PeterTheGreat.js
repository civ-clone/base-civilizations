"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PeterTheGreat = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Russian_1 = require("@civ-clone/base-civilization-russian/Russian");
class PeterTheGreat extends Leader_1.default {
    static civilization() {
        return Russian_1.default;
    }
    name() {
        return 'Peter the Great';
    }
}
exports.PeterTheGreat = PeterTheGreat;
exports.default = PeterTheGreat;
//# sourceMappingURL=PeterTheGreat.js.map