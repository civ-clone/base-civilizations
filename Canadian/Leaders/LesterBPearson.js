"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LesterBPearson = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Canadian_1 = require("../Canadian");
class LesterBPearson extends Leader_1.default {
    static civilization() {
        return Canadian_1.default;
    }
    name() {
        return 'Lester B. Pearson';
    }
}
exports.LesterBPearson = LesterBPearson;
exports.default = LesterBPearson;
//# sourceMappingURL=LesterBPearson.js.map