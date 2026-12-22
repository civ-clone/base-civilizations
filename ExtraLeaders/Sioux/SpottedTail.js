"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SpottedTail = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Sioux_1 = require("@civ-clone/base-civilization-sioux/Sioux");
class SpottedTail extends Leader_1.default {
    static civilization() {
        return Sioux_1.default;
    }
    name() {
        return 'Spotted Tail';
    }
}
exports.SpottedTail = SpottedTail;
exports.default = SpottedTail;
//# sourceMappingURL=SpottedTail.js.map