"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JuanPeron = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Argentine_1 = require("../Argentine");
class JuanPeron extends Leader_1.default {
    static civilization() {
        return Argentine_1.default;
    }
    name() {
        return 'Juan Perón';
    }
}
exports.JuanPeron = JuanPeron;
exports.default = JuanPeron;
//# sourceMappingURL=JuanPeron.js.map