"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.extraCityNames = exports.cityNameMoves = exports.extraLeaders = exports.cityStates = exports.civilizations = void 0;
const AbdAlMalik_1 = require("./Arabian/Leaders/AbdAlMalik");
const Afghan_1 = require("./Afghan/Afghan");
const American_1 = require("@civ-clone/base-civilization-american/American");
const Arabian_1 = require("./Arabian/Arabian");
const Argentine_1 = require("./Argentine/Argentine");
const ArwaAlSulayhi_1 = require("./Arabian/Leaders/ArwaAlSulayhi");
const Ashoka_1 = require("./ExtraLeaders/Indian/Ashoka");
const Augustus_1 = require("./ExtraLeaders/Roman/Augustus");
const Australian_1 = require("@civ-clone/base-civilization-australian/Australian");
const Babylonian_1 = require("@civ-clone/base-civilization-babylonian/Babylonian");
const BasilII_1 = require("./Byzantine/Leaders/BasilII");
const Belgian_1 = require("./Belgian/Belgian");
const Boran_1 = require("./ExtraLeaders/Persian/Boran");
const Boudica_1 = require("./ExtraLeaders/Celtic/Boudica");
const Brazilian_1 = require("@civ-clone/base-civilization-brazilian/Brazilian");
const Bulgarian_1 = require("./Bulgarian/Bulgarian");
const Byzantine_1 = require("./Byzantine/Byzantine");
const Canadian_1 = require("./Canadian/Canadian");
const Canasatego_1 = require("./Iroquois/Leaders/Canasatego");
const Carthaginian_1 = require("@civ-clone/base-civilization-carthaginian/Carthaginian");
const Cartimandua_1 = require("./ExtraLeaders/Celtic/Cartimandua");
const Celtic_1 = require("@civ-clone/base-civilization-celtic/Celtic");
const Charlemagne_1 = require("./HolyRoman/Leaders/Charlemagne");
const CharlesDeGaulle_1 = require("./ExtraLeaders/French/CharlesDeGaulle");
const Chinese_1 = require("@civ-clone/base-civilization-chinese/Chinese");
const Cleopatra_1 = require("./ExtraLeaders/Egyptian/Cleopatra");
const Colombian_1 = require("./Colombian/Colombian");
const CyrusTheGreat_1 = require("./ExtraLeaders/Persian/CyrusTheGreat");
const Czech_1 = require("./Czech/Czech");
const Danish_1 = require("./Danish/Danish");
const DariusI_1 = require("./ExtraLeaders/Persian/DariusI");
const Dido_1 = require("./ExtraLeaders/Carthaginian/Dido");
const Dutch_1 = require("./Dutch/Dutch");
const EdmundBarton_1 = require("./ExtraLeaders/Australian/EdmundBarton");
const Egyptian_1 = require("@civ-clone/base-civilization-egyptian/Egyptian");
const English_1 = require("@civ-clone/base-civilization-english/English");
const Ethiopian_1 = require("@civ-clone/base-civilization-ethiopian/Ethiopian");
const Finnish_1 = require("./Finnish/Finnish");
const FranklinDRoosevelt_1 = require("./ExtraLeaders/American/FranklinDRoosevelt");
const FrederickBarbarossa_1 = require("./HolyRoman/Leaders/FrederickBarbarossa");
const French_1 = require("@civ-clone/base-civilization-french/French");
const German_1 = require("@civ-clone/base-civilization-german/German");
const GetulioVargas_1 = require("./ExtraLeaders/Brazilian/GetulioVargas");
const Giblite_1 = require("./Giblite/Giblite");
const Greek_1 = require("@civ-clone/base-civilization-greek/Greek");
const HarunAlRashid_1 = require("./Arabian/Leaders/HarunAlRashid");
const Hatshepsut_1 = require("./ExtraLeaders/Egyptian/Hatshepsut");
const HattusiliI_1 = require("./Hittite/Leaders/HattusiliI");
const HenryTheNavigator_1 = require("./ExtraLeaders/Portuguese/HenryTheNavigator");
const Hiawatha_1 = require("./Iroquois/Leaders/Hiawatha");
const Hittite_1 = require("./Hittite/Hittite");
const HolyRoman_1 = require("./HolyRoman/HolyRoman");
const Hormuzi_1 = require("./Hormuzi/Hormuzi");
const Hungarian_1 = require("./Hungarian/Hungarian");
const Indian_1 = require("@civ-clone/base-civilization-indian/Indian");
const IreneOfAthens_1 = require("./Byzantine/Leaders/IreneOfAthens");
const Irish_1 = require("./Irish/Irish");
const Iroquois_1 = require("./Iroquois/Iroquois");
const IsabelPrincessImperial_1 = require("./ExtraLeaders/Brazilian/IsabelPrincessImperial");
const Jigonhsasee_1 = require("./Iroquois/Leaders/Jigonhsasee");
const JoanOfArc_1 = require("./ExtraLeaders/French/JoanOfArc");
const JoaoII_1 = require("./Portuguese/Leaders/JoaoII");
const JustinianI_1 = require("./Byzantine/Leaders/JustinianI");
const Kazakh_1 = require("./Kazakh/Kazakh");
const KinichJanaabPakal_1 = require("./Mayan/Leaders/KinichJanaabPakal");
const Korean_1 = require("./Korean/Korean");
const KosemSultan_1 = require("./Ottoman/Leaders/KosemSultan");
const KublaiKhan_1 = require("./ExtraLeaders/Mongol/KublaiKhan");
const LadySixSky_1 = require("./Mayan/Leaders/LadySixSky");
const Latvian_1 = require("./Latvian/Latvian");
const Lithuanian_1 = require("./Lithuanian/Lithuanian");
const LouisXIV_1 = require("./ExtraLeaders/French/LouisXIV");
const Malagasy_1 = require("./Malagasy/Malagasy");
const Malay_1 = require("./Malay/Malay");
const Maori_1 = require("./Maori/Maori");
const MauriceOfNassau_1 = require("./Dutch/Leaders/MauriceOfNassau");
const Mayan_1 = require("./Mayan/Mayan");
const MehmedII_1 = require("./Ottoman/Leaders/MehmedII");
const Monegasque_1 = require("./Monegasque/Monegasque");
const Mongol_1 = require("@civ-clone/base-civilization-mongol/Mongol");
const Moroccan_1 = require("./Moroccan/Moroccan");
const MursiliI_1 = require("./Hittite/Leaders/MursiliI");
const Nepalese_1 = require("./Nepalese/Nepalese");
const OsmanI_1 = require("./Ottoman/Leaders/OsmanI");
const OttoTheGreat_1 = require("./HolyRoman/Leaders/OttoTheGreat");
const Ottoman_1 = require("./Ottoman/Ottoman");
const Panamanian_1 = require("./Panamanian/Panamanian");
const Pericles_1 = require("./ExtraLeaders/Greek/Pericles");
const Persian_1 = require("@civ-clone/base-civilization-persian/Persian");
const PeterTheGreat_1 = require("./ExtraLeaders/Russian/PeterTheGreat");
const Polish_1 = require("./Polish/Polish");
const Portuguese_1 = require("./Portuguese/Portuguese");
const Puduhepa_1 = require("./Hittite/Leaders/Puduhepa");
const QinShiHuang_1 = require("./ExtraLeaders/Chinese/QinShiHuang");
const Ragusan_1 = require("./Ragusan/Ragusan");
const RedCloud_1 = require("./ExtraLeaders/Sioux/RedCloud");
const RobertMenzies_1 = require("./ExtraLeaders/Australian/RobertMenzies");
const Roman_1 = require("@civ-clone/base-civilization-roman/Roman");
const Romanian_1 = require("./Romanian/Romanian");
const Russian_1 = require("@civ-clone/base-civilization-russian/Russian");
const Saladin_1 = require("./Arabian/Leaders/Saladin");
const Scottish_1 = require("./Scottish/Scottish");
const SejongTheGreat_1 = require("./Korean/Leaders/SejongTheGreat");
const Seondeok_1 = require("./Korean/Leaders/Seondeok");
const Serbian_1 = require("./Serbian/Serbian");
const Sidonian_1 = require("./Sidonian/Sidonian");
const Singaporean_1 = require("./Singaporean/Singaporean");
const Sioux_1 = require("@civ-clone/base-civilization-sioux/Sioux");
const Slovak_1 = require("./Slovak/Slovak");
const SmokeJaguar_1 = require("./Mayan/Leaders/SmokeJaguar");
const Somali_1 = require("./Somali/Somali");
const SouthAfrican_1 = require("./SouthAfrican/SouthAfrican");
const SpottedTail_1 = require("./ExtraLeaders/Sioux/SpottedTail");
const SuleimanTheMagnificent_1 = require("./Ottoman/Leaders/SuleimanTheMagnificent");
const Sumerian_1 = require("./Sumerian/Sumerian");
const SuppiluliumaI_1 = require("./Hittite/Leaders/SuppiluliumaI");
const TaejoWangGeon_1 = require("./Korean/Leaders/TaejoWangGeon");
const Theodora_1 = require("./Byzantine/Leaders/Theodora");
const Theophanu_1 = require("./HolyRoman/Leaders/Theophanu");
const Tibetan_1 = require("./Tibetan/Tibetan");
const Timurid_1 = require("./Timurid/Timurid");
const Tuvan_1 = require("./Tuvan/Tuvan");
const Ukrainian_1 = require("./Ukrainian/Ukrainian");
const Vatican_1 = require("./Vatican/Vatican");
const Venetian_1 = require("./Venetian/Venetian");
const Vercingetorix_1 = require("./ExtraLeaders/Celtic/Vercingetorix");
const Victoria_1 = require("./ExtraLeaders/English/Victoria");
const Wilhelmina_1 = require("./Dutch/Leaders/Wilhelmina");
const WilliamOfOrange_1 = require("./Dutch/Leaders/WilliamOfOrange");
const Yoruba_1 = require("./Yoruba/Yoruba");
const ZaraYaqob_1 = require("./ExtraLeaders/Ethiopian/ZaraYaqob");
const attributes_1 = require("./Afghan/attributes");
const cityNames_1 = require("./Afghan/cityNames");
const attributes_2 = require("./Arabian/attributes");
const cityNames_2 = require("./Arabian/cityNames");
const attributes_3 = require("./Argentine/attributes");
const cityNames_3 = require("./Argentine/cityNames");
const attributes_4 = require("./Belgian/attributes");
const cityNames_4 = require("./Belgian/cityNames");
const attributes_5 = require("./Bulgarian/attributes");
const cityNames_5 = require("./Bulgarian/cityNames");
const attributes_6 = require("./Byzantine/attributes");
const cityNames_6 = require("./Byzantine/cityNames");
const attributes_7 = require("./Canadian/attributes");
const cityNames_7 = require("./Canadian/cityNames");
const attributes_8 = require("./Colombian/attributes");
const cityNames_8 = require("./Colombian/cityNames");
const attributes_9 = require("./Czech/attributes");
const cityNames_9 = require("./Czech/cityNames");
const attributes_10 = require("./Danish/attributes");
const cityNames_10 = require("./Danish/cityNames");
const attributes_11 = require("./Dutch/attributes");
const cityNames_11 = require("./Dutch/cityNames");
const attributes_12 = require("./Finnish/attributes");
const cityNames_12 = require("./Finnish/cityNames");
const attributes_13 = require("./Giblite/attributes");
const cityNames_13 = require("./Giblite/cityNames");
const attributes_14 = require("./Hittite/attributes");
const cityNames_14 = require("./Hittite/cityNames");
const attributes_15 = require("./HolyRoman/attributes");
const cityNames_15 = require("./HolyRoman/cityNames");
const attributes_16 = require("./Hormuzi/attributes");
const cityNames_16 = require("./Hormuzi/cityNames");
const attributes_17 = require("./Hungarian/attributes");
const cityNames_17 = require("./Hungarian/cityNames");
const attributes_18 = require("./Irish/attributes");
const cityNames_18 = require("./Irish/cityNames");
const attributes_19 = require("./Iroquois/attributes");
const cityNames_19 = require("./Iroquois/cityNames");
const attributes_20 = require("./Kazakh/attributes");
const cityNames_20 = require("./Kazakh/cityNames");
const attributes_21 = require("./Korean/attributes");
const cityNames_21 = require("./Korean/cityNames");
const attributes_22 = require("./Latvian/attributes");
const cityNames_22 = require("./Latvian/cityNames");
const attributes_23 = require("./Lithuanian/attributes");
const cityNames_23 = require("./Lithuanian/cityNames");
const attributes_24 = require("./Malagasy/attributes");
const cityNames_24 = require("./Malagasy/cityNames");
const attributes_25 = require("./Malay/attributes");
const cityNames_25 = require("./Malay/cityNames");
const attributes_26 = require("./Maori/attributes");
const cityNames_26 = require("./Maori/cityNames");
const attributes_27 = require("./Mayan/attributes");
const cityNames_27 = require("./Mayan/cityNames");
const attributes_28 = require("./Monegasque/attributes");
const cityNames_28 = require("./Monegasque/cityNames");
const attributes_29 = require("./Moroccan/attributes");
const cityNames_29 = require("./Moroccan/cityNames");
const attributes_30 = require("./Nepalese/attributes");
const cityNames_30 = require("./Nepalese/cityNames");
const attributes_31 = require("./Ottoman/attributes");
const cityNames_31 = require("./Ottoman/cityNames");
const attributes_32 = require("./Panamanian/attributes");
const cityNames_32 = require("./Panamanian/cityNames");
const attributes_33 = require("./Polish/attributes");
const cityNames_33 = require("./Polish/cityNames");
const attributes_34 = require("./Portuguese/attributes");
const cityNames_34 = require("./Portuguese/cityNames");
const attributes_35 = require("./Ragusan/attributes");
const cityNames_35 = require("./Ragusan/cityNames");
const attributes_36 = require("./Romanian/attributes");
const cityNames_36 = require("./Romanian/cityNames");
const attributes_37 = require("./Scottish/attributes");
const cityNames_37 = require("./Scottish/cityNames");
const attributes_38 = require("./Serbian/attributes");
const cityNames_38 = require("./Serbian/cityNames");
const attributes_39 = require("./Sidonian/attributes");
const cityNames_39 = require("./Sidonian/cityNames");
const attributes_40 = require("./Singaporean/attributes");
const cityNames_40 = require("./Singaporean/cityNames");
const attributes_41 = require("./Slovak/attributes");
const cityNames_41 = require("./Slovak/cityNames");
const attributes_42 = require("./Somali/attributes");
const cityNames_42 = require("./Somali/cityNames");
const attributes_43 = require("./SouthAfrican/attributes");
const cityNames_43 = require("./SouthAfrican/cityNames");
const attributes_44 = require("./Sumerian/attributes");
const cityNames_44 = require("./Sumerian/cityNames");
const attributes_45 = require("./Tibetan/attributes");
const cityNames_45 = require("./Tibetan/cityNames");
const attributes_46 = require("./Timurid/attributes");
const cityNames_46 = require("./Timurid/cityNames");
const attributes_47 = require("./Tuvan/attributes");
const cityNames_47 = require("./Tuvan/cityNames");
const attributes_48 = require("./Ukrainian/attributes");
const cityNames_48 = require("./Ukrainian/cityNames");
const attributes_49 = require("./Vatican/attributes");
const cityNames_49 = require("./Vatican/cityNames");
const attributes_50 = require("./Venetian/attributes");
const cityNames_50 = require("./Venetian/cityNames");
const attributes_51 = require("./Yoruba/attributes");
const cityNames_51 = require("./Yoruba/cityNames");
const Leaders_1 = require("./Somali/Leaders");
const Leaders_2 = require("./Portuguese/Leaders");
const Leaders_3 = require("./Giblite/Leaders");
const Leaders_4 = require("./Afghan/Leaders");
const Leaders_5 = require("./Belgian/Leaders");
const Leaders_6 = require("./Malagasy/Leaders");
const Leaders_7 = require("./Hormuzi/Leaders");
const Leaders_8 = require("./Polish/Leaders");
const Leaders_9 = require("./Irish/Leaders");
const Leaders_10 = require("./Finnish/Leaders");
const Leaders_11 = require("./Czech/Leaders");
const Leaders_12 = require("./Argentine/Leaders");
const Leaders_13 = require("./Sidonian/Leaders");
const Leaders_14 = require("./Colombian/Leaders");
const Leaders_15 = require("./Latvian/Leaders");
const Leaders_16 = require("./Canadian/Leaders");
const Leaders_17 = require("./Kazakh/Leaders");
const Leaders_18 = require("./Tuvan/Leaders");
const Leaders_19 = require("./Singaporean/Leaders");
const Leaders_20 = require("./Monegasque/Leaders");
const Leaders_21 = require("./Panamanian/Leaders");
const Leaders_22 = require("./Danish/Leaders");
const Leaders_23 = require("./SouthAfrican/Leaders");
const Leaders_24 = require("./Yoruba/Leaders");
const Leaders_25 = require("./Malay/Leaders");
const Leaders_26 = require("./Venetian/Leaders");
const Leaders_27 = require("./Vatican/Leaders");
const Leaders_28 = require("./Maori/Leaders");
const Leaders_29 = require("./Nepalese/Leaders");
const Leaders_30 = require("./Ragusan/Leaders");
const Leaders_31 = require("./Scottish/Leaders");
const Leaders_32 = require("./Bulgarian/Leaders");
const Leaders_33 = require("./Tibetan/Leaders");
const Leaders_34 = require("./Serbian/Leaders");
const Leaders_35 = require("./Hungarian/Leaders");
const Leaders_36 = require("./Romanian/Leaders");
const Leaders_37 = require("./Slovak/Leaders");
const Leaders_38 = require("./Timurid/Leaders");
const Leaders_39 = require("./Sumerian/Leaders");
const Leaders_40 = require("./Lithuanian/Leaders");
const Leaders_41 = require("./Ukrainian/Leaders");
const Leaders_42 = require("./Moroccan/Leaders");
/**
 * The civilizations this package brings, in a fixed order: a game registering them should keep it, as a random draw
 *  picks from the registry in that order. New ones go at the end.
 */
exports.civilizations = [
    [
        Serbian_1.default,
        [Leaders_34.StefanDusan, Leaders_34.StefanNemanja, Leaders_34.PrincessMilica],
        attributes_38.default,
        cityNames_38.default,
    ],
    [
        Colombian_1.default,
        [Leaders_14.FranciscoDePaulaSantander, Leaders_14.SimonBolivar, Leaders_14.RafaelNunez],
        attributes_8.default,
        cityNames_8.default,
    ],
    [
        Slovak_1.default,
        [Leaders_37.SvatoplukI, Leaders_37.Pribina, Leaders_37.MatusCakTrenciansky],
        attributes_41.default,
        cityNames_41.default,
    ],
    [
        Belgian_1.default,
        [Leaders_5.AlbertI, Leaders_5.LeopoldI, Leaders_5.IsabellaClaraEugenia],
        attributes_4.default,
        cityNames_4.default,
    ],
    [
        Romanian_1.default,
        [
            Leaders_36.StephenTheGreat,
            Leaders_36.MichaelTheBrave,
            Leaders_36.AlexandruIoanCuza,
            Leaders_36.CarolI,
            Leaders_36.DoamnaChiajna,
        ],
        attributes_36.default,
        cityNames_36.default,
    ],
    [
        Argentine_1.default,
        [Leaders_12.DomingoFaustinoSarmiento, Leaders_12.BernardinoRivadavia, Leaders_12.BartolomeMitre, Leaders_12.JuanPeron],
        attributes_3.default,
        cityNames_3.default,
    ],
    [
        Afghan_1.default,
        [Leaders_4.AhmadShahDurrani, Leaders_4.DostMohammadKhan, Leaders_4.AmanullahKhan],
        attributes_1.default,
        cityNames_1.default,
    ],
    [
        Ukrainian_1.default,
        [Leaders_41.YaroslavTheWise, Leaders_41.OlgaOfKyiv, Leaders_41.IvanMazepa, Leaders_41.VolodymyrTheGreat],
        attributes_48.default,
        cityNames_48.default,
    ],
    [
        Tuvan_1.default,
        [Leaders_18.KhertekAnchimaaToka, Leaders_18.DondukKuular, Leaders_18.MongushBuyanBadyrgy],
        attributes_47.default,
        cityNames_47.default,
    ],
    [
        Czech_1.default,
        [Leaders_11.CharlesIV, Leaders_11.OttokarII, Leaders_11.TomasGarrigueMasaryk, Leaders_11.Libuse],
        attributes_9.default,
        cityNames_9.default,
    ],
    [
        Polish_1.default,
        [Leaders_8.BolesawITheBrave, Leaders_8.CasimirIIITheGreat, Leaders_8.Jadwiga, Leaders_8.JanIIISobieski],
        attributes_33.default,
        cityNames_33.default,
    ],
    [
        SouthAfrican_1.default,
        [Leaders_23.NelsonMandela, Leaders_23.LouisBotha, Leaders_23.JanSmuts],
        attributes_43.default,
        cityNames_43.default,
    ],
    [
        Somali_1.default,
        [Leaders_1.AdenAbdullahOsman, Leaders_1.MohammedAbdullahHassan, Leaders_1.YusufMahamudIbrahim, Leaders_1.Araweelo],
        attributes_42.default,
        cityNames_42.default,
    ],
    [
        Panamanian_1.default,
        [Leaders_21.ManuelAmadorGuerrero, Leaders_21.BelisarioPorras, Leaders_21.ArnulfoArias],
        attributes_32.default,
        cityNames_32.default,
    ],
    [
        Latvian_1.default,
        [Leaders_15.JanisCakste, Leaders_15.KarlisUlmanis, Leaders_15.ZigfridsAnnaMeierovics, Leaders_15.Viesturs],
        attributes_22.default,
        cityNames_22.default,
    ],
    [
        Sumerian_1.default,
        [Leaders_39.UrNammu, Leaders_39.Shulgi, Leaders_39.Gudea, Leaders_39.Kubaba, Leaders_39.Gilgamesh],
        attributes_44.default,
        cityNames_44.default,
    ],
    [
        Canadian_1.default,
        [Leaders_16.JohnAMacdonald, Leaders_16.WilfridLaurier, Leaders_16.LesterBPearson],
        attributes_7.default,
        cityNames_7.default,
    ],
    [
        Maori_1.default,
        [Leaders_28.PotatauTeWherowhero, Leaders_28.Tawhiao, Leaders_28.TeAtairangikaahu],
        attributes_26.default,
        cityNames_26.default,
    ],
    [
        Malagasy_1.default,
        [Leaders_6.Andrianampoinimerina, Leaders_6.RadamaI, Leaders_6.RanavalonaIII, Leaders_6.Rasoherina, Leaders_6.RanavalonaI],
        attributes_24.default,
        cityNames_24.default,
    ],
    [
        Malay_1.default,
        [Leaders_25.Parameswara, Leaders_25.MansurShah, Leaders_25.MahmudShah, Leaders_25.RatuHijau],
        attributes_25.default,
        cityNames_25.default,
    ],
    [
        Timurid_1.default,
        [Leaders_38.Timur, Leaders_38.ShahRukh, Leaders_38.UlughBeg, Leaders_38.HusaynBayqara],
        attributes_46.default,
        cityNames_46.default,
    ],
    [
        Lithuanian_1.default,
        [Leaders_40.VytautasTheGreat, Leaders_40.Gediminas, Leaders_40.Mindaugas, Leaders_40.Algirdas],
        attributes_23.default,
        cityNames_23.default,
    ],
    [
        Moroccan_1.default,
        [Leaders_42.YusufIbnTashfin, Leaders_42.AhmadAlMansur, Leaders_42.MoulayIsmail, Leaders_42.SayyidaAlHurra, Leaders_42.MohammedV],
        attributes_29.default,
        cityNames_29.default,
    ],
    [
        Kazakh_1.default,
        [Leaders_17.KereiKhan, Leaders_17.JanibekKhan, Leaders_17.KasymKhan, Leaders_17.TaukeKhan, Leaders_17.AblaiKhan],
        attributes_20.default,
        cityNames_20.default,
    ],
    [
        Hungarian_1.default,
        [Leaders_35.StephenI, Leaders_35.MatthiasCorvinus, Leaders_35.MaryOfHungary, Leaders_35.MariaTheresa, Leaders_35.LajosKossuth],
        attributes_17.default,
        cityNames_17.default,
    ],
    [
        Bulgarian_1.default,
        [Leaders_32.SimeonITheGreat, Leaders_32.Asparuh, Leaders_32.IvanAsenII, Leaders_32.Kaloyan, Leaders_32.BorisI],
        attributes_5.default,
        cityNames_5.default,
    ],
    [
        Scottish_1.default,
        [Leaders_31.RobertTheBruce, Leaders_31.MaryQueenOfScots, Leaders_31.KennethMacAlpin, Leaders_31.DavidI],
        attributes_37.default,
        cityNames_37.default,
    ],
    [
        Yoruba_1.default,
        [Leaders_24.Oduduwa, Leaders_24.Abiodun, Leaders_24.Orompoto, Leaders_24.Oranmiyan],
        attributes_51.default,
        cityNames_51.default,
    ],
    [
        Nepalese_1.default,
        [
            Leaders_29.PrithviNarayanShah,
            Leaders_29.RajendraLaxmi,
            Leaders_29.LalitTripuraSundari,
            Leaders_29.JungBahadurRana,
            Leaders_29.JayasthitiMalla,
        ],
        attributes_30.default,
        cityNames_30.default,
    ],
    [
        Tibetan_1.default,
        [
            Leaders_33.SongtsenGampo,
            Leaders_33.TrisongDetsen,
            Leaders_33.Thrimalo,
            Leaders_33.FifthDalaiLama,
            Leaders_33.ThirteenthDalaiLama,
        ],
        attributes_45.default,
        cityNames_45.default,
    ],
    [
        Portuguese_1.default,
        [Leaders_2.AfonsoI, Leaders_2.ManuelI, Leaders_2.MariaI, Leaders_2.MariaII, HenryTheNavigator_1.default, JoaoII_1.default],
        attributes_34.default,
        cityNames_34.default,
    ],
    [
        Danish_1.default,
        [Leaders_22.MargaretI, Leaders_22.ValdemarI, Leaders_22.ChristianIV],
        attributes_10.default,
        cityNames_10.default,
    ],
    [
        Irish_1.default,
        [Leaders_9.BrianBoru, Leaders_9.GrainneNiMhaille, Leaders_9.EamonDeValera, Leaders_9.MichaelCollins],
        attributes_18.default,
        cityNames_18.default,
    ],
    [
        Finnish_1.default,
        [Leaders_10.CGEMannerheim, Leaders_10.KJStahlberg, Leaders_10.UrhoKekkonen],
        attributes_12.default,
        cityNames_12.default,
    ],
    [
        Arabian_1.default,
        [AbdAlMalik_1.default, HarunAlRashid_1.default, ArwaAlSulayhi_1.default, Saladin_1.default],
        attributes_2.default,
        cityNames_2.default,
    ],
    [
        Byzantine_1.default,
        [JustinianI_1.default, BasilII_1.default, IreneOfAthens_1.default, Theodora_1.default],
        attributes_6.default,
        cityNames_6.default,
    ],
    [
        Dutch_1.default,
        [WilliamOfOrange_1.default, MauriceOfNassau_1.default, Wilhelmina_1.default],
        attributes_11.default,
        cityNames_11.default,
    ],
    [
        Hittite_1.default,
        [HattusiliI_1.default, MursiliI_1.default, SuppiluliumaI_1.default, Puduhepa_1.default],
        attributes_14.default,
        cityNames_14.default,
    ],
    [
        Iroquois_1.default,
        [Hiawatha_1.default, Jigonhsasee_1.default, Canasatego_1.default],
        attributes_19.default,
        cityNames_19.default,
    ],
    [
        Korean_1.default,
        [TaejoWangGeon_1.default, SejongTheGreat_1.default, Seondeok_1.default],
        attributes_21.default,
        cityNames_21.default,
    ],
    [
        Mayan_1.default,
        [KinichJanaabPakal_1.default, SmokeJaguar_1.default, LadySixSky_1.default],
        attributes_27.default,
        cityNames_27.default,
    ],
    [
        Ottoman_1.default,
        [OsmanI_1.default, MehmedII_1.default, SuleimanTheMagnificent_1.default, KosemSultan_1.default],
        attributes_31.default,
        cityNames_31.default,
    ],
    [
        HolyRoman_1.default,
        [Charlemagne_1.default, OttoTheGreat_1.default, Theophanu_1.default, FrederickBarbarossa_1.default],
        attributes_15.default,
        cityNames_15.default,
    ],
];
/** Single cities, which only ever play as city states (`cityStateOnly`), in a fixed order as above. */
exports.cityStates = [
    [
        Monegasque_1.default,
        [Leaders_20.LouiseHippolyte, Leaders_20.AlbertIOfMonaco, Leaders_20.RainierIII],
        attributes_28.default,
        cityNames_28.default,
    ],
    [Giblite_1.default, [Leaders_3.Ahiram, Leaders_3.RibHadda, Leaders_3.Yehawmilk], attributes_13.default, cityNames_13.default],
    [
        Hormuzi_1.default,
        [Leaders_7.BahauddinAyaz, Leaders_7.TuranShah, Leaders_7.SaifAdDin],
        attributes_16.default,
        cityNames_16.default,
    ],
    [
        Venetian_1.default,
        [Leaders_26.PietroIIOrseolo, Leaders_26.EnricoDandolo, Leaders_26.FrancescoFoscari],
        attributes_50.default,
        cityNames_50.default,
    ],
    [
        Singaporean_1.default,
        [Leaders_19.LeeKuanYew, Leaders_19.YusofIshak, Leaders_19.SangNilaUtama],
        attributes_40.default,
        cityNames_40.default,
    ],
    [
        Sidonian_1.default,
        [Leaders_13.EshmunazarII, Leaders_13.Amoashtart, Leaders_13.Abdalonymus],
        attributes_39.default,
        cityNames_39.default,
    ],
    [Ragusan_1.default, [Leaders_30.RectorOfRagusa], attributes_35.default, cityNames_35.default],
    [Vatican_1.default, [Leaders_27.PiusXI, Leaders_27.JohnXXIII, Leaders_27.JuliusII], attributes_49.default, cityNames_49.default],
];
/** More leaders for civilizations of other packages, for a game that has them. */
exports.extraLeaders = [
    [Sioux_1.default, [RedCloud_1.default, SpottedTail_1.default]],
    [Brazilian_1.default, [IsabelPrincessImperial_1.default, GetulioVargas_1.default]],
    [Australian_1.default, [RobertMenzies_1.default, EdmundBarton_1.default]],
    [Carthaginian_1.default, [Dido_1.default]],
    [Celtic_1.default, [Boudica_1.default, Cartimandua_1.default, Vercingetorix_1.default]],
    [Persian_1.default, [CyrusTheGreat_1.default, DariusI_1.default, Boran_1.default]],
    [Ethiopian_1.default, [ZaraYaqob_1.default]],
    [American_1.default, [FranklinDRoosevelt_1.default]],
    [Egyptian_1.default, [Cleopatra_1.default, Hatshepsut_1.default]],
    [English_1.default, [Victoria_1.default]],
    [French_1.default, [JoanOfArc_1.default, LouisXIV_1.default, CharlesDeGaulle_1.default]],
    [Russian_1.default, [PeterTheGreat_1.default]],
    [Chinese_1.default, [QinShiHuang_1.default]],
    [Greek_1.default, [Pericles_1.default]],
    [Indian_1.default, [Ashoka_1.default]],
    [Mongol_1.default, [KublaiKhan_1.default]],
    [Roman_1.default, [Augustus_1.default]],
];
/**
 * City names another civilization's package gives it that one of these has too: a game with both should give the name
 *  to the second, so no two cities share it (Sumer's cities, which the Babylonian list has, say, or Kyzyl, the Tuvans'
 *  capital, which the Russian list has).
 */
exports.cityNameMoves = [
    ['Ur', Babylonian_1.default, Sumerian_1.default],
    ['Uruk', Babylonian_1.default, Sumerian_1.default],
    ['Eridu', Babylonian_1.default, Sumerian_1.default],
    ['Lagash', Babylonian_1.default, Sumerian_1.default],
    ['Nippur', Babylonian_1.default, Sumerian_1.default],
    ['Kish', Babylonian_1.default, Sumerian_1.default],
    ['Girsu', Babylonian_1.default, Sumerian_1.default],
    ['Umma', Babylonian_1.default, Sumerian_1.default],
    ['Larsa', Babylonian_1.default, Sumerian_1.default],
    ['Isin', Babylonian_1.default, Sumerian_1.default],
    ['Shuruppak', Babylonian_1.default, Sumerian_1.default],
    ['Adab', Babylonian_1.default, Sumerian_1.default],
    ['Bad-tibira', Babylonian_1.default, Sumerian_1.default],
    ['Zabalam', Babylonian_1.default, Sumerian_1.default],
    ['Kisurra', Babylonian_1.default, Sumerian_1.default],
    ['Marad', Babylonian_1.default, Sumerian_1.default],
    ['Akshak', Babylonian_1.default, Sumerian_1.default],
    ['Kuara', Babylonian_1.default, Sumerian_1.default],
    ['Urum', Babylonian_1.default, Sumerian_1.default],
    ['Kyzyl', Russian_1.default, Tuvan_1.default],
    ['Vancouver', American_1.default, Canadian_1.default],
    ['Aachen', German_1.default, HolyRoman_1.default],
];
/** More city names for civilizations of other packages, after their own, for a game that has them. */
exports.extraCityNames = [
    [
        Babylonian_1.default,
        [
            'Dur-Kurigalzu',
            'Kazallu',
            'Sippar-Amnanum',
            'Shaduppum',
            'Nerebtum',
            'Me-Turan',
            'Malgium',
            'Rapiqum',
            'Mankisum',
            'Haradum',
            'Hursagkalama',
            'Dur-Abi-eshuh',
            'Dur-Yakin',
            'Idu',
        ],
    ],
];
//# sourceMappingURL=roster.js.map