"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unplacedLeaders = exports.unplacedCivilizations = void 0;
const Arabian_1 = require("./Arabian/Arabian");
const Byzantine_1 = require("./Byzantine/Byzantine");
const Cleopatra_1 = require("./ExtraLeaders/Egyptian/Cleopatra");
const Dutch_1 = require("./Dutch/Dutch");
const Egyptian_1 = require("@civ-clone/base-civilization-egyptian/Egyptian");
const French_1 = require("@civ-clone/base-civilization-french/French");
const Hatshepsut_1 = require("./ExtraLeaders/Egyptian/Hatshepsut");
const HenryTheNavigator_1 = require("./ExtraLeaders/Portuguese/HenryTheNavigator");
const Hittite_1 = require("./Hittite/Hittite");
const Iroquois_1 = require("./Iroquois/Iroquois");
const JoanOfArc_1 = require("./ExtraLeaders/French/JoanOfArc");
const Korean_1 = require("./Korean/Korean");
const LouisXIV_1 = require("./ExtraLeaders/French/LouisXIV");
const Mayan_1 = require("./Mayan/Mayan");
const Ottoman_1 = require("./Ottoman/Ottoman");
const Portuguese_1 = require("./Portuguese/Portuguese");
const roster_1 = require("./roster");
const placed = [
    Arabian_1.default,
    Byzantine_1.default,
    Dutch_1.default,
    Hittite_1.default,
    Iroquois_1.default,
    Korean_1.default,
    Mayan_1.default,
    Ottoman_1.default,
];
/**
 * The eight civilizations that were here before `roster` had them, which Civilization III's rules take from here: the
 *  same entries as `roster`'s `civilizations`.
 *
 * @deprecated take them from `roster`.
 */
exports.unplacedCivilizations = roster_1.civilizations.filter(([CivilizationType]) => placed.includes(CivilizationType));
/**
 * The leaders that were here before `roster` had them.
 *
 * @deprecated take them from `roster`'s `extraLeaders`, and the Portuguese from its `civilizations`.
 */
exports.unplacedLeaders = [
    [Egyptian_1.default, [Cleopatra_1.default, Hatshepsut_1.default]],
    [French_1.default, [JoanOfArc_1.default, LouisXIV_1.default]],
    [Portuguese_1.default, [HenryTheNavigator_1.default]],
];
//# sourceMappingURL=unplaced.js.map