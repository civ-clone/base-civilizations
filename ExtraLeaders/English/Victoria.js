"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Victoria = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const English_1 = require("@civ-clone/base-civilization-english/English");
class Victoria extends Leader_1.default {
    static civilization() {
        return English_1.default;
    }
    name() {
        return 'Victoria';
    }
}
exports.Victoria = Victoria;
exports.default = Victoria;
//# sourceMappingURL=Victoria.js.map