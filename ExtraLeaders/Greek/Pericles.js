"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pericles = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Greek_1 = require("@civ-clone/base-civilization-greek/Greek");
class Pericles extends Leader_1.default {
    static civilization() {
        return Greek_1.default;
    }
    name() {
        return 'Pericles';
    }
}
exports.Pericles = Pericles;
exports.default = Pericles;
//# sourceMappingURL=Pericles.js.map