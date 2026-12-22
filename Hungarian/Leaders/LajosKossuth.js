"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LajosKossuth = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Hungarian_1 = require("../Hungarian");
class LajosKossuth extends Leader_1.default {
    static civilization() {
        return Hungarian_1.default;
    }
    name() {
        return 'Lajos Kossuth';
    }
}
exports.LajosKossuth = LajosKossuth;
exports.default = LajosKossuth;
//# sourceMappingURL=LajosKossuth.js.map