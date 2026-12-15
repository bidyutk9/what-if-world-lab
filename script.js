
/* =====================================================
   WHAT IF? — WORLD LAB
   MULTILINGUAL 3D SIMULATION ENGINE
   English | Assamese | Hindi

   Created by Bidyut Kalita
   bidyutscreations
===================================================== */

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

/* =====================================================
   1. DOM ELEMENTS
===================================================== */

const $ = (id) => document.getElementById(id);

const ui = {
  container: $("threeCanvas"),
  loading: $("loadingScreen"),
  title: $("worldTitle"),
  description: $("worldDescription"),
  clock: $("clock"),

  gravity: $("gravitySlider"),
  gravityValue: $("gravityValue"),
  gravityStat: $("gravityStat"),

  weather: $("weatherSelect"),
  time: $("timeSlider"),
  timeValue: $("timeValue"),
  speed: $("speedSlider"),
  speedValue: $("speedValue"),

  temperature: $("temperatureStat"),
  atmosphere: $("atmosphereStat"),

  rotate: $("autoRotateBtn"),
  pause: $("pauseBtn"),

  random: $("randomBtn"),
  reset: $("resetBtn"),
  save: $("saveBtn"),
  share: $("shareBtn"),

  help: $("helpBtn"),
  fullscreen: $("fullscreenBtn"),
  modal: $("helpModal"),
  closeHelp: $("closeHelp"),
  closeHelpBottom: $("closeHelpBottom"),
  language: $("languageSelect"),
  toast: $("toast")
};

/* =====================================================
   2. TRANSLATIONS
===================================================== */

const translations = {

  en: {
    simulationLive: "SIMULATION LIVE",
    experimentLab: "EXPERIMENT LAB",
    experiments: "Experiments",
    chooseExperiment: "Choose a world to explore.",

    normalWorld: "Normal World",
    normalWorldDesc: "A balanced planet",
    gravityWorld: "Gravity Shift",
    gravityWorldDesc: "Change gravity",
    stormWorld: "Storm Planet",
    stormWorldDesc: "A world of storms",
    nightWorld: "Dark World",
    nightWorldDesc: "Explore the night",
    sunnyWorld: "Sunny World",
    sunnyWorldDesc: "A bright new world",
    alienWorld: "Alien World",
    alienWorldDesc: "An unusual planet",

    randomWorld: "Random World",
    resetWorld: "Reset World",
    sidebarTip: "Change the rules and discover what happens!",

    yourUniverse: "YOUR UNIVERSE",
    worldTime: "WORLD TIME",
    loadingWorld: "Creating your world...",
    preparingSimulation: "Preparing 3D simulation",
    liveWorld: "LIVE WORLD",
    autoRotate: "Auto Rotate",
    manualRotate: "Manual Rotate",
    pause: "Pause",
    resume: "Resume",
    interactiveSimulation: "Interactive 3D Simulation",
    dragToExplore: "Drag to rotate · Scroll to zoom",

    worldControls: "WORLD CONTROLS",
    changeReality: "Change Reality",
    adjustConditions: "Adjust your world's conditions.",

    gravity: "Gravity",
    low: "Low",
    normal: "Normal",
    high: "High",

    weather: "Weather",
    clearWeather: "Clear",
    rain: "Rain",
    storm: "Storm",
    snow: "Snow",
    fog: "Fog",

    timeOfDay: "Time of Day",
    midnight: "Midnight",
    noon: "Noon",

    simulationSpeed: "Simulation Speed",
    slow: "Slow",
    fast: "Fast",

    worldStatistics: "WORLD STATISTICS",
    temperature: "Temperature",
    atmosphere: "Atmosphere",

    saveWorld: "Save World",
    shareWorld: "Share World",

    footerTagline: "Change the Rules. Explore the Impossible.",

    welcome: "WELCOME TO WORLD LAB",
    howToExplore: "How to Explore",
    chooseWorldHelp: "Choose an experiment",
    chooseWorldHelpDesc: "Select different worlds from the experiment panel.",
    changeSettingsHelp: "Change the settings",
    changeSettingsHelpDesc: "Adjust gravity, weather, time and simulation speed.",
    explorePlanetHelp: "Explore the planet",
    explorePlanetHelpDesc: "Drag to rotate and scroll to zoom in or out.",
    saveShareHelp: "Save and share",
    saveShareHelpDesc: "Save your experiment or share it with others.",
    letsExplore: "Let's Explore",

    normalTitle: "Our Normal World",
    normalDescription: "Explore a familiar planet under normal conditions.",
    gravityTitle: "Low Gravity",
    gravityDescription: "What happens when gravity becomes much weaker?",
    stormTitle: "Storm World",
    stormDescription: "A planet covered by dramatic atmospheric activity.",
    nightTitle: "Endless Night",
    nightDescription: "Explore a world without direct daylight.",
    sunnyTitle: "Solar World",
    sunnyDescription: "Experience a brighter and warmer planet.",
    alienTitle: "Alien World",
    alienDescription: "Explore a fictional world beyond our familiar environment.",

    customTitle: "Custom Universe",
    customDescription: "You are changing the physical conditions of this world.",
    customWeatherTitle: "Custom Weather Experiment",
    restoredTitle: "Restored Universe",
    restoredDescription: "Your previously saved experiment has been restored.",
    sharedTitle: "Shared Custom Universe",
    sharedDescription: "You are exploring another creator's world.",

    atmosphereNormal: "Normal",
    atmosphereRainy: "Rainy",
    atmosphereStormy: "Stormy",
    atmosphereSnow: "Snow",
    atmosphereFoggy: "Foggy",
    atmosphereUnstable: "Unstable",
    atmosphereDark: "Dark",
    atmosphereClear: "Clear",
    atmosphereAlien: "Alien",

    activated: "activated",
    saved: "Your experiment has been saved!",
    saveError: "Unable to save. Check browser storage.",
    copied: "Experiment link copied!",
    linkCopied: "Link copied!",
    copyError: "Unable to copy link. Try HTTPS.",
    sharedLoaded: "Shared world loaded!",
    invalidLink: "Invalid shared experiment link.",
    worldReset: "World restored to normal",
    fullscreenError: "Fullscreen is not available.",
    simulationPaused: "SIMULATION PAUSED",
    worldReady: "WORLD READY",
    simulationError: "SIMULATION ERROR",
    loadingError: "Unable to create your universe.",
    loadingErrorDesc: "Please check your internet connection and reload."
  },

  as: {
    simulationLive: "চিমুলেচন চলি আছে",
    experimentLab: "পৰীক্ষাগাৰ",
    experiments: "পৰীক্ষাসমূহ",
    chooseExperiment: "অন্বেষণ কৰিবলৈ এখন পৃথিৱী বাছনি কৰক।",

    normalWorld: "সাধাৰণ পৃথিৱী",
    normalWorldDesc: "এখন সন্তুলিত গ্ৰহ",
    gravityWorld: "মাধ্যাকৰ্ষণৰ পৰিৱৰ্তন",
    gravityWorldDesc: "মাধ্যাকৰ্ষণ সলনি কৰক",
    stormWorld: "ধুমুহাৰ গ্ৰহ",
    stormWorldDesc: "ধুমুহাৰে ভৰা এখন পৃথিৱী",
    nightWorld: "আন্ধাৰ পৃথিৱী",
    nightWorldDesc: "ৰাতিৰ পৃথিৱী অন্বেষণ কৰক",
    sunnyWorld: "ৰ'দঘাই পৃথিৱী",
    sunnyWorldDesc: "এখন উজ্জ্বল পৃথিৱী",
    alienWorld: "অচিনাকি পৃথিৱী",
    alienWorldDesc: "এখন ব্যতিক্ৰমী গ্ৰহ",

    randomWorld: "যাদৃচ্ছিক পৃথিৱী",
    resetWorld: "পুনৰ আৰম্ভ কৰক",
    sidebarTip: "নিয়ম সলনি কৰক আৰু কি ঘটে চাওক!",

    yourUniverse: "আপোনাৰ বিশ্বব্ৰহ্মাণ্ড",
    worldTime: "পৃথিৱীৰ সময়",
    loadingWorld: "আপোনাৰ পৃথিৱীখন সৃষ্টি হৈ আছে...",
    preparingSimulation: "3D চিমুলেচন প্ৰস্তুত কৰা হৈছে",
    liveWorld: "সজীৱ পৃথিৱী",
    autoRotate: "স্বয়ংক্ৰিয় ঘূৰণ",
    manualRotate: "হাতেৰে ঘূৰাওক",
    pause: "বিৰতি",
    resume: "পুনৰ আৰম্ভ",
    interactiveSimulation: "ইণ্টাৰেক্টিভ 3D চিমুলেচন",
    dragToExplore: "ঘূৰাবলৈ টানি নিয়ক · ডাঙৰকৈ চাবলৈ স্ক্ৰল কৰক",

    worldControls: "পৃথিৱীৰ নিয়ন্ত্ৰণ",
    changeReality: "পৃথিৱী সলনি কৰক",
    adjustConditions: "আপোনাৰ পৃথিৱীৰ পৰিস্থিতি নিয়ন্ত্ৰণ কৰক।",

    gravity: "মাধ্যাকৰ্ষণ",
    low: "কম",
    normal: "স্বাভাৱিক",
    high: "বেছি",

    weather: "বতৰ",
    clearWeather: "ফৰকাল",
    rain: "বৰষুণ",
    storm: "ধুমুহা",
    snow: "তুষাৰপাত",
    fog: "কুঁৱলী",

    timeOfDay: "দিনৰ সময়",
    midnight: "মাজনিশা",
    noon: "দুপৰীয়া",

    simulationSpeed: "চিমুলেচনৰ গতি",
    slow: "লেহেমীয়া",
    fast: "দ্ৰুত",

    worldStatistics: "পৃথিৱীৰ পৰিসংখ্যা",
    temperature: "উষ্ণতা",
    atmosphere: "বায়ুমণ্ডল",

    saveWorld: "পৃথিৱী সংৰক্ষণ",
    shareWorld: "আনক শ্বেয়াৰ কৰক",

    footerTagline: "নিয়ম সলনি কৰক। অসম্ভৱক অন্বেষণ কৰক।",

    welcome: "WORLD LAB-লৈ স্বাগতম",
    howToExplore: "কেনেকৈ ব্যৱহাৰ কৰিব",
    chooseWorldHelp: "এটা পৰীক্ষা বাছনি কৰক",
    chooseWorldHelpDesc: "পৰীক্ষাৰ তালিকাৰ পৰা বিভিন্ন পৃথিৱী বাছনি কৰক।",
    changeSettingsHelp: "ছেটিংছ সলনি কৰক",
    changeSettingsHelpDesc: "মাধ্যাকৰ্ষণ, বতৰ, সময় আৰু চিমুলেচনৰ গতি নিয়ন্ত্ৰণ কৰক।",
    explorePlanetHelp: "গ্ৰহটো অন্বেষণ কৰক",
    explorePlanetHelpDesc: "ঘূৰাবলৈ টানি নিয়ক আৰু জুম কৰিবলৈ স্ক্ৰল কৰক।",
    saveShareHelp: "সংৰক্ষণ আৰু শ্বেয়াৰ কৰক",
    saveShareHelpDesc: "আপোনাৰ পৰীক্ষা সংৰক্ষণ কৰক বা আনৰ সৈতে শ্বেয়াৰ কৰক।",
    letsExplore: "আহক, অন্বেষণ কৰোঁ",

    normalTitle: "আমাৰ সাধাৰণ পৃথিৱী",
    normalDescription: "স্বাভাৱিক পৰিস্থিতিত এখন চিনাকি গ্ৰহ অন্বেষণ কৰক।",
    gravityTitle: "কম মাধ্যাকৰ্ষণ",
    gravityDescription: "মাধ্যাকৰ্ষণ শক্তি বহুত কমি গ'লে কি হ'ব?",
    stormTitle: "ধুমুহাৰ পৃথিৱী",
    stormDescription: "তীব্ৰ বায়ুমণ্ডলীয় পৰিৱৰ্তনেৰে ভৰা এখন গ্ৰহ।",
    nightTitle: "অন্তহীন ৰাতি",
    nightDescription: "সূৰ্যৰ পোহৰ নথকা এখন পৃথিৱী অন্বেষণ কৰক।",
    sunnyTitle: "সূৰ্যৰ পৃথিৱী",
    sunnyDescription: "অধিক উজ্জ্বল আৰু উষ্ণ এখন গ্ৰহ অনুভৱ কৰক।",
    alienTitle: "অচিনাকি পৃথিৱী",
    alienDescription: "আমাৰ চিনাকি পৰিৱেশৰ বাহিৰৰ এখন কাল্পনিক পৃথিৱী অন্বেষণ কৰক।",

    customTitle: "নিজৰ পৃথিৱী",
    customDescription: "আপুনি এই পৃথিৱীৰ ভৌতিক পৰিস্থিতি সলনি কৰি আছে।",
    customWeatherTitle: "নিজৰ বতৰৰ পৰীক্ষা",
    restoredTitle: "পূৰ্বৰ পৃথিৱী পুনৰুদ্ধাৰ",
    restoredDescription: "আপোনাৰ আগতে সংৰক্ষণ কৰা পৰীক্ষাটো পুনৰুদ্ধাৰ কৰা হৈছে।",
    sharedTitle: "শ্বেয়াৰ কৰা পৃথিৱী",
    sharedDescription: "আপুনি আন এজন সৃষ্টিকৰ্তাৰ পৃথিৱী অন্বেষণ কৰি আছে।",

    atmosphereNormal: "স্বাভাৱিক",
    atmosphereRainy: "বৰষুণীয়া",
    atmosphereStormy: "ধুমুহাময়",
    atmosphereSnow: "তুষাৰপাত",
    atmosphereFoggy: "কুঁৱলীময়",
    atmosphereUnstable: "অস্থিৰ",
    atmosphereDark: "আন্ধাৰ",
    atmosphereClear: "ফৰকাল",
    atmosphereAlien: "অচিনাকি",

    activated: "সক্ৰিয় কৰা হৈছে",
    saved: "আপোনাৰ পৰীক্ষাটো সংৰক্ষণ কৰা হ'ল!",
    saveError: "সংৰক্ষণ কৰিব পৰা নগ'ল। ব্ৰাউজাৰৰ ষ্ট'ৰেজ পৰীক্ষা কৰক।",
    copied: "পৃথিৱীৰ লিংক কপি কৰা হ'ল!",
    linkCopied: "লিংক কপি কৰা হ'ল!",
    copyError: "লিংক কপি কৰিব পৰা নগ'ল। HTTPS ব্যৱহাৰ কৰক।",
    sharedLoaded: "শ্বেয়াৰ কৰা পৃথিৱীখন খোলা হৈছে!",
    invalidLink: "অবৈধ শ্বেয়াৰ লিংক।",
    worldReset: "পৃথিৱীখন স্বাভাৱিক অৱস্থালৈ ঘূৰাই অনা হ'ল",
    fullscreenError: "ফুলস্ক্ৰীণ সুবিধা উপলব্ধ নহয়।",
    simulationPaused: "চিমুলেচন স্থগিত",
    worldReady: "পৃথিৱী প্ৰস্তুত",
    simulationError: "চিমুলেচনত সমস্যা",
    loadingError: "আপোনাৰ পৃথিৱী সৃষ্টি কৰিব পৰা নগ'ল।",
    loadingErrorDesc: "ইণ্টাৰনেট সংযোগ পৰীক্ষা কৰি পুনৰ লোড কৰক।"
  },

  hi: {
    simulationLive: "सिमुलेशन चालू है",
    experimentLab: "प्रयोगशाला",
    experiments: "प्रयोग",
    chooseExperiment: "अन्वेषण के लिए एक दुनिया चुनें।",

    normalWorld: "सामान्य दुनिया",
    normalWorldDesc: "एक संतुलित ग्रह",
    gravityWorld: "गुरुत्वाकर्षण बदलाव",
    gravityWorldDesc: "गुरुत्वाकर्षण बदलें",
    stormWorld: "तूफानी ग्रह",
    stormWorldDesc: "तूफानों की दुनिया",
    nightWorld: "अंधेरी दुनिया",
    nightWorldDesc: "रात का अन्वेषण करें",
    sunnyWorld: "धूप वाली दुनिया",
    sunnyWorldDesc: "एक उज्ज्वल नई दुनिया",
    alienWorld: "एलियन दुनिया",
    alienWorldDesc: "एक अनोखा ग्रह",

    randomWorld: "रैंडम दुनिया",
    resetWorld: "दुनिया रीसेट करें",
    sidebarTip: "नियम बदलें और देखें कि क्या होता है!",

    yourUniverse: "आपका ब्रह्मांड",
    worldTime: "दुनिया का समय",
    loadingWorld: "आपकी दुनिया बनाई जा रही है...",
    preparingSimulation: "3D सिमुलेशन तैयार हो रहा है",
    liveWorld: "लाइव दुनिया",
    autoRotate: "ऑटो रोटेट",
    manualRotate: "मैनुअल रोटेट",
    pause: "रोकें",
    resume: "फिर शुरू करें",
    interactiveSimulation: "इंटरैक्टिव 3D सिमुलेशन",
    dragToExplore: "घुमाने के लिए खींचें · ज़ूम करने के लिए स्क्रॉल करें",

    worldControls: "दुनिया के नियंत्रण",
    changeReality: "दुनिया बदलें",
    adjustConditions: "अपनी दुनिया की स्थितियां बदलें।",

    gravity: "गुरुत्वाकर्षण",
    low: "कम",
    normal: "सामान्य",
    high: "अधिक",

    weather: "मौसम",
    clearWeather: "साफ",
    rain: "बारिश",
    storm: "तूफान",
    snow: "बर्फबारी",
    fog: "कोहरा",

    timeOfDay: "दिन का समय",
    midnight: "आधी रात",
    noon: "दोपहर",

    simulationSpeed: "सिमुलेशन की गति",
    slow: "धीमा",
    fast: "तेज़",

    worldStatistics: "दुनिया के आंकड़े",
    temperature: "तापमान",
    atmosphere: "वायुमंडल",

    saveWorld: "दुनिया सेव करें",
    shareWorld: "दुनिया शेयर करें",

    footerTagline: "नियम बदलें। असंभव की खोज करें।",

    welcome: "WORLD LAB में आपका स्वागत है",
    howToExplore: "कैसे इस्तेमाल करें",
    chooseWorldHelp: "एक प्रयोग चुनें",
    chooseWorldHelpDesc: "प्रयोग पैनल से अलग-अलग दुनिया चुनें।",
    changeSettingsHelp: "सेटिंग्स बदलें",
    changeSettingsHelpDesc: "गुरुत्वाकर्षण, मौसम, समय और सिमुलेशन की गति बदलें।",
    explorePlanetHelp: "ग्रह का अन्वेषण करें",
    explorePlanetHelpDesc: "घुमाने के लिए खींचें और ज़ूम करने के लिए स्क्रॉल करें।",
    saveShareHelp: "सेव और शेयर करें",
    saveShareHelpDesc: "अपने प्रयोग को सेव करें या दूसरों के साथ शेयर करें।",
    letsExplore: "आइए, अन्वेषण करें",

    normalTitle: "हमारी सामान्य दुनिया",
    normalDescription: "सामान्य परिस्थितियों में एक परिचित ग्रह का अन्वेषण करें।",
    gravityTitle: "कम गुरुत्वाकर्षण",
    gravityDescription: "जब गुरुत्वाकर्षण बहुत कमजोर हो जाए तो क्या होगा?",
    stormTitle: "तूफानी दुनिया",
    stormDescription: "तेज़ वायुमंडलीय गतिविधियों से घिरा एक ग्रह।",
    nightTitle: "अंतहीन रात",
    nightDescription: "सीधी धूप के बिना एक दुनिया का अन्वेषण करें।",
    sunnyTitle: "सौर दुनिया",
    sunnyDescription: "एक अधिक उज्ज्वल और गर्म ग्रह का अनुभव करें।",
    alienTitle: "एलियन दुनिया",
    alienDescription: "हमारे परिचित वातावरण से परे एक काल्पनिक दुनिया का अन्वेषण करें।",

    customTitle: "आपकी अपनी दुनिया",
    customDescription: "आप इस दुनिया की भौतिक स्थितियों को बदल रहे हैं।",
    customWeatherTitle: "कस्टम मौसम प्रयोग",
    restoredTitle: "पुनर्स्थापित दुनिया",
    restoredDescription: "आपका पहले सेव किया गया प्रयोग वापस लाया गया है।",
    sharedTitle: "शेयर की गई दुनिया",
    sharedDescription: "आप किसी दूसरे निर्माता की दुनिया देख रहे हैं।",

    atmosphereNormal: "सामान्य",
    atmosphereRainy: "बारिश",
    atmosphereStormy: "तूफानी",
    atmosphereSnow: "बर्फबारी",
    atmosphereFoggy: "कोहरे वाला",
    atmosphereUnstable: "अस्थिर",
    atmosphereDark: "अंधेरा",
    atmosphereClear: "साफ",
    atmosphereAlien: "एलियन",

    activated: "सक्रिय किया गया",
    saved: "आपका प्रयोग सेव हो गया!",
    saveError: "सेव नहीं हो सका। ब्राउज़र स्टोरेज जांचें।",
    copied: "प्रयोग का लिंक कॉपी हो गया!",
    linkCopied: "लिंक कॉपी हो गया!",
    copyError: "लिंक कॉपी नहीं हो सका। HTTPS आज़माएं।",
    sharedLoaded: "शेयर की गई दुनिया खुल गई!",
    invalidLink: "अमान्य शेयर लिंक।",
    worldReset: "दुनिया सामान्य स्थिति में लौट आई",
    fullscreenError: "फुलस्क्रीन उपलब्ध नहीं है।",
    simulationPaused: "सिमुलेशन रुका हुआ है",
    worldReady: "दुनिया तैयार है",
    simulationError: "सिमुलेशन में त्रुटि",
    loadingError: "आपकी दुनिया नहीं बनाई जा सकी।",
    loadingErrorDesc: "इंटरनेट कनेक्शन जांचें और फिर से लोड करें।"
  }
};

let currentLanguage = "en";

function t(key) {
  return translations[currentLanguage]?.[key]
    ?? translations.en[key]
    ?? key;
}

/* =====================================================
   3. LANGUAGE SYSTEM
===================================================== */

function setLanguage(language, save = true) {
  if (!translations[language]) language = "en";

  currentLanguage = language;

  document.documentElement.lang = language;

  document.body.classList.remove("lang-en", "lang-as", "lang-hi");
  document.body.classList.add(`lang-${language}`);

  if (ui.language) {
    ui.language.value = language;
  }

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    const translation = translations[language][key];

    if (translation !== undefined) {
      element.textContent = translation;
    }
  });

  if (save) {
    try {
      localStorage.setItem("whatIfWorldLanguage", language);
    } catch (error) {
      console.warn("Language preference could not be saved.");
    }
  }

  updateDynamicText();
  updateInterface();
  updateButtons();
}

function updateDynamicText() {
  if (!ui.title || !ui.description) return;

  const titleKeys = {
    normal: ["normalTitle", "normalDescription"],
    gravity: ["gravityTitle", "gravityDescription"],
    storm: ["stormTitle", "stormDescription"],
    night: ["nightTitle", "nightDescription"],
    sunny: ["sunnyTitle", "sunnyDescription"],
    alien: ["alienTitle", "alienDescription"],
    custom: ["customTitle", "customDescription"],
    customWeather: ["customWeatherTitle", "customDescription"],
    restored: ["restoredTitle", "restoredDescription"],
    shared: ["sharedTitle", "sharedDescription"]
  };

  const keys = titleKeys[state.experiment];

  if (keys) {
    ui.title.textContent = t(keys[0]);
    ui.description.textContent = t(keys[1]);
  }

  document.querySelectorAll(".experiment").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.experiment === state.experiment
    );
  });
}

function updateButtons() {
  if (!ui.rotate || !ui.pause) return;

  ui.rotate.innerHTML = state.autoRotate
    ? `<span>⟳</span> ${t("autoRotate")}`
    : `<span>⟳</span> ${t("manualRotate")}`;

  ui.pause.innerHTML = state.paused
    ? `<span>▶</span> ${t("resume")}`
    : `<span>Ⅱ</span> ${t("pause")}`;
}

function restoreLanguage() {
  try {
    const saved = localStorage.getItem("whatIfWorldLanguage");

    if (saved && translations[saved]) {
      return saved;
    }
  } catch (error) {
    console.warn("Language preference unavailable.");
  }

  return "en";
}

if (ui.language) {
  ui.language.addEventListener("change", () => {
    setLanguage(ui.language.value);
  });
}

/* =====================================================
   4. SIMULATION STATE
===================================================== */

const state = {
  experiment: "normal",
  gravity: 100,
  weather: "clear",
  time: 12,
  speed: 1,
  autoRotate: true,
  paused: false,
  elapsed: 0,
  temperature: 22
};

const presets = {
  normal: {
    gravity: 100,
    weather: "clear",
    time: 12,
    temperature: 22,
    planet: "normal"
  },

  gravity: {
    gravity: 25,
    weather: "clear",
    time: 12,
    temperature: 22,
    planet: "normal"
  },

  storm: {
    gravity: 100,
    weather: "storm",
    time: 16,
    temperature: 18,
    planet: "storm"
  },

  night: {
    gravity: 100,
    weather: "clear",
    time: 0,
    temperature: -12,
    planet: "night"
  },

  sunny: {
    gravity: 100,
    weather: "clear",
    time: 14,
    temperature: 38,
    planet: "sunny"
  },

  alien: {
    gravity: 65,
    weather: "fog",
    time: 18,
    temperature: -35,
    planet: "alien"
  }
};

const experimentNames = Object.keys(presets);

/* =====================================================
   5. THREE.JS VARIABLES
===================================================== */

let scene;
let camera;
let renderer;
let controls;

let planet;
let cloudLayer;
let atmosphere;
let sunLight;

let stars;
let orbiters = [];
let weatherParticles;
let weatherMaterial;
let planetMaterial;
let cloudMaterial;

let clock;
let lightningTimer = 0;
let lightningFlash = 0;
let resizeObserver;

/* =====================================================
   6. INITIALIZATION
===================================================== */

function init() {
  if (!ui.container) {
    throw new Error("3D container not found.");
  }

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x080d19);

  camera = new THREE.PerspectiveCamera(
    45,
    ui.container.clientWidth / ui.container.clientHeight,
    0.1,
    200
  );

  camera.position.set(0, 3.5, 9);

  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: false,
    powerPreference: "high-performance"
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(
    ui.container.clientWidth,
    ui.container.clientHeight
  );

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  ui.container.appendChild(renderer.domElement);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.045;
  controls.minDistance = 4;
  controls.maxDistance = 14;
  controls.enablePan = false;
  controls.autoRotate = true;

  clock = new THREE.Clock();

  addLights();
  addStars();
  createPlanet();
  createClouds();
  createAtmosphere();
  createOrbiters();
  createWeather();

  resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(ui.container);

  window.addEventListener("resize", resize);

  applyExperiment("normal", false);

  updateSun();

  if (ui.loading) {
    setTimeout(() => {
      ui.loading.style.display = "none";
    }, 800);
  }

  animate();
}

/* =====================================================
   7. LIGHTING
===================================================== */

function addLights() {
  const ambient = new THREE.AmbientLight(0x8fa8dc, 1.0);
  scene.add(ambient);

  sunLight = new THREE.DirectionalLight(0xffedc2, 3.0);
  sunLight.position.set(6, 4, 5);
  scene.add(sunLight);

  const rimLight = new THREE.PointLight(0x637dff, 25, 20);
  rimLight.position.set(-5, 2, -4);
  scene.add(rimLight);
}

/* =====================================================
   8. STARS
===================================================== */

function addStars() {
  const count = 2500;
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const radius = 35 + Math.random() * 45;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    positions[i * 3] =
      radius * Math.sin(phi) * Math.cos(theta);

    positions[i * 3 + 1] =
      radius * Math.cos(phi);

    positions[i * 3 + 2] =
      radius * Math.sin(phi) * Math.sin(theta);
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  const material = new THREE.PointsMaterial({
    color: 0xd9e8ff,
    size: 0.09,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true
  });

  stars = new THREE.Points(geometry, material);
  scene.add(stars);
}

/* =====================================================
   9. PLANET TEXTURE
===================================================== */

function createPlanetTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 1024;

  const ctx = canvas.getContext("2d");

  const image = ctx.createImageData(
    canvas.width,
    canvas.height
  );

  for (let i = 0; i < image.data.length; i += 4) {
    const variation = Math.random() * 18;

    image.data[i] = 16 + variation;
    image.data[i + 1] = 65 + variation;
    image.data[i + 2] = 105 + variation;
    image.data[i + 3] = 255;
  }

  ctx.putImageData(image, 0, 0);

  const continents = [
    { x: 250, y: 270, rx: 190, ry: 230 },
    { x: 520, y: 580, rx: 110, ry: 190 },
    { x: 900, y: 260, rx: 220, ry: 145 },
    { x: 1250, y: 580, rx: 250, ry: 190 },
    { x: 1650, y: 300, rx: 210, ry: 230 },
    { x: 1900, y: 690, rx: 130, ry: 110 }
  ];

  continents.forEach((c, index) => {
    ctx.beginPath();

    const points = 30;

    for (let i = 0; i <= points; i++) {
      const angle = (i / points) * Math.PI * 2;
      const variation = 0.78 + Math.random() * 0.38;

      const x = c.x + Math.cos(angle) * c.rx * variation;
      const y = c.y + Math.sin(angle) * c.ry * variation;

      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    ctx.closePath();

    const shades = [
      "#438c58",
      "#4d9a65",
      "#8b9b55",
      "#647d4b",
      "#a1a56b"
    ];

    ctx.fillStyle = shades[index % shades.length];
    ctx.fill();

    ctx.strokeStyle = "rgba(170,210,150,0.18)";
    ctx.lineWidth = 9;
    ctx.stroke();
  });

  const iceGradient = ctx.createLinearGradient(
    0, 0, 0, canvas.height
  );

  iceGradient.addColorStop(0, "rgba(225,245,255,0.9)");
  iceGradient.addColorStop(0.12, "rgba(225,245,255,0)");
  iceGradient.addColorStop(0.85, "rgba(225,245,255,0)");
  iceGradient.addColorStop(1, "rgba(225,245,255,0.8)");

  ctx.fillStyle = iceGradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = renderer.capabilities.getMaxAnisotropy();

  return texture;
}

/* =====================================================
   10. PLANET
===================================================== */

function createPlanet() {
  const geometry = new THREE.SphereGeometry(2.5, 96, 96);

  planetMaterial = new THREE.MeshStandardMaterial({
    map: createPlanetTexture(),
    roughness: 0.9,
    metalness: 0.02
  });

  planet = new THREE.Mesh(geometry, planetMaterial);
  scene.add(planet);
}

/* =====================================================
   11. CLOUDS
===================================================== */

function createCloudTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, 1024, 512);

  for (let i = 0; i < 750; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 512;
    const radius = 4 + Math.random() * 22;

    ctx.fillStyle =
      `rgba(255,255,255,${0.025 + Math.random() * 0.10})`;

    ctx.beginPath();
    ctx.ellipse(
      x,
      y,
      radius * 1.8,
      radius,
      Math.random(),
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  return new THREE.CanvasTexture(canvas);
}

function createClouds() {
  const geometry = new THREE.SphereGeometry(2.5 * 1.012, 72, 72);

  cloudMaterial = new THREE.MeshStandardMaterial({
    map: createCloudTexture(),
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
    side: THREE.DoubleSide
  });

  cloudLayer = new THREE.Mesh(geometry, cloudMaterial);
  scene.add(cloudLayer);
}

/* =====================================================
   12. ATMOSPHERE
===================================================== */

function createAtmosphere() {
  const geometry = new THREE.SphereGeometry(2.5 * 1.09, 64, 64);

  const material = new THREE.ShaderMaterial({
    uniforms: {
      glowColor: {
        value: new THREE.Color(0x43baff)
      }
    },

    vertexShader: `
      varying vec3 vNormal;
      varying vec3 vPosition;

      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,

    fragmentShader: `
      uniform vec3 glowColor;
      varying vec3 vNormal;
      varying vec3 vPosition;

      void main() {
        float intensity = pow(
          0.72 - dot(
            normalize(vNormal),
            normalize(vPosition)
          ),
          3.0
        );

        gl_FragColor = vec4(
          glowColor,
          clamp(intensity, 0.0, 0.8)
        );
      }
    `,

    blending: THREE.AdditiveBlending,
    side: THREE.BackSide,
    transparent: true,
    depthWrite: false
  });

  atmosphere = new THREE.Mesh(geometry, material);
  scene.add(atmosphere);
}

/* =====================================================
   13. ORBITING OBJECTS
===================================================== */

function createOrbiters() {
  const colors = [
    0x9b7bff,
    0x52e1ed,
    0xffb76c,
    0x65dfae
  ];

  for (let i = 0; i < 4; i++) {
    const geometry = new THREE.IcosahedronGeometry(
      0.12 + i * 0.018,
      1
    );

    const material = new THREE.MeshStandardMaterial({
      color: colors[i],
      emissive: colors[i],
      emissiveIntensity: 0.35,
      roughness: 0.3
    });

    const object = new THREE.Mesh(geometry, material);

    object.userData = {
      angle: (i / 4) * Math.PI * 2,
      baseRadius: 3.35 + i * 0.25,
      speed: 0.16 + i * 0.035,
      height: (i % 2 === 0 ? 1 : -1) * 0.7,
      offset: Math.random() * 10
    };

    orbiters.push(object);
    scene.add(object);
  }
}

/* =====================================================
   14. WEATHER
===================================================== */

function createWeather() {
  const count = 1400;
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
  }

  const geometry = new THREE.BufferGeometry();

  geometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  weatherMaterial = new THREE.PointsMaterial({
    color: 0xbce7ff,
    size: 0.035,
    transparent: true,
    opacity: 0,
    depthWrite: false
  });

  weatherParticles = new THREE.Points(
    geometry,
    weatherMaterial
  );

  scene.add(weatherParticles);
}

function updateWeather(dt) {
  const positions = weatherParticles.geometry.attributes.position;
  const weather = state.weather;

  let fallSpeed = 0;

  if (weather === "rain" || weather === "storm") {
    fallSpeed = weather === "storm" ? 5 : 3;
    weatherMaterial.color.set(0x9bdcff);
    weatherMaterial.size = 0.045;
    weatherMaterial.opacity = 0.8;

  } else if (weather === "snow") {
    fallSpeed = 0.7;
    weatherMaterial.color.set(0xffffff);
    weatherMaterial.size = 0.065;
    weatherMaterial.opacity = 0.95;

  } else if (weather === "fog") {
    weatherMaterial.color.set(0xc6d4e5);
    weatherMaterial.size = 0.09;
    weatherMaterial.opacity = 0.15;

  } else {
    weatherMaterial.opacity = 0;
  }

  for (let i = 0; i < positions.count; i++) {
    let x = positions.getX(i);
    let y = positions.getY(i);
    let z = positions.getZ(i);

    if (weather === "rain" || weather === "storm" || weather === "snow") {
      y -= fallSpeed * dt;

      if (weather === "snow") {
        x += Math.sin(state.elapsed * 2 + i) * dt * 0.25;
      }

      if (y < -6) {
        y = 6;
        x = (Math.random() - 0.5) * 12;
        z = (Math.random() - 0.5) * 12;
      }

    } else if (weather === "fog") {
      x += Math.sin(state.elapsed + i) * dt * 0.1;
    }

    positions.setXYZ(i, x, y, z);
  }

  positions.needsUpdate = true;
}

/* =====================================================
   15. EXPERIMENT SYSTEM
===================================================== */

function applyExperiment(name, announce = true) {
  if (!presets[name]) return;

  state.experiment = name;

  const preset = presets[name];

  state.gravity = preset.gravity;
  state.weather = preset.weather;
  state.time = preset.time;
  state.temperature = preset.temperature;

  updateDynamicText();

  const colorPresets = {
    normal: 0x438cbb,
    gravity: 0x438cbb,
    storm: 0x51677e,
    night: 0x233c70,
    sunny: 0x68a7c6,
    alien: 0x8c59c8
  };

  planetMaterial.color.set(colorPresets[name]);

  atmosphere.material.uniforms.glowColor.value.set(
    name === "alien" ? 0xbb66ff :
    name === "storm" ? 0x7995b9 :
    name === "night" ? 0x5369ff :
    name === "sunny" ? 0xffb85e :
    0x43baff
  );

  cloudMaterial.opacity =
    name === "storm" ? 0.52 :
    name === "night" ? 0.18 : 0.34;

  updateInterface();
  updateSun();

  if (announce) {
    const title = ui.title.textContent;
    showToast(`${title} ${t("activated")}`);
  }
}

/* =====================================================
   16. INTERFACE UPDATES
===================================================== */

function formatTime(value) {
  const hours = Math.floor(value) % 24;
  const minutes = Math.floor((value % 1) * 60);

  const period = hours >= 12 ? "PM" : "AM";
  const displayHour = hours % 12 || 12;

  return `${displayHour}:${String(minutes).padStart(2, "0")} ${period}`;
}

function updateInterface() {
  if (!ui.gravity) return;

  const gravityMultiplier = state.gravity / 100;

  ui.gravity.value = gravityMultiplier;
  ui.gravityValue.textContent = `${gravityMultiplier.toFixed(1)}x`;

  ui.gravityStat.textContent =
    `${(9.8 * gravityMultiplier).toFixed(2)} m/s²`;

  ui.time.value = state.time;
  ui.timeValue.textContent = formatTime(state.time);

  ui.speed.value = state.speed;
  ui.speedValue.textContent = `${state.speed.toFixed(1)}x`;

  ui.weather.value = state.weather;

  ui.temperature.textContent =
    `${state.temperature.toFixed(1)}°C`;

  const atmosphereKeys = {
    clear: "atmosphereNormal",
    rain: "atmosphereRainy",
    storm: "atmosphereStormy",
    snow: "atmosphereSnow",
    fog: "atmosphereFoggy"
  };

  ui.atmosphere.textContent = t(
    atmosphereKeys[state.weather] || "atmosphereNormal"
  );

  updateButtons();
}

/* =====================================================
   17. GRAVITY CONTROL
===================================================== */

ui.gravity.addEventListener("input", () => {
  state.gravity = Number(ui.gravity.value) * 100;
  state.experiment = "custom";

  updateDynamicText();
  updateInterface();
});

/* =====================================================
   18. WEATHER CONTROL
===================================================== */

ui.weather.addEventListener("change", () => {
  state.weather = ui.weather.value;
  state.experiment = "customWeather";

  updateDynamicText();
  updateInterface();
});

/* =====================================================
   19. TIME CONTROL
===================================================== */

ui.time.addEventListener("input", () => {
  state.time = Number(ui.time.value);
  state.experiment = "custom";

  updateDynamicText();
  updateInterface();
  updateSun();
});

/* =====================================================
   20. SPEED CONTROL
===================================================== */

ui.speed.addEventListener("input", () => {
  state.speed = Number(ui.speed.value);
  updateInterface();
});

/* =====================================================
   21. DAY AND NIGHT
===================================================== */

function updateSun() {
  const angle = (state.time / 24) * Math.PI * 2;

  const x = Math.cos(angle) * 7;
  const y = Math.sin(angle) * 5;
  const z = 4;

  sunLight.position.set(x, y, z);

  const daylight = Math.max(0, Math.sin(angle));

  sunLight.intensity = 0.2 + daylight * 3.4;

  sunLight.color.set(
    daylight > 0.3 ? 0xffe8c0 : 0x728bd9
  );

  scene.background.set(
    daylight < 0.15 ? 0x030716 : 0x080d19
  );

  ui.clock.textContent = formatTime(state.time);
}

/* =====================================================
   22. EXPERIMENT BUTTONS
===================================================== */

document.querySelectorAll(".experiment").forEach(button => {
  button.addEventListener("click", () => {
    applyExperiment(button.dataset.experiment);
  });
});

ui.random.addEventListener("click", () => {
  const options = experimentNames.filter(
    name => name !== state.experiment
  );

  const choice = options[
    Math.floor(Math.random() * options.length)
  ];

  applyExperiment(choice);
});

ui.reset.addEventListener("click", () => {
  applyExperiment("normal");

  state.speed = 1;
  state.elapsed = 0;
  state.paused = false;
  state.autoRotate = true;

  controls.autoRotate = true;

  updateInterface();
  showToast(t("worldReset"));
});

/* =====================================================
   23. AUTO ROTATION
===================================================== */

ui.rotate.addEventListener("click", () => {
  state.autoRotate = !state.autoRotate;
  controls.autoRotate = state.autoRotate;

  updateButtons();
});

/* =====================================================
   24. PAUSE SIMULATION
===================================================== */

ui.pause.addEventListener("click", () => {
  state.paused = !state.paused;

  if (state.paused) {
    clock.getDelta();
  }

  updateButtons();
});

/* =====================================================
   25. SAVE EXPERIMENT
===================================================== */

ui.save.addEventListener("click", () => {
  const data = {
    experiment: state.experiment,
    gravity: state.gravity,
    weather: state.weather,
    time: state.time,
    speed: state.speed,
    temperature: state.temperature,
    savedAt: new Date().toISOString()
  };

  try {
    localStorage.setItem(
      "whatIfWorldLab",
      JSON.stringify(data)
    );

    showToast(t("saved"));

  } catch (error) {
    showToast(t("saveError"));
  }
});

/* =====================================================
   26. SHARE EXPERIMENT
===================================================== */

ui.share.addEventListener("click", async () => {
  const data = {
    experiment: state.experiment,
    gravity: state.gravity,
    weather: state.weather,
    time: state.time,
    speed: state.speed,
    temperature: state.temperature
  };

  const encoded = btoa(
    unescape(
      encodeURIComponent(JSON.stringify(data))
    )
  );

  const shareURL =
    `${location.href.split("#")[0]}#world=${encoded}`;

  const shareText =
    `WHAT IF? World Lab\n` +
    `Gravity: ${(state.gravity / 100).toFixed(1)}x\n` +
    `Weather: ${state.weather}\n` +
    `${shareURL}`;

  try {
    if (navigator.share) {
      await navigator.share({
        title: "WHAT IF? World Lab",
        text: shareText,
        url: shareURL
      });

    } else {
      await navigator.clipboard.writeText(shareText);
      showToast(t("copied"));
    }

  } catch (error) {
    if (error.name !== "AbortError") {
      try {
        await navigator.clipboard.writeText(shareURL);
        showToast(t("linkCopied"));
      } catch {
        showToast(t("copyError"));
      }
    }
  }
});

/* =====================================================
   27. LOAD SHARED EXPERIMENT
===================================================== */

function loadSharedExperiment() {
  if (!location.hash.startsWith("#world=")) return;

  try {
    const encoded = location.hash.slice(7);

    const data = JSON.parse(
      decodeURIComponent(
        escape(atob(encoded))
      )
    );

    state.experiment = "shared";

    state.gravity = THREE.MathUtils.clamp(
      Number.isFinite(Number(data.gravity))
        ? Number(data.gravity) : 100,
      0,
      300
    );

    state.weather = [
      "clear", "rain", "storm", "snow", "fog"
    ].includes(data.weather) ? data.weather : "clear";

    state.time = THREE.MathUtils.clamp(
      Number.isFinite(Number(data.time))
        ? Number(data.time) : 12,
      0,
      24
    );

    state.speed = THREE.MathUtils.clamp(
      Number.isFinite(Number(data.speed))
        ? Number(data.speed) : 1,
      0,
      3
    );

    state.temperature =
      Number.isFinite(Number(data.temperature))
        ? Number(data.temperature) : 22;

    updateDynamicText();
    updateInterface();
    updateSun();

    showToast(t("sharedLoaded"));

  } catch (error) {
    showToast(t("invalidLink"));
  }
}

/* =====================================================
   28. FULLSCREEN
===================================================== */

ui.fullscreen.addEventListener("click", async () => {
  try {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  } catch {
    showToast(t("fullscreenError"));
  }
});

/* =====================================================
   29. HELP MODAL
===================================================== */

function openHelp() {
  ui.modal.classList.add("show");
}

function closeHelp() {
  ui.modal.classList.remove("show");
}

ui.help.addEventListener("click", openHelp);
ui.closeHelp.addEventListener("click", closeHelp);

if (ui.closeHelpBottom) {
  ui.closeHelpBottom.addEventListener("click", closeHelp);
}

ui.modal.addEventListener("click", event => {
  if (event.target === ui.modal) {
    closeHelp();
  }
});

/* =====================================================
   30. TOAST NOTIFICATIONS
===================================================== */

let toastTimeout;

function showToast(message) {
  ui.toast.textContent = message;
  ui.toast.classList.add("show");

  clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    ui.toast.classList.remove("show");
  }, 2800);
}

/* =====================================================
   31. LIGHTNING EFFECT
===================================================== */

function updateLightning(dt) {
  if (state.weather !== "storm") {
    lightningFlash = 0;
    return;
  }

  lightningTimer -= dt;

  if (lightningTimer <= 0) {
    lightningTimer = 2 + Math.random() * 6;
    lightningFlash = 0.9;
  }

  if (lightningFlash > 0) {
    lightningFlash -= dt * 3;

    sunLight.intensity =
      3 + Math.max(0, lightningFlash) * 12;
  }
}

/* =====================================================
   32. ANIMATION LOOP
===================================================== */

function animate() {
  requestAnimationFrame(animate);

  const dt = Math.min(clock.getDelta(), 0.05);

  if (!state.paused) {
    state.elapsed += dt;

    planet.rotation.y += dt * 0.045;
    cloudLayer.rotation.y += dt * 0.065;

    const gravityFactor = Math.sqrt(
      Math.max(state.gravity, 5) / 100
    );

    orbiters.forEach(object => {
      const data = object.userData;

      data.angle += dt * data.speed * gravityFactor;

      const radius =
        data.baseRadius +
        (100 - state.gravity) * 0.003;

      object.position.set(
        Math.cos(data.angle) * radius,
        data.height + Math.sin(
          state.elapsed * 1.5 + data.offset
        ) * 0.18,
        Math.sin(data.angle) * radius
      );

      object.rotation.x += dt * 0.8;
      object.rotation.y += dt * 1.1;
    });

    updateWeather(dt);

    if (state.speed > 0) {
      state.time = (state.time + dt * state.speed * 0.08) % 24;

      ui.time.value = state.time;
      ui.timeValue.textContent = formatTime(state.time);
    }

    updateSun();
    updateLightning(dt);

    stars.rotation.y += dt * 0.002;
  }

  controls.update();
  renderer.render(scene, camera);
}

/* =====================================================
   33. RESPONSIVE RENDERING
===================================================== */

function resize() {
  if (!renderer || !camera || !ui.container) return;

  const width = ui.container.clientWidth;
  const height = ui.container.clientHeight;

  if (!width || !height) return;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
}

/* =====================================================
   34. RESTORE SAVED EXPERIMENT
===================================================== */

function restoreSavedExperiment() {
  try {
    const saved = localStorage.getItem("whatIfWorldLab");

    if (!saved) return;

    const data = JSON.parse(saved);

    state.gravity = THREE.MathUtils.clamp(
      Number.isFinite(Number(data.gravity))
        ? Number(data.gravity) : 100,
      0,
      300
    );

    state.weather = [
      "clear", "rain", "storm", "snow", "fog"
    ].includes(data.weather) ? data.weather : "clear";

    state.time = THREE.MathUtils.clamp(
      Number.isFinite(Number(data.time))
        ? Number(data.time) : 12,
      0,
      24
    );

    state.speed = THREE.MathUtils.clamp(
      Number.isFinite(Number(data.speed))
        ? Number(data.speed) : 1,
      0,
      3
    );

    state.temperature =
      Number.isFinite(Number(data.temperature))
        ? Number(data.temperature) : 22;

    state.experiment = "restored";

    updateDynamicText();
    updateInterface();
    updateSun();

  } catch (error) {
    console.warn("Saved experiment could not be restored.", error);
  }
}

/* =====================================================
   35. START APPLICATION
===================================================== */

try {
  // Restore the visitor's preferred language first.
  setLanguage(restoreLanguage(), false);

  // Create the 3D simulation.
  init();

  // Load a shared world or restore a saved world.
  if (location.hash.startsWith("#world=")) {
    loadSharedExperiment();
  } else {
    restoreSavedExperiment();
  }

  updateInterface();
  updateSun();

  console.log(
    "%c WHAT IF? — WORLD LAB ",
    "background:#7657dd;color:white;padding:8px;font-weight:bold;"
  );

  console.log(
    "Created by Bidyut Kalita | bidyutscreations"
  );

} catch (error) {
  console.error("World Lab initialization failed:", error);

  if (ui.loading) {
    ui.loading.style.display = "flex";
    ui.loading.innerHTML = `
      <strong>${t("loadingError")}</strong>
      <span>${t("loadingErrorDesc")}</span>
    `;
  }
}
