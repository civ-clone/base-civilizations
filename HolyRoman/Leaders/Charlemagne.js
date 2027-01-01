"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Charlemagne = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const HolyRoman_1 = require("../HolyRoman");
class Charlemagne extends Leader_1.default {
    static civilization() {
        return HolyRoman_1.default;
    }
    name() {
        return 'Charlemagne';
    }
}
exports.Charlemagne = Charlemagne;
exports.default = Charlemagne;
//# sourceMappingURL=Charlemagne.js.map