import AbdAlMalik from './Arabian/Leaders/AbdAlMalik';
import Arabian from './Arabian/Arabian';
import ArwaAlSulayhi from './Arabian/Leaders/ArwaAlSulayhi';
import BasilII from './Byzantine/Leaders/BasilII';
import Byzantine from './Byzantine/Byzantine';
import Canasatego from './Iroquois/Leaders/Canasatego';
import Civilization from '@civ-clone/core-civilization/Civilization';
import Cleopatra from './ExtraLeaders/Egyptian/Cleopatra';
import Dutch from './Dutch/Dutch';
import Egyptian from '@civ-clone/base-civilization-egyptian/Egyptian';
import French from '@civ-clone/base-civilization-french/French';
import HarunAlRashid from './Arabian/Leaders/HarunAlRashid';
import Hatshepsut from './ExtraLeaders/Egyptian/Hatshepsut';
import HattusiliI from './Hittite/Leaders/HattusiliI';
import HenryTheNavigator from './ExtraLeaders/Portuguese/HenryTheNavigator';
import Hiawatha from './Iroquois/Leaders/Hiawatha';
import Hittite from './Hittite/Hittite';
import IreneOfAthens from './Byzantine/Leaders/IreneOfAthens';
import Iroquois from './Iroquois/Iroquois';
import Jigonhsasee from './Iroquois/Leaders/Jigonhsasee';
import JoanOfArc from './ExtraLeaders/French/JoanOfArc';
import JustinianI from './Byzantine/Leaders/JustinianI';
import KinichJanaabPakal from './Mayan/Leaders/KinichJanaabPakal';
import Korean from './Korean/Korean';
import KosemSultan from './Ottoman/Leaders/KosemSultan';
import LadySixSky from './Mayan/Leaders/LadySixSky';
import Leader from '@civ-clone/core-civilization/Leader';
import LouisXIV from './ExtraLeaders/French/LouisXIV';
import MauriceOfNassau from './Dutch/Leaders/MauriceOfNassau';
import Mayan from './Mayan/Mayan';
import MehmedII from './Ottoman/Leaders/MehmedII';
import MursiliI from './Hittite/Leaders/MursiliI';
import OsmanI from './Ottoman/Leaders/OsmanI';
import Ottoman from './Ottoman/Ottoman';
import Portuguese from './Portuguese/Portuguese';
import Puduhepa from './Hittite/Leaders/Puduhepa';
import SejongTheGreat from './Korean/Leaders/SejongTheGreat';
import Seondeok from './Korean/Leaders/Seondeok';
import SmokeJaguar from './Mayan/Leaders/SmokeJaguar';
import SuleimanTheMagnificent from './Ottoman/Leaders/SuleimanTheMagnificent';
import SuppiluliumaI from './Hittite/Leaders/SuppiluliumaI';
import TaejoWangGeon from './Korean/Leaders/TaejoWangGeon';
import Theodora from './Byzantine/Leaders/Theodora';
import Wilhelmina from './Dutch/Leaders/Wilhelmina';
import WilliamOfOrange from './Dutch/Leaders/WilliamOfOrange';
import arabianAttributes from './Arabian/attributes';
import arabianCityNames from './Arabian/cityNames';
import byzantineAttributes from './Byzantine/attributes';
import byzantineCityNames from './Byzantine/cityNames';
import dutchAttributes from './Dutch/attributes';
import dutchCityNames from './Dutch/cityNames';
import hittiteAttributes from './Hittite/attributes';
import hittiteCityNames from './Hittite/cityNames';
import iroquoisAttributes from './Iroquois/attributes';
import iroquoisCityNames from './Iroquois/cityNames';
import koreanAttributes from './Korean/attributes';
import koreanCityNames from './Korean/cityNames';
import mayanAttributes from './Mayan/attributes';
import mayanCityNames from './Mayan/cityNames';
import ottomanAttributes from './Ottoman/attributes';
import ottomanCityNames from './Ottoman/cityNames';
import { RosterEntry } from './roster';

/**
 * Civilizations that `roster`'s `civilizations` will have once each has what the Civilizations add-on gives every one of
 *  those: a start on the Earth maps, and its leaders' attitudes. Until then they are here, for a game's rules that need
 *  neither from the add-on (Civilization III's).
 */
export const unplacedCivilizations: RosterEntry[] = [
  [
    Arabian,
    [AbdAlMalik, HarunAlRashid, ArwaAlSulayhi],
    arabianAttributes,
    arabianCityNames,
  ],
  [
    Byzantine,
    [JustinianI, BasilII, IreneOfAthens, Theodora],
    byzantineAttributes,
    byzantineCityNames,
  ],
  [
    Dutch,
    [WilliamOfOrange, MauriceOfNassau, Wilhelmina],
    dutchAttributes,
    dutchCityNames,
  ],
  [
    Hittite,
    [HattusiliI, MursiliI, SuppiluliumaI, Puduhepa],
    hittiteAttributes,
    hittiteCityNames,
  ],
  [
    Iroquois,
    [Hiawatha, Jigonhsasee, Canasatego],
    iroquoisAttributes,
    iroquoisCityNames,
  ],
  [
    Korean,
    [TaejoWangGeon, SejongTheGreat, Seondeok],
    koreanAttributes,
    koreanCityNames,
  ],
  [
    Mayan,
    [KinichJanaabPakal, SmokeJaguar, LadySixSky],
    mayanAttributes,
    mayanCityNames,
  ],
  [
    Ottoman,
    [OsmanI, MehmedII, SuleimanTheMagnificent, KosemSultan],
    ottomanAttributes,
    ottomanCityNames,
  ],
];

/** More leaders for civilizations that are elsewhere, whose attitudes the add-on doesn't have yet either. */
export const unplacedLeaders: [typeof Civilization, (typeof Leader)[]][] = [
  [Egyptian, [Cleopatra, Hatshepsut]],
  [French, [JoanOfArc, LouisXIV]],
  [Portuguese, [HenryTheNavigator]],
];
