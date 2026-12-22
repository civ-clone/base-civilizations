"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RobertTheBruce = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Scottish_1 = require("../Scottish");
class RobertTheBruce extends Leader_1.default {
    static civilization() {
        return Scottish_1.default;
    }
    name() {
        return 'Robert the Bruce';
    }
}
exports.RobertTheBruce = RobertTheBruce;
exports.default = RobertTheBruce;
//# sourceMappingURL=RobertTheBruce.js.map