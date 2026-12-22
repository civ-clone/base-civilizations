"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EnricoDandolo = void 0;
const Leader_1 = require("@civ-clone/core-civilization/Leader");
const Venetian_1 = require("../Venetian");
class EnricoDandolo extends Leader_1.default {
    static civilization() {
        return Venetian_1.default;
    }
    name() {
        return 'Enrico Dandolo';
    }
}
exports.EnricoDandolo = EnricoDandolo;
exports.default = EnricoDandolo;
//# sourceMappingURL=EnricoDandolo.js.map