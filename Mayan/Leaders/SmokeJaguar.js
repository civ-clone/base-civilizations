"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SmokeJaguar = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Mayan_1 = require("../Mayan");
class SmokeJaguar extends Leader_1.default {
    static civilization() {
        return Mayan_1.default;
    }
    name() {
        return 'Smoke Jaguar';
    }
}
exports.SmokeJaguar = SmokeJaguar;
exports.default = SmokeJaguar;
//# sourceMappingURL=SmokeJaguar.js.map