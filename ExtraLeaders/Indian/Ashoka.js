"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Ashoka = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Indian_1 = require("@civ-clone/base-civilization-indian/Indian");
class Ashoka extends Leader_1.default {
    static civilization() {
        return Indian_1.default;
    }
    name() {
        return 'Ashoka';
    }
}
exports.Ashoka = Ashoka;
exports.default = Ashoka;
//# sourceMappingURL=Ashoka.js.map