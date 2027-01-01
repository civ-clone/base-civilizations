"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CharlesDeGaulle = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const French_1 = require("@civ-clone/base-civilization-french/French");
class CharlesDeGaulle extends Leader_1.default {
    static civilization() {
        return French_1.default;
    }
    name() {
        return 'Charles de Gaulle';
    }
}
exports.CharlesDeGaulle = CharlesDeGaulle;
exports.default = CharlesDeGaulle;
//# sourceMappingURL=CharlesDeGaulle.js.map