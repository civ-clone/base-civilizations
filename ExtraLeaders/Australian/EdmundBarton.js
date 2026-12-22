"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EdmundBarton = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Australian_1 = require("@civ-clone/base-civilization-australian/Australian");
class EdmundBarton extends Leader_1.default {
    static civilization() {
        return Australian_1.default;
    }
    name() {
        return 'Edmund Barton';
    }
}
exports.EdmundBarton = EdmundBarton;
exports.default = EdmundBarton;
//# sourceMappingURL=EdmundBarton.js.map