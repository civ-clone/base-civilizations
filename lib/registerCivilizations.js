"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerCivilizations = void 0;
const roster_1 = require("../roster");
const Attribute_1 = require("@civ-clone/core-civilization/Attribute");
const CityName_1 = require("@civ-clone/core-civilization/CityName");
const ownNothing_1 = require("../ownNothing");
const spareCityNames_1 = require("../spareCityNames");
/**
 * A rule set's own civilizations and their leaders, in the order given, into `game`'s registries: with the names, colours
 *  and cities of those whose packages register none, and `spares`, city names for anybody.
 *
 * A name two of them have goes to the one it belongs to (`cityNameMoves`: Babylon's list has Sumer's cities), and one that
 *  any of them has isn't a spare.
 */
const registerCivilizations = (game, civilizations, spares = spareCityNames_1.spareCityNames) => {
    const types = civilizations.map(([civilization]) => civilization), theirs = (rows) => rows.filter(([civilization]) => types.includes(civilization));
    game.civilizations.register(...types);
    game.leaders.register(...civilizations.flatMap(([, leaders]) => leaders));
    roster_1.cityNameMoves
        .filter(([, from, to]) => types.includes(from) && types.includes(to))
        .forEach(([name, from]) => game.cityNames.unregister(...game.cityNames.filter((entry) => entry.name() === name && entry.civilization() === from)));
    theirs(ownNothing_1.ownNothing).forEach(([civilization, attributes, names]) => {
        Object.entries(attributes).forEach(([name, value]) => game.attributes.register(new Attribute_1.default(civilization, name, value)));
        names.forEach((name, index) => game.cityNames.register(new CityName_1.default(name, civilization, index === 0)));
    });
    theirs(roster_1.extraCityNames).forEach(([civilization, names]) => names.forEach((name) => game.cityNames.register(new CityName_1.default(name, civilization))));
    spares
        .filter((name) => game.cityNames.filter((entry) => entry.name() === name)
        .length === 0)
        .forEach((name) => game.cityNames.register(new CityName_1.default(name, null)));
};
exports.registerCivilizations = registerCivilizations;
exports.default = exports.registerCivilizations;
//# sourceMappingURL=registerCivilizations.js.map