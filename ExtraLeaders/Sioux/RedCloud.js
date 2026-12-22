"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedCloud = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Sioux_1 = require("@civ-clone/base-civilization-sioux/Sioux");
class RedCloud extends Leader_1.default {
    static civilization() {
        return Sioux_1.default;
    }
    name() {
        return 'Red Cloud';
    }
}
exports.RedCloud = RedCloud;
exports.default = RedCloud;
//# sourceMappingURL=RedCloud.js.map