"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tawhiao = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Maori_1 = require("../Maori");
class Tawhiao extends Leader_1.default {
    static civilization() {
        return Maori_1.default;
    }
    name() {
        return 'Tāwhiao';
    }
}
exports.Tawhiao = Tawhiao;
exports.default = Tawhiao;
//# sourceMappingURL=Tawhiao.js.map