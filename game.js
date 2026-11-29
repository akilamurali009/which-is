const { rounds: ROUND_COUNT, levels: LEVELS, creatures: CREATURES } = window.FIELD;

const app = document.querySelector("#app");
const LANG_KEY = "which-is-lang";

const COPY = {
  en: {
    title: "Which is?",
    description: "A field quiz: name the animal or bird from how it looks, where it lives, or the sound it makes.",
    langLabel: "Language",
    brand: "Which is?",
    kicker: "Field quiz",
    lede: "What animal or bird is it? Choose a field first. Then tap a place on the globe, and pick how hard the clues are. Three names, two guesses, and a photo either way.",
    homeNote: "A miss starts that count over. The streak carries into the next sitting.",
    "group.animals.label": "Animals",
    "group.animals.mark": "Paw",
    "group.animals.blurb": "Mammals, reptiles, and amphibians.",
    "group.birds.label": "Birds",
    "group.birds.mark": "Wing",
    "group.birds.blurb": "Name the bird. Some you already know; some only differ by a mark or a call.",
    "group.mix.label": "Mix",
    "group.mix.mark": "Both",
    "group.mix.blurb": "Animals and birds in the same sitting.",
    ask: "How hard?",
    levelsNote: "Ten creatures. A new sitting skips any you have already had, until that list runs out. Miss once and a second clue appears before the last guess.",
    changeField: "Change field",
    changePlace: "Change place",
    globeAsk: "Where in the world?",
    globeNote: "Tap a continent on the globe. Only animals and birds whose native range includes that place.",
    globeLabel: "World map",
    "region.africa": "Africa",
    "region.antarctica": "Antarctica",
    "region.asia": "Asia",
    "region.australia": "Australia & Oceania",
    "region.europe": "Europe",
    "region.north-america": "North America",
    "region.south-america": "South America",
    "region.anywhere": "Anywhere",
    home: "Home",
    "level.easy.label": "Easy",
    "level.easy.mark": "Photo",
    "level.easy.blurb": "A photo. Pick the name. Birds here are ones most people already know, like a duck, owl, or penguin.",
    "level.medium.label": "Medium",
    "level.medium.mark": "Look",
    "level.medium.blurb": "A written description of the body. Birds here are less ordinary, but still ones you might know.",
    "level.hard.label": "Hard",
    "level.hard.mark": "Clue",
    "level.hard.blurb": "The call, or where it lives. The three names are easy to mix up.",
    "clue.easy.clue": "The photo",
    "clue.easy.extra": "Where it lives",
    mysteryPhoto: "Which creature is this?",
    "clue.look": "The look",
    "clue.home": "Where it lives",
    "clue.call": "The call",
    "clue.medium.clue": "The look",
    "clue.medium.extra": "Where it lives",
    "clue.hard.clue": "The call",
    "clue.hard.extra": "Where it lives",
    notIt: "Not the {name}. One guess left.",
    oneLeft: "{n} guess left · keys 1, 2, 3",
    manyLeft: "{n} guesses left · keys 1, 2, 3",
    missedBoth: "Both guesses missed.",
    namedFirst: "Named on the first guess.",
    namedSecond: "Named on the second guess.",
    found: "Found",
    triedOne: "You tried {a}.",
    triedTwo: "You tried {a} and {b}.",
    nextCreature: "Next creature",
    seeCard: "See your card",
    larger: "Larger",
    download: "Download",
    downloadLabel: "Download {name}",
    magnifyLabel: "View a larger photo of {name}",
    lightboxLabel: "Larger photo of {name}",
    fullSize: "Full size",
    fit: "Fit",
    close: "Close",
    fullLabel: "Show the photo at full size",
    fitLabel: "Fit the photo to the screen",
    cleanCard: "A clean field card.",
    guideNamed: "The guide did the naming this time.",
    goodSitting: "A good sitting.",
    ofScore: "of {n}",
    tagFirst: "First guess",
    tagSecond: "Second guess",
    tagMissed: "Missed",
    sameLevel: "Same level",
    otherLevels: "Other levels",
    collect: "Collect",
    badgeReadyLine: "Ten right in a row.",
    badgesReady: "{n} badges ready.",
    streakMiss: "That miss cleared the streak.",
    streakEmpty: "Ten right in a row earns a badge.",
    streakReady: "Ten in a row. A badge is ready.",
    streakHeld: "{count} in a row.",
    streakProgress: "{count} of {at}",
  },
  zh: {
    title: "是哪一種？",
    description: "猜猜這是哪種動物或鳥。看長相、住哪裡，或聽叫聲。",
    langLabel: "語言",
    brand: "是哪一種？",
    kicker: "野外猜謎",
    lede: "猜猜這是什麼。先選動物、鳥，或混在一起，再從地球上選一個地方，然後選難度。每次三個名字，可以猜兩次，最後都會看到照片。",
    homeNote: "猜錯就歸零。下一場會接著算。",
    "group.animals.label": "動物",
    "group.animals.mark": "爪",
    "group.animals.blurb": "有哺乳類、爬蟲和兩棲。",
    "group.birds.label": "鳥",
    "group.birds.mark": "翼",
    "group.birds.blurb": "猜是哪種鳥。有的你已經認得；有的只差一個斑或一聲叫。",
    "group.mix.label": "混合",
    "group.mix.mark": "混",
    "group.mix.blurb": "動物跟鳥混在一起猜。",
    ask: "有多難？",
    levelsNote: "十個生物。新的一場會跳過你已經遇過的，直到這份名單用完。答錯一次，最後一猜前會出現第二條線索。",
    changeField: "換一個範圍",
    changePlace: "換一個地方",
    globeAsk: "在哪裡？",
    globeNote: "在地球上點一個洲。這一場只出原產在那裡的動物和鳥。",
    globeLabel: "世界地圖",
    "region.africa": "非洲",
    "region.antarctica": "南極洲",
    "region.asia": "亞洲",
    "region.australia": "澳洲與大洋洲",
    "region.europe": "歐洲",
    "region.north-america": "北美洲",
    "region.south-america": "南美洲",
    "region.anywhere": "世界各地",
    home: "回首頁",
    "level.easy.label": "簡單",
    "level.easy.mark": "圖",
    "level.easy.blurb": "一張照片。選出名字。鳥都是大家認得的，像鴨子、貓頭鷹、企鵝。",
    "level.medium.label": "中等",
    "level.medium.mark": "看",
    "level.medium.blurb": "一段外形的文字。鳥比較不平常，但多半還認得。",
    "level.hard.label": "困難",
    "level.hard.mark": "線索",
    "level.hard.blurb": "叫聲或住處。三個名字很容易混在一起。",
    "clue.easy.clue": "照片",
    "clue.easy.extra": "住處",
    mysteryPhoto: "這是哪一種？",
    "clue.look": "外形",
    "clue.home": "住處",
    "clue.call": "叫聲",
    "clue.medium.clue": "外形",
    "clue.medium.extra": "住處",
    "clue.hard.clue": "叫聲",
    "clue.hard.extra": "住處",
    notIt: "不是{name}。還剩一次機會。",
    oneLeft: "還剩 {n} 次機會 · 按鍵 1、2、3",
    manyLeft: "還剩 {n} 次機會 · 按鍵 1、2、3",
    missedBoth: "兩次都沒猜中。",
    namedFirst: "第一次就說對了。",
    namedSecond: "第二次說對了。",
    found: "分佈",
    triedOne: "你猜了{a}。",
    triedTwo: "你猜了{a}和{b}。",
    nextCreature: "下一種",
    seeCard: "看這張記錄",
    larger: "放大",
    download: "下載",
    downloadLabel: "下載{name}的照片",
    magnifyLabel: "查看{name}的大圖",
    lightboxLabel: "{name}的大圖",
    fullSize: "原尺寸",
    fit: "適合螢幕",
    close: "關閉",
    fullLabel: "按原尺寸顯示照片",
    fitLabel: "讓照片適合螢幕",
    cleanCard: "一張乾淨的野外記錄。",
    guideNamed: "這一場，名字是圖鑑替你說的。",
    goodSitting: "一場不錯的問答。",
    ofScore: "/ {n}",
    tagFirst: "一次猜中",
    tagSecond: "兩次猜中",
    tagMissed: "沒猜中",
    sameLevel: "同一難度",
    otherLevels: "其他難度",
    collect: "領取",
    badgeReadyLine: "連對十次拿到的。",
    badgesReady: "有 {n} 枚可以領。",
    streakMiss: "猜錯了，連勝歸零。",
    streakEmpty: "連對十次，就能拿到一枚徽章。",
    streakReady: "連對十次了，可以領徽章。",
    streakHeld: "連對 {count} 次。",
    streakProgress: "{count} / {at}",
  },
};

function loadLang() {
  try {
    return localStorage.getItem(LANG_KEY) === "zh" ? "zh" : "en";
  } catch (error) {
    return "en";
  }
}

function t(key, vars) {
  const pack = COPY[state.lang] || COPY.en;
  const raw = pack[key] != null ? pack[key] : COPY.en[key];
  const template = raw == null ? key : raw;
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (_, name) => (vars[name] == null ? "" : String(vars[name])));
}

function text(value) {
  if (state.lang !== "zh" || value == null) return value;
  const dict = window.FIELD_ZH;
  if (dict && Object.prototype.hasOwnProperty.call(dict, value)) return dict[value];
  return value;
}

function kindText(kind) {
  if (state.lang !== "zh") return kind;
  return { Bird: "鳥", Mammal: "哺乳動物", Reptile: "爬行動物", Amphibian: "兩棲動物" }[kind] || text(kind);
}

function creditText(raw) {
  if (state.lang !== "zh") return raw;
  if (raw === "Public domain (CC0), via iNaturalist") return "公有領域（CC0），來自 iNaturalist";
  return raw
    .replace(/^Photo: /, "照片：")
    .replace(/, via iNaturalist$/, "，來自 iNaturalist")
    .replace(/, via Wikimedia Commons$/, "，來自維基共享資源");
}

function ensureZhFont() {
  if (document.querySelector("link[data-zh-font]")) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+TC:wght@400;600;700&family=Noto+Serif+TC:wght@500;600&display=swap";
  link.setAttribute("data-zh-font", "");
  document.head.appendChild(link);
}

function applyLang() {
  document.documentElement.lang = state.lang === "zh" ? "zh-Hant-TW" : "en";
  document.title = t("title");
  const meta = document.querySelector('meta[name="description"]');
  if (meta) meta.setAttribute("content", t("description"));
  if (state.lang === "zh") ensureZhFont();
}

function setLang(next) {
  if (next !== "en" && next !== "zh") return;
  if (state.lang === next) return;
  state.lang = next;
  try {
    localStorage.setItem(LANG_KEY, next);
  } catch (error) {
    /* the choice still applies for this visit */
  }
  applyLang();
  render();
}

const GROUPS = {
  animals: {
    id: "animals",
    label: "Animals",
    mark: "Paw",
    blurb: "Mammals, reptiles, and amphibians.",
  },
  birds: {
    id: "birds",
    label: "Birds",
    mark: "Wing",
    blurb: "Name the bird. Some you already know; some only differ by a mark or a call.",
  },
  mix: {
    id: "mix",
    label: "Mix",
    mark: "Both",
    blurb: "Animals and birds in the same sitting.",
  },
};

const BADGE_AT = 10;
const STORE_KEY = "which-is-collection";
const SEEN_KEY = "which-is-seen";
const REGION_IDS = [
  "north-america",
  "south-america",
  "europe",
  "africa",
  "asia",
  "australia",
  "antarctica",
];

function foldPlace(text) {
  return String(text)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function nativePlaceText(text) {
  let s = String(text);
  s = s.replace(/,?\s*(with |and )?(later )?introduced\b[\s\S]*/gi, " ");
  s = s.replace(/,?\s*plus a few introduced[\s\S]*/gi, " ");
  s = s.replace(/\bintroduced (populations|flocks|birds)?\s+(live |in |to |widely|elsewhere)[\s\S]*/gi, " ");
  s = s.replace(/,?\s*(and )?feral (herds|birds|populations|animals|elsewhere|widely)[\s\S]*/gi, " ");
  s = s.replace(/\bit was later introduced[\s\S]*/gi, " ");
  s = s.replace(/people have (also )?carried[\s\S]*/gi, " ");
  s = s.replace(/has been (widely )?introduced[\s\S]*/gi, " ");
  return foldPlace(s);
}

function isTemplateRange(found) {
  const s = foldPlace(found);
  const compact = s.replace(/[.]/g, "").trim();
  if (compact === "almost worldwide, on every continent except antarctica") return true;
  if (/every continent except/.test(s)) return false;
  if (/worldwide, except (australia and )?antarctica/.test(s)) return false;
  return /most continents|almost worldwide|worldwide in warm|worldwide except the (polar|coldest)|worldwide, on land|worldwide coasts|woods and open country on most|woods, scrub, and open country on most|woods and scrub on most|woods, farmland, and towns on most|damp places on most|damp places worldwide|wetlands and grasslands on most|warm and temperate lands worldwide|warm and temperate regions on most|warm regions worldwide|oceans worldwide|tropical oceans worldwide|coasts and wetlands worldwide|coasts and large inland waters worldwide|lakes and marshes worldwide|wetlands worldwide|grasslands and woods worldwide|forests, deserts, and farmland worldwide|forests and wooded country worldwide|most warm and temperate continents|forests, scrub, and grassland on most|southern oceans|and one species|warm coasts and rivers of the atlantic basin/.test(s);
}

function addRegions(set, ids) {
  ids.forEach((id) => set.add(id));
}

function applyWorldwideExcept(set, original) {
  const s = foldPlace(original);
  if (/every continent except antarctica|on every continent except antarctica/.test(s)) {
    addRegions(set, REGION_IDS.filter((id) => id !== "antarctica"));
    set.delete("antarctica");
    return true;
  }
  if (!/\bworldwide\b/.test(s)) return false;
  if (/except (australia and )?antarctica/.test(s) || /except antarctica/.test(s)) {
    const except = new Set(["antarctica"]);
    if (/except[^.]*australia/.test(s)) except.add("australia");
    REGION_IDS.forEach((id) => {
      if (!except.has(id)) set.add(id);
    });
    return true;
  }
  return false;
}

function markPlaces(set, s) {
  const living = s.replace(/\bexcept\b[^.]*?(antarctica|australia)/g, " ");
  if (/\bantarctica\b|\bantarctic\b|\bsouthern ocean\b|\bsouth georgia\b/.test(living)) addRegions(set, ["antarctica"]);
  if (/\bsubantarctic\b/.test(living)) addRegions(set, ["australia"]);
  if (/\bnorth america\b|\bnorth american\b|\bunited states\b|\bcanada\b|\bcanadian\b|\bmexico\b|\bmexican\b|\balaska\b|\balaskan\b|\bcalifornia\b|\bcalifornian\b|\btexas\b|\bflorida\b|\boregon\b|\bsonoran\b|\bmojave\b|\bchihuahuan\b|\bpacific northwest\b|\bpuerto rico\b|\bcentral america\b|\bcentral american\b|\bcaribbean\b|\bcosta rica\b|\bpanama\b|\bguatemala\b|\bhonduras\b|\bnicaragua\b|\bbelize\b|\bel salvador\b|\bcuba\b|\bjamaica\b|\bhaiti\b|\bbaja\b|\byellowstone\b|\bgreat plains\b|\bappalachian\b|\brocky mountain\b|\bgreenland\b|\byukon\b|\blabrador\b|\bnewfoundland\b|\bwest indies\b|\bwest indian\b|\bbahamas\b|\bdominican\b|(?<!south )(?<!central )(?<!latin )\bamerican\b|\bpacific coast of (north america|california|the united states)/.test(living)) {
    addRegions(set, ["north-america"]);
  }
  if (/\bsouth america\b|\bsouth american\b|\blatin america\b|\bandes\b|\bandean\b|\bbrazil\b|\bbrazilian\b|\bgalapagos\b|\btrinidad\b|\bfalkland\b|\bamazon\b|\bamazonia\b|\bamazonian\b|\bpatagonia\b|\bpatagonian\b|\bcolombia\b|\bcolombian\b|\bvenezuela\b|\bperu\b|\bperuvian\b|\bchile\b|\bchilean\b|\bbolivia\b|\bbolivian\b|\bargentina\b|\bargentine\b|\bparaguay\b|\buruguay\b|\becuador\b|\bguyana\b|\bsuriname\b|\bpantanal\b|\bpampas\b/.test(living)) {
    addRegions(set, ["south-america"]);
  }
  if (/\bthe americas\b|\bnorth and south america\b|\bnorth and central america\b/.test(living)) {
    addRegions(set, ["north-america", "south-america"]);
  }
  if (/\beurope\b|\beuropean\b|\beurasian\b|\bmediterranean\b|\biberia\b|\biberian\b|\bbritain\b|\bbritish isles\b|\bengland\b|\bscotland\b|(?<!south )\bwales\b|\bireland\b|\bscandinavia\b|\bnorway\b|\bsweden\b|\bfinland\b|\bdenmark\b|\bfrance\b|\bgermany\b|\bitaly\b|\bspain\b|\bportugal\b|\bpoland\b|\bgreece\b|\bukraine\b|\bbalkans\b|\balps\b|\bpyrenees\b|\bsvalbard\b/.test(living)) {
    addRegions(set, ["europe"]);
  }
  if (/\bafrica\b|\bafrican\b|\bmadagascar\b|\bmalagasy\b|\bcomoros\b|\bsahara\b|\bsahel\b|\bcongo\b|\bkenya\b|\btanzania\b|\bethiopia\b|\bnamibia\b|\bbotswana\b|\bsouth africa\b|\bsenegal\b|\bgabon\b|\bcameroon\b|\bnile\b|\bkalahari\b|\bserengeti\b|\bmorocco\b|\balgeria\b|\btunisia\b|\begypt\b|\bghana\b|\bnigeria\b|\bsomalia\b|\bsudan\b|\bmauritania\b|\bzambia\b|\buganda\b|\brwanda\b|\bmozambique\b|\bangola\b|\bequatorial guinea\b|\bguinea-bissau\b|(?<!new )\bguinea\b/.test(living)) {
    addRegions(set, ["africa"]);
  }
  if (/\basia\b|\basian\b|\beurasia\b|\beurasian\b|\bindia\b|(?<!west )\bindian\b(?! ocean)|\bindian subcontinent\b|\bsri lanka\b|\bsoutheast asian\b|\bsoutheast asia\b|\beast asia\b|\bmiddle east\b|\bred sea\b|\bhimalay|\bsiberia\b|\bsiberian\b|\bchina\b|\bchinese\b|\bjapan\b|\bjapanese\b|\bkorea\b|\bkorean\b|\bpakistan\b|\bnepal\b|\btibet\b|\btibetan\b|\bmongolia\b|\bmongolian\b|\bborneo\b|\bbornean\b|\bsumatra\b|\bsumatran\b|\bjava\b|\bjavan\b|\bmalaysia\b|\bmalayan\b|\bthailand\b|\bvietnam\b|\bphilippines\b|\bphilippine\b|\bmyanmar\b|\bbangladesh\b|\barabia\b|\barabian\b|\biran\b|\biraq\b|\bsaudi\b|\byemen\b|\btaiwan\b|\bindochina\b|\bkamchatka\b|\bsulawesi\b|\bcelebes\b|\bcambodia\b|\blaos\b|\bbhutan\b|\bkazakhstan\b|\buzbekistan\b/.test(living)) {
    addRegions(set, ["asia"]);
  }
  if (/\bindonesia\b|\bindonesian\b/.test(living) && !/\bnew guinea\b|\bpapua\b/.test(living)) {
    addRegions(set, ["asia"]);
  }
  if (/\beurasia\b|\beurasian\b|\bholarctic\b|\bpalearctic\b|\brussia\b|\brussian\b|\bcaucasus\b|\bturkey\b/.test(living)) {
    addRegions(set, ["europe", "asia"]);
  }
  if (/\baustralia\b|\baustralian\b|\bnew zealand\b|\bnew guinea\b|\bpapua\b|\boceania\b|\baustralasia\b|\baustralasian\b|\bnew caledonia\b|\btasmania\b|\btasmanian\b|\bhawaii\b|\bhawaiian\b|\bfiji\b|\bsamoa\b|\bsolomon islands\b|\bvanuatu\b|\bqueensland\b|\bkimberley\b|\bwallacea\b/.test(living)) {
    addRegions(set, ["australia"]);
  }
  if (/\bnorthern hemisphere\b|\bnorthern continents\b|\bholarctic\b|\bnearctic\b/.test(living)) {
    addRegions(set, ["north-america", "europe", "asia"]);
  }
  if (/\bpalearctic\b/.test(living)) addRegions(set, ["europe", "asia"]);
  if (/\bneotropical\b/.test(living)) addRegions(set, ["south-america", "north-america"]);
  if (/\bafrotropical\b/.test(living)) addRegions(set, ["africa"]);
  if (/\bindomalayan\b|\boriental region\b/.test(living)) addRegions(set, ["asia"]);
  if (/\bthe arctic\b|\barctic —|\barctic ocean\b/.test(living)) addRegions(set, ["north-america", "europe", "asia"]);
  if (/\bnorth atlantic\b/.test(living)) addRegions(set, ["north-america", "europe"]);
  if (/\bnorth pacific\b/.test(living)) addRegions(set, ["north-america", "asia"]);
}

function dropIntroducedPlaces(found, set) {
  const raw = foldPlace(found);
  const parts = raw.split(/\bintroduced\b|\bferal\b/);
  if (parts.length < 2) return;
  const native = parts[0];
  const intro = parts.slice(1).join(" ");
  if (/europe/.test(intro) && !/\beurope\b/.test(native)) set.delete("europe");
  if (/north america/.test(intro) && !/\bnorth america\b/.test(native)) set.delete("north-america");
  if (/(australia|new zealand)/.test(intro) && !/\baustralia\b|\bnew zealand\b/.test(native)) set.delete("australia");
}

function regionsFor(creature) {
  const found = String(creature.found || "");
  const usefulFound = isTemplateRange(found) ? "" : found;
  const nameText = nativePlaceText(creature.name || "");
  const foundText = nativePlaceText(usefulFound);
  const restText = nativePlaceText(
    [creature.habitat, creature.description, creature.about].filter(Boolean).join(" \n ")
  );
  const fromName = new Set();
  const fromFound = new Set();
  const fromRest = new Set();
  markPlaces(fromName, nameText);
  markPlaces(fromFound, foundText);
  applyWorldwideExcept(fromFound, usefulFound);
  markPlaces(fromRest, restText);

  const origin = `${foundText} ${restText}`.match(/originally ([a-z ,-]+)/);
  if (origin) {
    const native = new Set();
    markPlaces(native, origin[1]);
    if (native.size) {
      addRegions(native, [...fromName]);
      dropIntroducedPlaces(found, native);
      return { regions: native, worldwide: native.size >= 6 };
    }
  }

  let set;
  if (fromFound.size) {
    set = new Set([...fromFound, ...fromName]);
  } else {
    const fromDesc = new Set([...fromName]);
    markPlaces(fromDesc, nativePlaceText(creature.description || ""));
    set = fromDesc.size ? fromDesc : new Set([...fromName, ...fromRest]);
  }
  dropIntroducedPlaces(found, set);
  const raw = foldPlace(found);
  if (/feral.{0,40}austral|austral.{0,40}feral/.test(raw)) set.delete("australia");
  if (/except[^.]*antarctica/.test(raw)) set.delete("antarctica");
  if (/except[^.]*australia/.test(raw)) set.delete("australia");
  if (/\beurasian\b|\beuropean\b/.test(nameText)) {
    set.delete("australia");
    set.delete("south-america");
    set.delete("antarctica");
  }
  if (/\bafrican\b/.test(nameText) && !/\bnew guinea\b|\bmadagascar\b/.test(`${foundText} ${nameText}`)) {
    set.delete("australia");
    set.delete("south-america");
    set.delete("antarctica");
    set.delete("north-america");
    set.delete("europe");
  }
  if (/\bnorth american\b/.test(nameText)) {
    set.delete("south-america");
    set.delete("europe");
    set.delete("africa");
    set.delete("asia");
    set.delete("australia");
    set.delete("antarctica");
  }
  return { regions: set, worldwide: set.size >= 6 };
}

Object.values(CREATURES).forEach((list) => {
  list.forEach((creature) => {
    const place = regionsFor(creature);
    creature.regions = place.regions;
    creature.worldwide = place.worldwide;
  });
});

const state = {
  lang: loadLang(),
  screen: "home",
  groupId: null,
  regionId: null,
  levelId: null,
  rounds: [],
  roundIndex: 0,
  options: [],
  eliminated: new Set(),
  status: "",
  lock: false,
};

let collection = loadCollection();

function freshCollection() {
  return { streak: 0, badges: [], pending: [] };
}

function loadCollection() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (saved && typeof saved.streak === "number" && Array.isArray(saved.badges) && Array.isArray(saved.pending)) {
      return saved;
    }
    if (saved && saved.streak && typeof saved.streak.count === "number") {
      return { streak: saved.streak.count, badges: [], pending: [] };
    }
  } catch (error) {
    /* keep a fresh collection if storage is unreadable */
  }
  return freshCollection();
}

function saveCollection() {
  localStorage.setItem(STORE_KEY, JSON.stringify(collection));
}

function noteResult(round) {
  if (round.noted) return;
  round.noted = true;
  if (!round.correct) {
    collection.streak = 0;
    saveCollection();
    return;
  }
  collection.streak += 1;
  if (collection.streak % BADGE_AT === 0) {
    const creature = round.creature;
    collection.pending.push({ image: creature.image, name: creature.name, kind: creature.kind });
  }
  saveCollection();
}

function collectBadge() {
  if (!collection.pending.length) return;
  collection.badges.push(...collection.pending);
  collection.pending = [];
  saveCollection();
  render();
}

function streakLine(round) {
  if (round && !round.correct) return t("streakMiss");
  const count = collection.streak;
  if (!count) return t("streakEmpty");
  if (count % BADGE_AT === 0 && collection.pending.length) return t("streakReady");
  if (count % BADGE_AT === 0) return t("streakHeld", { count });
  return t("streakProgress", { count: count % BADGE_AT, at: BADGE_AT });
}

function tokenImg(token, pending) {
  const shown = text(token.name);
  return `<img class="token${pending ? " pending" : ""}" src="${esc(token.image)}" alt="${esc(shown)}" title="${esc(shown)}" />`;
}

function badgeOffer() {
  const pending = collection.pending;
  if (!pending.length) return "";
  const token = pending[pending.length - 1];
  const shown = text(token.name);
  const line = pending.length > 1 ? t("badgesReady", { n: pending.length }) : t("badgeReadyLine");
  return `
    <section class="badge-offer">
      ${tokenImg(token, true)}
      <span class="copy">
        <strong>${esc(shown)}</strong>
        <span>${esc(line)}</span>
      </span>
      <button class="primary" type="button" data-action="collect">${esc(t("collect"))}</button>
    </section>
  `;
}

function badgeRow() {
  if (!collection.badges.length && !collection.pending.length) return "";
  const earned = collection.badges.map((token) => tokenImg(token, false)).join("");
  const waiting = collection.pending.map((token) => tokenImg(token, true)).join("");
  const button = collection.pending.length
    ? `<button class="primary" type="button" data-action="collect">${esc(t("collect"))}</button>`
    : "";
  return `<div class="tokens">${earned}${waiting}${button}</div>`;
}

function shuffle(list) {
  const arr = list.slice();
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));
}

function level() {
  return LEVELS[state.levelId];
}

function fieldLabel(field) {
  if (field === "description") return t("clue.look");
  if (field === "habitat") return t("clue.home");
  if (field === "sound") return t("clue.call");
  return t(`clue.${level().id}.clue`);
}

function roundFields(round) {
  const item = level();
  return {
    clue: round.clue || item.clue,
    extra: round.extra || item.extra,
  };
}

function current() {
  return state.rounds[state.roundIndex];
}

function guessesLeft() {
  return 2 - current().guesses.length;
}

function group() {
  return GROUPS[state.groupId];
}

function birdFame(name) {
  const s = String(name).toLowerCase();
  if (/\b(penguin|flamingo|peacock|ostrich|emu|swan|pelican|eagle|owl|duck|goose|turkey|junglefowl|pigeon|dove|crow|raven|sparrow|robin|magpie|gull|hawk|falcon|hummingbird|woodpecker|parrot|macaw|toucan|stork|heron|crane|kingfisher|jay|cardinal|goldfinch|swallow|starling|blackbird|oriole|wren|bluebird|chickadee|osprey|pheasant|cormorant|ibis|spoonbill|egret|cockatoo|lorikeet|puffin|condor|vulture|albatross|kookaburra|nightingale|mallard|kiwi)\b/.test(s)) {
    return 3;
  }
  if (/\b(hoopoe|quetzal|hornbill|frigatebird|lyrebird|shoebill|kestrel|harrier|bustard|grebe|loon|petrel|shearwater|gannet|booby|roller|hoatzin|seriema|roadrunner|cuckoo|ani|coucal|nightjar|nuthatch|shrike|tanager|grackle|cowbird|meadowlark|nutcracker|mockingbird|thrush|kinglet|vireo|titmouse|\btit\b|warbler|flycatcher|bunting|siskin|redstart|pipit|lark|bulbul|honeyeater|sunbird|towhee|grosbeak|finch|chaffinch|sapsucker|oystercatcher|avocet|stilt|tern|plover|rail|moorhen|coot|partridge|guineafowl|grouse|caracara|kite|hobby|potoo|frogmouth|tropicbird|darter|shag|rosella|corella|amazon)\b/.test(s)) {
    return 2;
  }
  return 1;
}

function familiarEnough(creature, levelId) {
  if (creature.kind !== "Bird") return true;
  const fame = birdFame(creature.name);
  if (levelId === "easy") return fame >= 3;
  if (levelId === "medium") return fame >= 2;
  return true;
}

function grouped(levelId) {
  let list = CREATURES[levelId];
  if (state.groupId === "birds") list = list.filter((creature) => creature.kind === "Bird");
  else if (state.groupId === "animals") list = list.filter((creature) => creature.kind !== "Bird");
  else list = list.slice();
  if (state.groupId !== "animals") list = list.filter((creature) => familiarEnough(creature, levelId));
  return list;
}

function livesHere(creature) {
  if (!state.regionId || state.regionId === "anywhere") return true;
  return creature.regions.has(state.regionId);
}

function placeLine() {
  return state.regionId ? t(`region.${state.regionId}`) : "";
}

function chooseGroup(groupId) {
  state.groupId = groupId;
  state.regionId = null;
  state.levelId = null;
  state.screen = "globe";
  render();
}

function chooseRegion(regionId) {
  state.regionId = regionId;
  state.levelId = null;
  state.screen = "levels";
  render();
}

function showGlobe() {
  state.screen = "globe";
  state.regionId = null;
  state.levelId = null;
  render();
}

function loadSeen() {
  try {
    const saved = JSON.parse(localStorage.getItem(SEEN_KEY));
    if (Array.isArray(saved)) return saved;
  } catch (error) {
    /* start over if storage is unreadable */
  }
  return [];
}

function takeFresh(pool, seenIndex, count) {
  const unseen = shuffle(pool.filter((creature) => !seenIndex.has(creature.name)));
  const oldest = pool
    .filter((creature) => seenIndex.has(creature.name))
    .sort((a, b) => seenIndex.get(a.name) - seenIndex.get(b.name));
  return unseen.concat(oldest).slice(0, count);
}

function pickFresh(pool, extra = []) {
  const seen = loadSeen();
  const seenIndex = new Map();
  seen.forEach((name, index) => seenIndex.set(name, index));
  let picked = takeFresh(pool, seenIndex, ROUND_COUNT);
  if (picked.length < ROUND_COUNT && extra.length) {
    const used = new Set(picked.map((creature) => creature.name));
    picked = picked.concat(takeFresh(extra.filter((creature) => !used.has(creature.name)), seenIndex, ROUND_COUNT - picked.length));
  }
  const pickedNames = new Set(picked.map((creature) => creature.name));
  const kept = seen.filter((name) => !pickedNames.has(name));
  localStorage.setItem(SEEN_KEY, JSON.stringify(kept.concat(picked.map((creature) => creature.name))));
  return shuffle(picked);
}

function localsFromOtherLevels(levelId) {
  const extra = [];
  const used = new Set();
  Object.keys(CREATURES).forEach((id) => {
    if (id === levelId) return;
    grouped(id).forEach((creature) => {
      if (!livesHere(creature) || used.has(creature.name)) return;
      used.add(creature.name);
      extra.push(creature);
    });
  });
  return extra;
}

function start(levelId) {
  const list = grouped(levelId);
  let pool;
  if (!state.regionId || state.regionId === "anywhere") {
    pool = pickFresh(list);
  } else {
    pool = pickFresh(list.filter(livesHere), localsFromOtherLevels(levelId));
  }
  if (!pool.length) return;
  state.levelId = levelId;
  const hardClues = levelId === "hard"
    ? shuffle(pool.map((_, index) => (index % 2 === 0 ? "sound" : "habitat")))
    : null;
  state.rounds = pool.map((creature, index) => {
    const clue = hardClues ? hardClues[index] : undefined;
    return {
      creature,
      correct: false,
      guesses: [],
      clue,
      extra: clue ? (clue === "sound" ? "habitat" : "sound") : undefined,
    };
  });
  state.roundIndex = 0;
  beginRound();
}

function beginRound() {
  state.options = shuffle(current().creature.options);
  state.eliminated = new Set();
  state.status = "";
  state.lock = false;
  state.screen = "play";
  render();
}

function choose(name) {
  if (state.screen !== "play" || state.lock || state.eliminated.has(name)) return;
  const round = current();
  round.guesses.push(name);
  if (name === round.creature.name) {
    round.correct = true;
    noteResult(round);
    state.lock = true;
    state.screen = "reveal";
    render();
    return;
  }
  state.eliminated.add(name);
  if (round.guesses.length >= 2) {
    noteResult(round);
    state.lock = true;
    state.screen = "reveal";
    render();
    return;
  }
  state.status = t("notIt", { name: text(name) });
  render();
}

function next() {
  if (state.roundIndex + 1 >= state.rounds.length) {
    state.screen = "summary";
    render();
    return;
  }
  state.roundIndex += 1;
  beginRound();
}

function home() {
  state.screen = "home";
  state.groupId = null;
  state.regionId = null;
  state.levelId = null;
  state.rounds = [];
  state.roundIndex = 0;
  state.options = [];
  state.eliminated = new Set();
  state.status = "";
  state.lock = false;
  render();
}

function homeControl() {
  return `<button class="home-link" type="button" data-action="home" aria-keyshortcuts="h">${esc(t("home"))}</button>`;
}

function showLevels() {
  state.screen = "levels";
  state.levelId = null;
  render();
}

function outcome(round) {
  if (!round.correct) return t("missedBoth");
  if (round.guesses.length === 1) return t("namedFirst");
  return t("namedSecond");
}

function summaryLine(score) {
  if (score === state.rounds.length) return t("cleanCard");
  if (score === 0) return t("guideNamed");
  return t("goodSitting");
}

function langToggle() {
  return `
    <div class="lang-bar">
      <span class="lang-label" id="lang-label">${esc(t("langLabel"))}</span>
      <div class="lang-toggle" role="group" aria-labelledby="lang-label">
        <button type="button" data-action="lang" data-lang="en" aria-pressed="${state.lang === "en"}">English</button>
        <button type="button" data-action="lang" data-lang="zh" aria-pressed="${state.lang === "zh"}">中文</button>
      </div>
    </div>
  `;
}

function renderHome() {
  return `
    ${langToggle()}
    <h1>${esc(t("brand"))}</h1>
    ${badgeRow()}
    <p class="streak">${esc(streakLine())}</p>
    <p class="note">${esc(t("homeNote"))}</p>
    <div class="levels">${groupCards()}</div>
  `;
}

function groupCards() {
  return ["animals", "birds", "mix"].map((id) => `
      <button class="level" type="button" data-action="group" data-group="${id}">
        <span class="mark ${id}">${esc(t(`group.${id}.mark`))}</span>
        <span class="copy">
          <strong>${esc(t(`group.${id}.label`))}</strong>
          <span>${esc(t(`group.${id}.blurb`))}</span>
        </span>
        <span class="go" aria-hidden="true">→</span>
      </button>
    `).join("");
}

function globeLand(id, d) {
  return `<path class="globe-land" d="${d}" tabindex="0" role="button" data-action="region" data-region="${id}" aria-label="${esc(t(`region.${id}`))}"></path>`;
}

function renderGlobe() {
  const labels = [
    ["north-america", 168, 158],
    ["south-america", 214, 392],
    ["europe", 392, 108],
    ["africa", 396, 248],
    ["asia", 568, 128],
    ["australia", 628, 312],
    ["antarctica", 400, 448],
  ].map(([id, x, y]) => {
    const caption = id === "australia" && state.lang !== "zh" ? "Oceania" : t(`region.${id}`);
    return `<text class="globe-label" x="${x}" y="${y}" text-anchor="middle">${esc(caption)}</text>`;
  }).join("");
  const legend = REGION_IDS.concat("anywhere").map((id) => `
      <button type="button" data-action="region" data-region="${id}">${esc(t(`region.${id}`))}</button>
    `).join("");

  return `
    <div class="top">
      <div class="top-lead">
        ${homeControl()}
        <span class="brand">${esc(t("brand"))}</span>
      </div>
    </div>
    <p class="kicker">${esc(t(`group.${state.groupId}.label`))}</p>
    <h1 class="ask">${esc(t("globeAsk"))}</h1>
    <p class="note">${esc(t("globeNote"))}</p>
    <figure class="globe-wrap">
      <svg class="globe" viewBox="0 0 800 500" role="img" aria-label="${esc(t("globeLabel"))}">
        <defs>
          <clipPath id="globe-clip">
            <ellipse cx="400" cy="250" rx="378" ry="234"/>
          </clipPath>
          <radialGradient id="globe-sea" cx="34%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#b7d4d4"/>
            <stop offset="58%" stop-color="#5d8b8e"/>
            <stop offset="100%" stop-color="#2f5558"/>
          </radialGradient>
          <radialGradient id="globe-shine" cx="30%" cy="24%" r="55%">
            <stop offset="0%" stop-color="rgba(255,255,255,0.38)"/>
            <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
          </radialGradient>
        </defs>
        <ellipse class="globe-disk" cx="400" cy="250" rx="378" ry="234" fill="url(#globe-sea)"/>
        <g class="globe-graticule" clip-path="url(#globe-clip)" pointer-events="none">
          <ellipse cx="400" cy="250" rx="252" ry="234"/>
          <ellipse cx="400" cy="250" rx="126" ry="234"/>
          <line x1="22" y1="250" x2="778" y2="250"/>
          <ellipse cx="400" cy="250" rx="378" ry="78"/>
          <ellipse cx="400" cy="250" rx="378" ry="156"/>
        </g>
        <g clip-path="url(#globe-clip)">
          ${globeLand("north-america", "M92 160C108 78 188 42 262 72C298 88 308 128 280 164C262 192 248 226 232 262C218 296 188 322 170 338C158 348 146 336 150 314C158 286 170 258 162 236C128 208 92 186 74 166C64 154 74 150 92 160Z")}
          ${globeLand("north-america", "M286 62C308 48 338 58 336 86C324 104 296 98 288 76C284 66 286 62 286 62Z")}
          ${globeLand("south-america", "M176 328C204 322 242 344 254 386C264 428 244 468 216 480C190 490 168 466 160 424C152 382 156 342 176 328Z")}
          ${globeLand("europe", "M352 96C376 76 414 82 426 110C428 134 406 150 380 146C356 140 342 118 352 96Z")}
          ${globeLand("africa", "M358 158C396 148 438 170 448 214C456 260 440 312 410 350C384 374 352 360 342 318C334 272 336 210 350 176C354 164 356 160 358 158Z")}
          ${globeLand("africa", "M456 318C468 312 476 328 470 344C464 356 450 350 448 334C446 322 450 318 456 318Z")}
          ${globeLand("asia", "M428 72C498 38 590 52 662 98C704 128 714 170 676 192C638 214 584 208 548 190C516 208 500 240 512 272C494 258 476 220 468 188C452 160 440 118 426 96C420 84 418 76 428 72Z")}
          ${globeLand("australia", "M572 278C616 266 668 280 678 312C676 340 636 356 598 352C568 346 552 312 572 278Z")}
          ${globeLand("australia", "M690 338C700 334 708 348 704 362C696 370 684 358 688 344C688 340 688 338 690 338Z")}
          ${globeLand("antarctica", "M86 428C220 396 400 388 716 426C560 470 240 476 86 428Z")}
          <g pointer-events="none">${labels}</g>
        </g>
        <ellipse cx="400" cy="250" rx="378" ry="234" fill="none" stroke="#241c14" stroke-width="3"/>
        <ellipse cx="400" cy="250" rx="378" ry="234" fill="url(#globe-shine)" pointer-events="none"/>
      </svg>
      <div class="globe-legend">${legend}</div>
    </figure>
  `;
}

function renderLevels() {
  const cards = ["easy", "medium", "hard"].map((id) => `
      <button class="level" type="button" data-action="level" data-level="${id}">
        <span class="mark ${id}">${esc(t(`level.${id}.mark`))}</span>
        <span class="copy">
          <strong>${esc(t(`level.${id}.label`))}</strong>
          <span>${esc(t(`level.${id}.blurb`))}</span>
        </span>
        <span class="go" aria-hidden="true">→</span>
      </button>
    `).join("");

  return `
    <div class="top">
      <div class="top-lead">
        ${homeControl()}
        <span class="brand">${esc(t("brand"))}</span>
      </div>
      <button class="text-back" type="button" data-action="globe">${esc(t("changePlace"))}</button>
    </div>
    <p class="kicker">${esc(t(`group.${state.groupId}.label`))} · ${esc(placeLine())}</p>
    <h1 class="ask">${esc(t("ask"))}</h1>
    <div class="levels">${cards}</div>
  `;
}

function renderPlay() {
  const item = level();
  const round = current();
  const creature = round.creature;
  const fields = roundFields(round);
  const photoRound = item.id === "easy";
  const primary = text(creature[fields.clue]);
  const showExtra = round.guesses.length === 1;
  const letters = ["A", "B", "C"];
  const choices = state.options.map((name, index) => `
    <button class="choice" type="button" data-action="guess" data-index="${index}" ${state.eliminated.has(name) ? "disabled" : ""}>
      <span class="letter">${letters[index]}</span>
      <span class="name">${esc(text(name))}</span>
    </button>
  `).join("");
  const extra = showExtra ? `
    <div class="extra">
      <p class="clue-label">${esc(fieldLabel(fields.extra))}</p>
      <p class="clue">${esc(text(creature[fields.extra]))}</p>
    </div>
  ` : "";
  const prompt = photoRound ? `
    <p class="clue-label" id="clue-label">${esc(t(`clue.${item.id}.clue`))}</p>
    <div class="photo-wrap play-photo" data-name="${esc(t("mysteryPhoto"))}" tabindex="-1">
      <img src="${esc(creature.image)}" alt="${esc(t("mysteryPhoto"))}" />
    </div>
    <p class="clue play-photo-fallback">${esc(primary)}</p>
  ` : `
    <p class="clue-label" id="clue-label">${esc(fieldLabel(fields.clue))}</p>
    <h1 class="clue" tabindex="-1">${esc(primary)}</h1>
  `;
  const left = guessesLeft();

  return `
    <div class="top">
      <div class="top-lead">
        ${homeControl()}
        <span class="brand">${esc(t("brand"))}</span>
      </div>
      <p class="meta">${esc(t(`group.${state.groupId}.label`))} · ${esc(placeLine())} · <span class="pill ${item.id}">${esc(t(`level.${item.id}.label`))}</span> ${state.roundIndex + 1} / ${state.rounds.length}</p>
    </div>
    ${prompt}
    ${extra}
    <p class="status" tabindex="-1">${esc(state.status)}</p>
    <div class="choices">${choices}</div>
    <p class="guesses">${esc(t(left === 1 ? "oneLeft" : "manyLeft", { n: left }))}</p>
    <p class="streak">${esc(streakLine())}</p>
  `;
}

function imageExtension(url) {
  const path = String(url).split(/[?#]/)[0];
  const match = path.match(/\.([a-z0-9]+)$/i);
  return match ? match[1].toLowerCase() : "jpg";
}

function downloadName(creature) {
  const base = text(creature.name).replace(/[\\/:*?"<>|]+/g, "").replace(/\s+/g, " ").trim() || "photo";
  return `${base}.${imageExtension(creature.image)}`;
}

function sameOriginImage(url) {
  try {
    return new URL(url, window.location.href).origin === window.location.origin;
  } catch (error) {
    return false;
  }
}

function downloadAnchor(creature, className) {
  const href = esc(creature.image);
  const label = esc(t("downloadLabel", { name: text(creature.name) }));
  const word = esc(t("download"));
  if (!sameOriginImage(creature.image)) {
    return `<a class="${className}" href="${href}" target="_blank" rel="noopener noreferrer" aria-label="${label}">${word}</a>`;
  }
  return `<a class="${className}" href="${href}" download="${esc(downloadName(creature))}" aria-label="${label}">${word}</a>`;
}

function renderReveal() {
  const round = current();
  const creature = round.creature;
  const last = state.roundIndex + 1 >= state.rounds.length;
  const missed = round.guesses.filter((name) => name !== creature.name);
  const shown = text(creature.name);
  const missLine = missed.length
    ? `<p class="guesses">${esc(missed.length === 1 ? t("triedOne", { a: text(missed[0]) }) : t("triedTwo", { a: text(missed[0]), b: text(missed[1]) }))}</p>`
    : "";

  return `
    <div class="top">
      <div class="top-lead">
        ${homeControl()}
        <span class="brand">${esc(t("brand"))}</span>
      </div>
      <p class="meta">${esc(t(`group.${state.groupId}.label`))} · ${esc(placeLine())} · <span class="pill ${level().id}">${esc(t(`level.${level().id}.label`))}</span> ${state.roundIndex + 1} / ${state.rounds.length}</p>
    </div>
    <div class="photo-wrap" data-name="${esc(shown)}">
      <button class="photo-open" type="button" data-action="magnify" aria-label="${esc(t("magnifyLabel", { name: shown }))}">
        <img src="${esc(creature.image)}" alt="${esc(shown)}" />
        <span class="photo-zoom-label" aria-hidden="true">${esc(t("larger"))}</span>
      </button>
      ${downloadAnchor(creature, "photo-save")}
    </div>
    <div class="outcome">
      <p>${esc(outcome(round))}</p>
      <p class="pill ${level().id}">${esc(kindText(creature.kind))}</p>
    </div>
    <h1 class="creature-name">${esc(shown)}</h1>
    <p class="scientific">${esc(creature.scientific)}</p>
    <p class="found-label">${esc(t("found"))}</p>
    <p class="found">${esc(text(creature.found))}</p>
    <p class="about">${esc(text(creature.about))}</p>
    ${missLine}
    <p class="streak">${esc(streakLine(round))}</p>
    ${badgeOffer()}
    <p class="credit"><a href="${esc(creature.creditUrl)}" target="_blank" rel="noopener noreferrer">${esc(creditText(creature.credit))}</a></p>
    <div class="actions">
      <button class="primary" type="button" data-action="next">${esc(last ? t("seeCard") : t("nextCreature"))}</button>
    </div>
  `;
}

function renderSummary() {
  const score = state.rounds.filter((round) => round.correct).length;
  const rows = state.rounds.map((round) => `
    <li>
      <span>${esc(text(round.creature.name))}</span>
      <span class="tag ${round.correct ? "yes" : "no"}">${esc(round.correct ? (round.guesses.length === 1 ? t("tagFirst") : t("tagSecond")) : t("tagMissed"))}</span>
    </li>
  `).join("");

  return `
    <div class="top">
      ${homeControl()}
    </div>
    <p class="kicker">${esc(t(`group.${state.groupId}.label`))} · ${esc(placeLine())} · ${esc(t(`level.${level().id}.label`))}</p>
    <h1 class="score">${score} <span>${esc(t("ofScore", { n: state.rounds.length }))}</span></h1>
    <p class="lede">${summaryLine(score)}</p>
    <p class="streak">${esc(streakLine())}</p>
    ${badgeOffer()}
    <ul class="results">${rows}</ul>
    <div class="actions">
      <button class="primary" type="button" data-action="level" data-level="${level().id}">${esc(t("sameLevel"))}</button>
      <button class="ghost" type="button" data-action="levels">${esc(t("otherLevels"))}</button>
    </div>
  `;
}

function render() {
  closeMagnify({ restore: false });
  const view = {
    home: renderHome,
    globe: renderGlobe,
    levels: renderLevels,
    play: renderPlay,
    reveal: renderReveal,
    summary: renderSummary,
  }[state.screen];
  app.classList.toggle("has-globe", state.screen === "globe");
  app.innerHTML = view();
  const focus = app.querySelector(state.status ? ".status" : ".play-photo, h1");
  if (focus) focus.focus({ preventScroll: true });
  window.scrollTo(0, 0);
  const img = app.querySelector(".photo-wrap img");
  if (img) {
    const markMissing = () => {
      const wrap = img.closest(".photo-wrap");
      if (wrap) wrap.classList.add("no-photo");
    };
    img.addEventListener("error", markMissing);
    if (img.complete && img.naturalWidth === 0) markMissing();
  }
}

app.addEventListener("click", (event) => {
  const hit = event.target.closest("[data-action]");
  if (!hit || !app.contains(hit)) return;
  const action = hit.dataset.action;
  if (action === "group") chooseGroup(hit.dataset.group);
  if (action === "region") chooseRegion(hit.dataset.region);
  if (action === "level") start(hit.dataset.level);
  if (action === "guess") choose(state.options[Number(hit.dataset.index)]);
  if (action === "next") next();
  if (action === "levels") showLevels();
  if (action === "globe") showGlobe();
  if (action === "home") home();
  if (action === "collect") collectBadge();
  if (action === "magnify") openMagnify();
  if (action === "lang") setLang(hit.dataset.lang);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && document.querySelector(".lightbox")) {
    event.preventDefault();
    closeMagnify();
    return;
  }
  if (event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return;
  if ((event.key === "h" || event.key === "H") && state.screen !== "home" && !document.querySelector(".lightbox")) {
    event.preventDefault();
    home();
    return;
  }
  if (state.screen === "globe" && (event.key === "Enter" || event.key === " ")) {
    const hit = event.target.closest("[data-action='region']");
    if (hit) {
      event.preventDefault();
      chooseRegion(hit.dataset.region);
      return;
    }
  }
  if (state.screen !== "play") return;
  const number = Number(event.key);
  if (number >= 1 && number <= state.options.length) {
    choose(state.options[number - 1]);
  }
});

function magnifyFocusables(layer) {
  return [...layer.querySelectorAll("button, a[href]")].filter((el) => el.getClientRects().length > 0);
}

function toggleMagnifyZoom(layer) {
  layer.classList.toggle("is-full");
  const zoom = layer.querySelector("[data-action='zoom-photo']");
  if (!zoom) return;
  const full = layer.classList.contains("is-full");
  zoom.textContent = full ? t("fit") : t("fullSize");
  zoom.setAttribute("aria-label", full ? t("fitLabel") : t("fullLabel"));
}

function onMagnifyClick(event) {
  const layer = event.currentTarget;
  if (event.target.closest("[data-action='close-photo']")) {
    closeMagnify();
    return;
  }
  if (event.target.closest("a")) return;
  const zoom = event.target.closest("[data-action='zoom-photo']");
  const photo = event.target.closest(".lightbox-frame img");
  if (zoom || photo) {
    if (photo && !window.matchMedia("(max-width: 640px)").matches) return;
    toggleMagnifyZoom(layer);
    return;
  }
  closeMagnify();
}

function onMagnifyKeydown(event) {
  if (event.key !== "Tab") return;
  const items = magnifyFocusables(event.currentTarget);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

function openMagnify() {
  if (state.screen !== "reveal") return;
  const creature = current().creature;
  const wrap = app.querySelector(".photo-wrap");
  if (!creature || !wrap || wrap.classList.contains("no-photo") || document.querySelector(".lightbox")) return;
  const layer = document.createElement("div");
  layer.className = "lightbox";
  layer.setAttribute("role", "dialog");
  layer.setAttribute("aria-modal", "true");
  const shown = text(creature.name);
  layer.setAttribute("aria-label", t("lightboxLabel", { name: shown }));
  layer.innerHTML = `
    <div class="lightbox-bar">
      <button class="lightbox-zoom" type="button" data-action="zoom-photo" aria-label="${esc(t("fullLabel"))}">${esc(t("fullSize"))}</button>
      ${downloadAnchor(creature, "lightbox-save")}
      <button class="lightbox-close" type="button" data-action="close-photo">${esc(t("close"))}</button>
    </div>
    <div class="lightbox-stage">
      <div class="lightbox-frame">
        <img src="${esc(creature.image)}" alt="${esc(shown)}" />
      </div>
    </div>
  `;
  document.body.appendChild(layer);
  document.body.classList.add("lightbox-open");
  layer.addEventListener("click", onMagnifyClick);
  layer.addEventListener("keydown", onMagnifyKeydown);
  layer.querySelector("[data-action='close-photo']").focus();
}

function closeMagnify(options = {}) {
  const layer = document.querySelector(".lightbox");
  if (layer) layer.remove();
  document.body.classList.remove("lightbox-open");
  if (options.restore === false) return;
  const opener = app.querySelector(".photo-open");
  if (opener) opener.focus({ preventScroll: true });
}

function checkDeck() {
  Object.entries(CREATURES).forEach(([id, list]) => {
    const birds = list.filter((creature) => creature.kind === "Bird").length;
    const reserve = ROUND_COUNT * 2;
    if (birds < reserve || list.length - birds < reserve) {
      throw new Error(`${id} needs ${reserve} birds and ${reserve} animals`);
    }
    const used = new Set();
    list.forEach((creature) => {
      if (!creature.options.includes(creature.name) || new Set(creature.options).size !== 3) {
        throw new Error(`Bad options for ${creature.name} on ${id}`);
      }
      creature.options.forEach((name) => {
        if (used.has(name)) throw new Error(`Repeated option ${name} on ${id}`);
        used.add(name);
      });
      if (!creature.found) throw new Error(`No range for ${creature.name}`);
    });
  });
  const byName = {};
  Object.values(CREATURES).flat().forEach((creature) => {
    if (!byName[creature.name]) byName[creature.name] = creature;
  });
  const mustLive = (name, ids, banned) => {
    const creature = byName[name];
    if (!creature) return;
    ids.forEach((id) => {
      if (!creature.regions.has(id)) throw new Error(`${name} missing ${id} (${[...creature.regions]})`);
    });
    (banned || []).forEach((id) => {
      if (creature.regions.has(id)) throw new Error(`${name} should not be in ${id} (${[...creature.regions]})`);
    });
  };
  mustLive("African elephant", ["africa"], ["europe", "australia", "antarctica", "north-america"]);
  mustLive("Eurasian Lynx", ["asia"], ["australia", "africa", "antarctica"]);
  mustLive("Uinta Ground Squirrel", ["north-america"], ["europe", "africa", "australia", "antarctica"]);
  mustLive("Titicaca Grebe", ["south-america"], ["africa", "europe", "australia", "antarctica"]);
  mustLive("Mute swan", ["europe"], ["australia", "africa"]);
  mustLive("Emperor penguin", ["antarctica"], ["africa"]);
  mustLive("Red kangaroo", ["australia"], ["europe", "africa"]);
  mustLive("Barn owl", ["africa", "europe", "asia", "north-america", "south-america", "australia"], ["antarctica"]);
  mustLive("Dromedary", ["africa", "asia"], ["australia"]);
  mustLive("Koala", ["australia"], ["europe", "africa", "antarctica"]);
  mustLive("Lesser Capybara", ["south-america"], ["europe", "africa", "australia", "antarctica"]);
  mustLive("Bald eagle", ["north-america"], ["europe", "asia", "africa", "australia", "antarctica"]);
  mustLive("Mandarin duck", ["asia"], ["europe", "africa", "australia"]);
  mustLive("Sunbittern", ["south-america"], ["australia", "europe", "africa", "antarctica"]);
  mustLive("Victoria crowned pigeon", ["australia"], ["europe", "africa", "antarctica"]);
}

checkDeck();
applyLang();
render();
