"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OttoTheGreat = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const HolyRoman_1 = require("../HolyRoman");
class OttoTheGreat extends Leader_1.default {
    static civilization() {
        return HolyRoman_1.default;
    }
    name() {
        return 'Otto the Great';
    }
}
exports.OttoTheGreat = OttoTheGreat;
exports.default = OttoTheGreat;
//# sourceMappingURL=OttoTheGreat.js.map