"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unplacedLeaders = exports.unplacedCivilizations = void 0;
const AbdAlMalik_1 = require("./Arabian/Leaders/AbdAlMalik");
const Arabian_1 = require("./Arabian/Arabian");
const ArwaAlSulayhi_1 = require("./Arabian/Leaders/ArwaAlSulayhi");
const BasilII_1 = require("./Byzantine/Leaders/BasilII");
const Byzantine_1 = require("./Byzantine/Byzantine");
const Canasatego_1 = require("./Iroquois/Leaders/Canasatego");
const Cleopatra_1 = require("./ExtraLeaders/Egyptian/Cleopatra");
const Dutch_1 = require("./Dutch/Dutch");
const Egyptian_1 = require("@civ-clone/base-civilization-egyptian/Egyptian");
const French_1 = require("@civ-clone/base-civilization-french/French");
const HarunAlRashid_1 = require("./Arabian/Leaders/HarunAlRashid");
const Hatshepsut_1 = require("./ExtraLeaders/Egyptian/Hatshepsut");
const HattusiliI_1 = require("./Hittite/Leaders/HattusiliI");
const HenryTheNavigator_1 = require("./ExtraLeaders/Portuguese/HenryTheNavigator");
const Hiawatha_1 = require("./Iroquois/Leaders/Hiawatha");
const Hittite_1 = require("./Hittite/Hittite");
const IreneOfAthens_1 = require("./Byzantine/Leaders/IreneOfAthens");
const Iroquois_1 = require("./Iroquois/Iroquois");
const Jigonhsasee_1 = require("./Iroquois/Leaders/Jigonhsasee");
const JoanOfArc_1 = require("./ExtraLeaders/French/JoanOfArc");
const JustinianI_1 = require("./Byzantine/Leaders/JustinianI");
const KinichJanaabPakal_1 = require("./Mayan/Leaders/KinichJanaabPakal");
const Korean_1 = require("./Korean/Korean");
const KosemSultan_1 = require("./Ottoman/Leaders/KosemSultan");
const LadySixSky_1 = require("./Mayan/Leaders/LadySixSky");
const LouisXIV_1 = require("./ExtraLeaders/French/LouisXIV");
const MauriceOfNassau_1 = require("./Dutch/Leaders/MauriceOfNassau");
const Mayan_1 = require("./Mayan/Mayan");
const MehmedII_1 = require("./Ottoman/Leaders/MehmedII");
const MursiliI_1 = require("./Hittite/Leaders/MursiliI");
const OsmanI_1 = require("./Ottoman/Leaders/OsmanI");
const Ottoman_1 = require("./Ottoman/Ottoman");
const Portuguese_1 = require("./Portuguese/Portuguese");
const Puduhepa_1 = require("./Hittite/Leaders/Puduhepa");
const SejongTheGreat_1 = require("./Korean/Leaders/SejongTheGreat");
const Seondeok_1 = require("./Korean/Leaders/Seondeok");
const SmokeJaguar_1 = require("./Mayan/Leaders/SmokeJaguar");
const SuleimanTheMagnificent_1 = require("./Ottoman/Leaders/SuleimanTheMagnificent");
const SuppiluliumaI_1 = require("./Hittite/Leaders/SuppiluliumaI");
const TaejoWangGeon_1 = require("./Korean/Leaders/TaejoWangGeon");
const Theodora_1 = require("./Byzantine/Leaders/Theodora");
const Wilhelmina_1 = require("./Dutch/Leaders/Wilhelmina");
const WilliamOfOrange_1 = require("./Dutch/Leaders/WilliamOfOrange");
const attributes_1 = require("./Arabian/attributes");
const cityNames_1 = require("./Arabian/cityNames");
const attributes_2 = require("./Byzantine/attributes");
const cityNames_2 = require("./Byzantine/cityNames");
const attributes_3 = require("./Dutch/attributes");
const cityNames_3 = require("./Dutch/cityNames");
const attributes_4 = require("./Hittite/attributes");
const cityNames_4 = require("./Hittite/cityNames");
const attributes_5 = require("./Iroquois/attributes");
const cityNames_5 = require("./Iroquois/cityNames");
const attributes_6 = require("./Korean/attributes");
const cityNames_6 = require("./Korean/cityNames");
const attributes_7 = require("./Mayan/attributes");
const cityNames_7 = require("./Mayan/cityNames");
const attributes_8 = require("./Ottoman/attributes");
const cityNames_8 = require("./Ottoman/cityNames");
/**
 * Civilizations that `roster`'s `civilizations` will have once each has what the Civilizations add-on gives every one of
 *  those: a start on the Earth maps, and its leaders' attitudes. Until then they are here, for a game's rules that need
 *  neither from the add-on (Civilization III's).
 */
exports.unplacedCivilizations = [
    [
        Arabian_1.default,
        [AbdAlMalik_1.default, HarunAlRashid_1.default, ArwaAlSulayhi_1.default],
        attributes_1.default,
        cityNames_1.default,
    ],
    [
        Byzantine_1.default,
        [JustinianI_1.default, BasilII_1.default, IreneOfAthens_1.default, Theodora_1.default],
        attributes_2.default,
        cityNames_2.default,
    ],
    [
        Dutch_1.default,
        [WilliamOfOrange_1.default, MauriceOfNassau_1.default, Wilhelmina_1.default],
        attributes_3.default,
        cityNames_3.default,
    ],
    [
        Hittite_1.default,
        [HattusiliI_1.default, MursiliI_1.default, SuppiluliumaI_1.default, Puduhepa_1.default],
        attributes_4.default,
        cityNames_4.default,
    ],
    [
        Iroquois_1.default,
        [Hiawatha_1.default, Jigonhsasee_1.default, Canasatego_1.default],
        attributes_5.default,
        cityNames_5.default,
    ],
    [
        Korean_1.default,
        [TaejoWangGeon_1.default, SejongTheGreat_1.default, Seondeok_1.default],
        attributes_6.default,
        cityNames_6.default,
    ],
    [
        Mayan_1.default,
        [KinichJanaabPakal_1.default, SmokeJaguar_1.default, LadySixSky_1.default],
        attributes_7.default,
        cityNames_7.default,
    ],
    [
        Ottoman_1.default,
        [OsmanI_1.default, MehmedII_1.default, SuleimanTheMagnificent_1.default, KosemSultan_1.default],
        attributes_8.default,
        cityNames_8.default,
    ],
];
/** More leaders for civilizations that are elsewhere, whose attitudes the add-on doesn't have yet either. */
exports.unplacedLeaders = [
    [Egyptian_1.default, [Cleopatra_1.default, Hatshepsut_1.default]],
    [French_1.default, [JoanOfArc_1.default, LouisXIV_1.default]],
    [Portuguese_1.default, [HenryTheNavigator_1.default]],
];
//# sourceMappingURL=unplaced.js.map