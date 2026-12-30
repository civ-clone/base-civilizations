"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BasilII = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Byzantine_1 = require("../Byzantine");
class BasilII extends Leader_1.default {
    static civilization() {
        return Byzantine_1.default;
    }
    name() {
        return 'Basil II';
    }
}
exports.BasilII = BasilII;
exports.default = BasilII;
//# sourceMappingURL=BasilII.js.map