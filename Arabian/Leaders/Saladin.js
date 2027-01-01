"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Saladin = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Arabian_1 = require("../Arabian");
class Saladin extends Leader_1.default {
    static civilization() {
        return Arabian_1.default;
    }
    name() {
        return 'Saladin';
    }
}
exports.Saladin = Saladin;
exports.default = Saladin;
//# sourceMappingURL=Saladin.js.map