"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Augustus = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Roman_1 = require("@civ-clone/base-civilization-roman/Roman");
class Augustus extends Leader_1.default {
    static civilization() {
        return Roman_1.default;
    }
    name() {
        return 'Augustus';
    }
}
exports.Augustus = Augustus;
exports.default = Augustus;
//# sourceMappingURL=Augustus.js.map