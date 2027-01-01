"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ownNothing = void 0;
const roster_1 = require("./roster");
const Carthaginian_1 = require("@civ-clone/base-civilization-carthaginian/Carthaginian");
const Celtic_1 = require("@civ-clone/base-civilization-celtic/Celtic");
const Persian_1 = require("@civ-clone/base-civilization-persian/Persian");
const Spanish_1 = require("@civ-clone/base-civilization-spanish/Spanish");
const attributes_1 = require("@civ-clone/base-civilization-carthaginian/attributes");
const cityNames_1 = require("@civ-clone/base-civilization-carthaginian/cityNames");
const attributes_2 = require("@civ-clone/base-civilization-celtic/attributes");
const cityNames_2 = require("@civ-clone/base-civilization-celtic/cityNames");
const attributes_3 = require("@civ-clone/base-civilization-persian/attributes");
const cityNames_3 = require("@civ-clone/base-civilization-persian/cityNames");
const attributes_4 = require("@civ-clone/base-civilization-spanish/attributes");
const cityNames_4 = require("@civ-clone/base-civilization-spanish/cityNames");
/**
 * The civilizations whose packages register no names, colours or cities as they're imported, with what each would have:
 *  all of this package's, and four that have packages of their own. A game's rules register them (`registerCivilizations`).
 */
exports.ownNothing = [
    [Carthaginian_1.Carthaginian, attributes_1.default, cityNames_1.default],
    [Celtic_1.Celtic, attributes_2.default, cityNames_2.default],
    [Persian_1.Persian, attributes_3.default, cityNames_3.default],
    [Spanish_1.Spanish, attributes_4.default, cityNames_4.default],
    ...roster_1.civilizations.map(([civilization, , attributes, cityNames]) => [civilization, { ...attributes }, cityNames]),
];
exports.default = exports.ownNothing;
//# sourceMappingURL=ownNothing.js.map