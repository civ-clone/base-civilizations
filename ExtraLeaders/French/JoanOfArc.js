"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JoanOfArc = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const French_1 = require("@civ-clone/base-civilization-french/French");
class JoanOfArc extends Leader_1.default {
    static civilization() {
        return French_1.default;
    }
    name() {
        return 'Joan of Arc';
    }
}
exports.JoanOfArc = JoanOfArc;
exports.default = JoanOfArc;
//# sourceMappingURL=JoanOfArc.js.map