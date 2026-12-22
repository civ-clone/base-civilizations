"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Gilgamesh = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Sumerian_1 = require("../Sumerian");
class Gilgamesh extends Leader_1.default {
    static civilization() {
        return Sumerian_1.default;
    }
    name() {
        return 'Gilgamesh';
    }
}
exports.Gilgamesh = Gilgamesh;
exports.default = Gilgamesh;
//# sourceMappingURL=Gilgamesh.js.map