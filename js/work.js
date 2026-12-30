/* ============================================================
   Portfolio shelf — the five books on the left of the desk
   ------------------------------------------------------------
   Two shapes of category:

   · Structured — has `projects`. Lists them down the left;
     picking one shows that project's shots. This is the other
     four books.
       assets/work/<category key>/<project slug>/01.webp
                                                02.webp …

   · Flat — has `shots` (a number) instead of `projects`. No
     project list, no subfolder: every photo is just part of the
     one pile, laid out as a loose scrapbook wall rather than a
     catalog grid. This is the Freelancer book lying under the
     shelf — "just show images, don't divide it up" was the brief.
       assets/work/<category key>/01.webp
                                 02.webp …

   Every category shares this one gallery — the four books, the
   Freelancer pile, and the camera's Photography category are all
   just entries in the same table below, opened the same way.

   >>> EDIT ME: WORK below is the whole content model.

   `folder` overrides where a flat category's shots live — only
   Photography sets it (assets/photos/ instead of the default
   assets/work/<key>/). Leave it off unless you need that.

   `shots` is just how many files to look for, so you never have
   to list them one by one — add a 7th image, change 6 to 7.
   Any file that is not there yet draws as a labelled placeholder
   telling you the exact path it wants, so the layout is
   reviewable before a single photo exists. Leave `shots` off a
   project and it shows no images at all, just its name and
   description.

   `meta` is the facts about a project — year, industry, the kind
   of deliverable — shown as a small list beside its name, to the
   left of `desc`. An array of `{ label, value }` rows, in display
   order:
     meta: [
       { label: 'Year',     value: '2023' },
       { label: 'Industry', value: 'Education' },
       { label: 'Type',     value: 'Brand identity' }
     ]
   Leave it off (or empty) and that project says its details are not
   filled in yet, the same way an unwritten `desc` does. There is no
   fixed set of labels — use whatever facts fit that project; a
   POSM project might want `Format` instead of `Industry`.

   `tools` names the software behind a project, drawn as small icons
   under `meta` — the one addition here that is not part of your
   original brief, added because a project's toolkit is exactly the
   kind of fact this rail was built to hold. An array of keys into
   the TOOL_ICONS table below:
     tools: ['figma', 'illustrator']
   Purely optional — leave it off and no tools row appears at all,
   same as `spec` in js/flow.js. Only meant for a project with two or
   three `meta` facts; see the placement comment on `.work__tools` in
   css/work.css if a project ever needs four.

   `desc` is that project's own words, shown to the right of `meta`.
   It is the one field here nobody can write for you, so an empty
   one says so on screen until you fill it in. The category-level
   `blurb` above it describes the shelf; `desc` describes the
   single project you clicked.

   `bare` on a CATEGORY holds that whole shelf empty: picking a
   project shows nothing at all — no name, no description, no
   placeholder — for work that is listed but has nothing to show
   yet. Visual Design is the one using it today. Everything on a
   bare category stays where it is (names, slugs, any `desc` you
   have written); dropping the flag brings it all back.

   Keep images WebP and roughly 1600px on the long edge: the whole
   site is under 1MB today and it would be a shame to undo that.
   ============================================================ */

/* Titles here are the words printed on the spines in the artwork, so the
   gallery header always matches the book the visitor just picked up.
   The `key` is only a folder name under assets/work/ — safe to leave alone. */
// DEMO ONLY: every Visual Design project points at this one image so the
// landing layout can be judged on all of them without shipping a dozen
// copies. Remove `file: DEMO_LANDING[n]` from a project once its real
// assets/work/visual/<slug>/01.webp exists, and delete this constant once
// none use it. The dates/roles/descriptions beside it are invented too.
const DEMO_LANDING = [1, 2, 3, 4].map(n => `assets/work/visual/_demo/landing-${n}.jpg`);

// The Percept board, reused as the starting layout for every Branding
// project (designer, 06/11: most brand projects will be built like Percept).
// `board` places each shot at its exact spot on the artwork's own
// board (image/brand/percept/*_ver03_Grid.png): [shot, x, y, w, h] in
// the artwork's points, measured inside its outer padding. The board
// is justified rows, not cells, so every product photo keeps its real
// ratio and nothing is cropped. Gaps between tiles are the artwork's
// own 24pt gutter, scaled with the board.
// A project with fewer pieces simply leaves the later tiles as labelled
// placeholders; give it its own `board` once its grid artwork exists.
const BRAND_BOARD = {
  w: 1944, h: 4662,
  tiles: [
    [1,  0,       0,       824.46,  824.46], [2,  848.46,  0,       453.45, 824.46], [3,  1325.91, 0,       618.09, 824.46],
    [4,  0,       848.46,  1043.31, 613.71], [5,  1067.31, 848.46,  876.69, 613.71],
    [6,  0,       1486.17, 631.38,  315.69], [7,  0,       1825.86, 631.38, 315.69],
    [8,  655.38,  1486.17, 543.7,   655.38], [9,  1223.08, 1486.17, 720.92, 655.38],
    [10, 0,       2165.55, 1490.28, 573.19], [11, 1514.28, 2165.55, 429.72, 573.19],
    [12, 0,       2762.73, 948,     474],    [13, 972,     2762.73, 474,    474],    [14, 1470,    2762.73, 474,    474],
    [15, 0,       3260.73, 930.09,  422.77], [16, 954.09,  3260.73, 989.91, 422.77],
    [17, 0,       3707.5,  933.66,  444.6],  [18, 957.66,  3707.5,  986.34, 444.6],
    [19, 0,       4176.1,  1944,    486]
  ]
};

// Percept's own board: the shared one plus a 20th piece (the November
// birthday mail, 16:9) as a full-width closing row under the last one.
const PERCEPT_BOARD = {
  w: 1944, h: 4662 + 24 + 1093.5,
  tiles: [...BRAND_BOARD.tiles, [20, 0, 4686, 1944, 1093.5]]
};

// Material Band: its own bento (v4, image/brand/Material Band/bento-v4/).
const MATERIAL_BOARD = {
  w: 1944, h: 7690,
  tiles: [
    [1, 0, 0, 1288, 1288],
    [2, 1312, 0, 632, 632],
    [3, 1312, 656, 632, 632],
    [4, 0, 1312, 632, 632],
    [5, 0, 1968, 632, 632],
    [6, 656, 1312, 1288, 1288],
    [7, 0, 2624, 468, 468],
    [8, 492, 2624, 468, 468],
    [9, 984, 2624, 468, 468],
    [10, 1476, 2624, 468, 468],
    [11, 0, 3116, 632, 304],
    [12, 0, 3444, 632, 304],
    [13, 656, 3116, 632, 304],
    [14, 656, 3444, 632, 304],
    [15, 1312, 3116, 632, 304],
    [16, 1312, 3444, 632, 304],
    [17, 0, 3772, 632, 468],
    [18, 656, 3772, 632, 468],
    [19, 1312, 3772, 632, 468],
    [20, 0, 4264, 632, 632],
    [21, 656, 4264, 632, 632],
    [22, 1312, 4264, 632, 632],
    [23, 0, 4920, 632, 632],
    [24, 656, 4920, 632, 304],
    [25, 656, 5248, 632, 304],
    [26, 1312, 4920, 632, 632],
    [27, 0, 5576, 452, 802],
    [28, 476, 5576, 802, 802],
    [29, 1302, 5576, 642, 802],
    [30, 0, 6402, 794, 632],
    [31, 818, 6402, 1126, 632],
    [32, 0, 7058, 1944, 632]
  ]
};

// Asterox: its own bento (v4, image/brand/Asterox/bento-v4/).
const ASTEROX_BOARD = {
  w: 1944, h: 8062,
  tiles: [
    [1, 0, 0, 1320, 750],
    [2, 1344, 0, 600, 750],
    [3, 0, 774, 1944, 720],
    [4, 0, 1518, 1200, 480],
    [5, 1224, 1518, 720, 480],
    [6, 0, 2022, 1296, 648],
    [7, 1320, 2022, 624, 648],
    [8, 0, 2694, 632, 780],
    [9, 656, 2694, 632, 780],
    [10, 1312, 2694, 632, 780],
    [11, 0, 3498, 1296, 820],
    [12, 1320, 3498, 624, 820],
    [13, 0, 4342, 1200, 560],
    [14, 1224, 4342, 720, 560],
    [15, 0, 4926, 1944, 340],
    [16, 0, 5290, 1200, 800],
    [17, 1224, 5290, 720, 800],
    [18, 0, 6114, 960, 620],
    [19, 984, 6114, 960, 620],
    [20, 0, 6758, 1944, 600],
    [21, 0, 7382, 1104, 680],
    [22, 1128, 7382, 816, 680]
  ]
};

// PL shopet: its own bento (v4, image/brand/PL shopet/bento-v4/).
const PLSHOPET_BOARD = {
  w: 1944, h: 7231,
  tiles: [
    [1, 0, 0, 1280, 800],
    [2, 1304, 0, 640, 800],
    [3, 0, 824, 1020, 600],
    [4, 1044, 824, 900, 600],
    [5, 0, 1448, 640, 800],
    [6, 664, 1448, 1280, 800],
    [7, 0, 2272, 598, 338],
    [8, 622, 2272, 598, 338],
    [9, 0, 2634, 598, 338],
    [10, 622, 2634, 598, 338],
    [11, 1244, 2272, 700, 700],
    [12, 0, 2996, 696, 696],
    [13, 720, 2996, 1224, 216],
    [14, 720, 3236, 1224, 216],
    [15, 720, 3476, 1224, 216],
    [16, 0, 3716, 787, 442],
    [17, 0, 4182, 787, 442],
    [18, 811, 3716, 1133, 908],
    [19, 0, 4648, 960, 540],
    [20, 984, 4648, 960, 540],
    [21, 0, 5212, 1219, 813],
    [22, 1243, 5212, 701, 813],
    [23, 0, 6049, 962, 638],
    [24, 986, 6049, 958, 638],
    [25, 0, 6711, 1944, 520]
  ]
};

// Parro.mood19: its own bento (v4, image/brand/Parro.mood19/bento-v4/).
const PARRO_BOARD = {
  w: 1944, h: 8134,
  tiles: [
    [1, 0, 0, 1944, 992],
    [2, 0, 1016, 1288, 790],
    [3, 1312, 1016, 632, 790],
    [4, 0, 1830, 632, 790],
    [5, 656, 1830, 632, 790],
    [6, 1312, 1830, 632, 790],
    [7, 0, 2644, 304, 304],
    [8, 328, 2644, 304, 304],
    [9, 656, 2644, 304, 304],
    [10, 984, 2644, 304, 304],
    [11, 1312, 2644, 304, 304],
    [12, 1640, 2644, 304, 304],
    [13, 0, 2972, 960, 600],
    [14, 984, 2972, 960, 600],
    [15, 0, 3596, 1288, 790],
    [16, 1312, 3596, 632, 790],
    [17, 0, 4410, 632, 790],
    [18, 656, 4410, 632, 790],
    [19, 1312, 4410, 632, 790],
    [20, 0, 5224, 468, 468],
    [21, 492, 5224, 468, 468],
    [22, 984, 5224, 468, 468],
    [23, 1476, 5224, 468, 468],
    [24, 0, 5716, 632, 790],
    [25, 656, 5716, 632, 790],
    [26, 1312, 5716, 632, 790],
    [27, 0, 6530, 632, 790],
    [28, 656, 6530, 632, 790],
    [29, 1312, 6530, 632, 790],
    [30, 0, 7344, 632, 790],
    [31, 656, 7344, 1288, 790]
  ]
};

// Gốm và mình: its own bento (v4, image/brand/Gốm và mình/bento-v4/).
const GOM_BOARD = {
  w: 1944, h: 6464,
  tiles: [
    [1, 0, 0, 1288, 790],
    [2, 1312, 0, 632, 790],
    [3, 0, 814, 1944, 740],
    [4, 0, 1578, 632, 632],
    [5, 656, 1578, 632, 632],
    [6, 1312, 1578, 632, 632],
    [7, 0, 2234, 369.6, 300],
    [8, 393.6, 2234, 369.6, 300],
    [9, 787.2, 2234, 369.6, 300],
    [10, 1180.8, 2234, 369.6, 300],
    [11, 1574.4, 2234, 369.6, 300],
    [12, 0, 2558, 960, 960],
    [13, 984, 2558, 960, 960],
    [14, 0, 3542, 632, 790],
    [15, 656, 3542, 632, 790],
    [16, 1312, 3542, 632, 790],
    [17, 0, 4356, 468, 468],
    [18, 492, 4356, 468, 468],
    [19, 984, 4356, 468, 468],
    [20, 1476, 4356, 468, 468],
    [21, 0, 4848, 1288, 632],
    [22, 1312, 4848, 632, 632],
    [23, 0, 5504, 960, 960],
    [24, 984, 5504, 960, 960]
  ]
};

// FSEL: its own bento (v4, image/brand/FSEL/bento-v4/).
const FSEL_BOARD = {
  w: 1944, h: 9795,
  tiles: [
    [1, 0, 0, 1944, 680],
    [2, 0, 704, 468, 560],
    [3, 492, 704, 468, 560],
    [4, 984, 704, 468, 560],
    [5, 1476, 704, 468, 560],
    [6, 0, 1288, 1176, 600],
    [7, 1200, 1288, 744, 600],
    [8, 0, 1912, 960, 560],
    [9, 984, 1912, 960, 560],
    [10, 0, 2496, 744, 560],
    [11, 768, 2496, 1176, 560],
    [12, 0, 3080, 468, 600],
    [13, 492, 3080, 468, 600],
    [14, 984, 3080, 468, 600],
    [15, 1476, 3080, 468, 600],
    [16, 0, 3704, 632, 200],
    [17, 0, 3928, 632, 200],
    [18, 0, 4152, 632, 200],
    [19, 656, 3704, 632, 648],
    [20, 1312, 3704, 632, 648],
    [21, 0, 4376, 632, 632],
    [22, 656, 4376, 632, 632],
    [23, 1312, 4376, 632, 632],
    [24, 0, 5032, 1288, 600],
    [25, 1312, 5032, 632, 600],
    [26, 0, 5656, 304, 540],
    [27, 328, 5656, 304, 540],
    [28, 656, 5656, 304, 540],
    [29, 984, 5656, 304, 540],
    [30, 1312, 5656, 304, 540],
    [31, 1640, 5656, 304, 540],
    [32, 0, 6220, 470, 633],
    [33, 494, 6220, 470, 633],
    [34, 988, 6220, 956, 633],
    [35, 0, 6877, 744, 390],
    [36, 0, 7291, 744, 370],
    [37, 768, 6877, 1176, 784],
    [38, 0, 7685, 632, 700],
    [39, 656, 7685, 560, 700],
    [40, 1240, 7685, 704, 700],
    [41, 0, 8409, 1176, 882],
    [42, 1200, 8409, 744, 496],
    [43, 1200, 8929, 744, 362],
    [44, 0, 9315, 632, 480],
    [45, 656, 9315, 632, 480],
    [46, 1312, 9315, 632, 480]
  ]
};

// Broker by Trade (BBT): its own bento (v4, image/brand/Broker by Trade (BBT)/bento-v4/).
const BBT_BOARD = {
  w: 1944, h: 8892,
  tiles: [
    [1, 0, 0, 1944, 800],
    [2, 0, 824, 645, 860],
    [3, 669, 824, 1275, 860],
    [4, 0, 1708, 540, 540],
    [5, 564, 1708, 1380, 540],
    [6, 0, 2272, 960, 640],
    [7, 984, 2272, 960, 640],
    [8, 0, 2936, 632, 420],
    [9, 656, 2936, 632, 420],
    [10, 1312, 2936, 632, 420],
    [11, 0, 3380, 1104, 560],
    [12, 1128, 3380, 816, 560],
    [13, 0, 3964, 960, 540],
    [14, 984, 3964, 960, 540],
    [15, 0, 4528, 640, 800],
    [16, 664, 4528, 616, 800],
    [17, 1304, 4528, 640, 800],
    [18, 0, 5352, 1360, 560],
    [19, 1384, 5352, 560, 560],
    [20, 0, 5936, 1296, 864],
    [21, 1320, 5936, 624, 864],
    [22, 0, 6824, 960, 700],
    [23, 984, 6824, 960, 700],
    [24, 0, 7548, 616, 800],
    [25, 640, 7548, 640, 800],
    [26, 1304, 7548, 640, 800],
    [27, 0, 8372, 1944, 520]
  ]
};

// Alpha Media: its own bento (v4, image/brand/Alpha Media/bento-v4/).
const ALPHA_BOARD = {
  w: 1944, h: 9014,
  tiles: [
    [1, 0, 0, 1944, 640],
    [2, 0, 664, 580, 700],
    [3, 604, 664, 1340, 700],
    [4, 0, 1388, 520, 520],
    [5, 544, 1388, 520, 520],
    [6, 1088, 1388, 856, 520],
    [7, 0, 1932, 632, 420],
    [8, 656, 1932, 632, 420],
    [9, 1312, 1932, 632, 420],
    [10, 0, 2376, 1944, 300],
    [11, 0, 2700, 960, 260],
    [12, 984, 2700, 960, 260],
    [13, 0, 2984, 645, 860],
    [14, 669, 2984, 1275, 860],
    [15, 0, 3868, 960, 418],
    [16, 984, 3868, 960, 418],
    [17, 0, 4310, 960, 418],
    [18, 984, 4310, 960, 418],
    [19, 0, 4752, 1944, 520],
    [20, 0, 5296, 632, 632],
    [21, 656, 5296, 632, 632],
    [22, 1312, 5296, 632, 632],
    [23, 0, 5952, 632, 632],
    [24, 656, 5952, 632, 632],
    [25, 1312, 5952, 632, 632],
    [26, 0, 6608, 531, 795],
    [27, 555, 6608, 447, 795],
    [28, 1026, 6608, 447, 795],
    [29, 1497, 6608, 447, 795],
    [30, 0, 7427, 960, 720],
    [31, 984, 7427, 960, 720],
    [32, 0, 8171, 632, 843],
    [33, 656, 8171, 632, 843],
    [34, 1312, 8171, 632, 843]
  ]
};

// FSEL Japan: its own bento (v4, image/brand/FSEL Japan/bento-v4/).
const FSELJP_BOARD = {
  w: 1944, h: 7455,
  tiles: [
    [1, 0, 0, 1296, 730],
    [2, 1320, 0, 624, 353],
    [3, 1320, 377, 624, 353],
    [4, 0, 754, 468, 520],
    [5, 492, 754, 468, 520],
    [6, 984, 754, 468, 520],
    [7, 1476, 754, 468, 520],
    [8, 0, 1298, 468, 600],
    [9, 492, 1298, 468, 600],
    [10, 984, 1298, 468, 600],
    [11, 1476, 1298, 468, 600],
    [12, 0, 1922, 468, 200],
    [13, 492, 1922, 468, 200],
    [14, 984, 1922, 468, 200],
    [15, 1476, 1922, 468, 200],
    [16, 0, 2146, 632, 640],
    [17, 656, 2146, 1288, 640],
    [18, 0, 2810, 1176, 420],
    [19, 1200, 2810, 744, 420],
    [20, 0, 3254, 257, 257],
    [21, 281, 3254, 257, 257],
    [22, 562, 3254, 257, 257],
    [23, 843, 3254, 258, 257],
    [24, 1125, 3254, 257, 257],
    [25, 1406, 3254, 257, 257],
    [26, 1687, 3254, 257, 257],
    [27, 0, 3535, 960, 420],
    [28, 984, 3535, 960, 420],
    [29, 0, 3979, 632, 700],
    [30, 656, 3979, 632, 700],
    [31, 1312, 3979, 632, 700],
    [32, 0, 4703, 632, 900],
    [33, 656, 4703, 1288, 438],
    [34, 656, 5165, 1288, 438],
    [35, 0, 5627, 632, 500],
    [36, 656, 5627, 632, 500],
    [37, 1312, 5627, 632, 500],
    [38, 0, 6151, 512, 640],
    [39, 536, 6151, 960, 640],
    [40, 1520, 6151, 424, 640],
    [41, 0, 6815, 960, 640],
    [42, 984, 6815, 960, 640]
  ]
};

// Khoi: its own bento (v4, image/brand/Khoi/bento-v4/).
const KHOI_BOARD = {
  w: 1944, h: 7424,
  tiles: [
    [1, 0, 0, 1188, 900],
    [2, 1212, 0, 732, 900],
    [3, 0, 924, 640, 520],
    [4, 664, 924, 640, 520],
    [5, 1328, 924, 616, 520],
    [6, 0, 1468, 640, 640],
    [7, 664, 1468, 1280, 640],
    [8, 0, 2132, 468, 440],
    [9, 492, 2132, 468, 440],
    [10, 984, 2132, 468, 440],
    [11, 1476, 2132, 468, 440],
    [12, 0, 2596, 932, 700],
    [13, 956, 2596, 988, 338],
    [14, 956, 2958, 988, 338],
    [15, 0, 3320, 570, 760],
    [16, 594, 3320, 570, 760],
    [17, 1188, 3320, 756, 760],
    [18, 0, 4104, 900, 600],
    [19, 924, 4104, 1020, 600],
    [20, 0, 4728, 546, 820],
    [21, 570, 4728, 1374, 820],
    [22, 0, 5572, 812, 620],
    [23, 836, 5572, 612, 620],
    [24, 1472, 5572, 472, 620],
    [25, 0, 6216, 1040, 624],
    [26, 1064, 6216, 880, 624],
    [27, 0, 6864, 1944, 560]
  ]
};

// Sleek Hair House: its own bento (v4, image/brand/Sleek Hair House/bento-v4/).
const SLEEK_BOARD = {
  w: 1944, h: 8163,
  tiles: [
    [1, 0, 0, 1200, 860],
    [2, 1224, 0, 720, 860],
    [3, 0, 884, 1180, 760],
    [4, 1204, 884, 740, 368],
    [5, 1204, 1276, 740, 368],
    [6, 0, 1668, 720, 560],
    [7, 744, 1668, 1200, 560],
    [8, 0, 2252, 468, 240],
    [9, 492, 2252, 468, 240],
    [10, 984, 2252, 468, 240],
    [11, 1476, 2252, 468, 240],
    [12, 0, 2516, 304, 520],
    [13, 328, 2516, 304, 520],
    [14, 656, 2516, 304, 520],
    [15, 984, 2516, 304, 520],
    [16, 1312, 2516, 304, 520],
    [17, 1640, 2516, 304, 520],
    [18, 0, 3060, 960, 600],
    [19, 984, 3060, 960, 288],
    [20, 984, 3372, 960, 288],
    [21, 0, 3684, 1200, 480],
    [22, 1224, 3684, 720, 480],
    [23, 0, 4188, 468, 585],
    [24, 492, 4188, 468, 585],
    [25, 984, 4188, 468, 585],
    [26, 1476, 4188, 468, 585],
    [27, 0, 4797, 468, 585],
    [28, 492, 4797, 468, 585],
    [29, 984, 4797, 468, 585],
    [30, 1476, 4797, 468, 585],
    [31, 0, 5406, 1200, 675],
    [32, 1224, 5406, 720, 675],
    [33, 0, 6105, 632, 790],
    [34, 656, 6105, 632, 790],
    [35, 1312, 6105, 632, 790],
    [36, 0, 6919, 1296, 700],
    [37, 1320, 6919, 624, 700],
    [38, 0, 7643, 1944, 520]
  ]
};

// Dingli: its own bento (v4, image/brand/Dingli/bento-v4/).
const DINGLI_BOARD = {
  w: 1944, h: 4564,
  tiles: [
    [1, 0, 0, 960, 760],
    [2, 984, 0, 960, 760],
    [3, 0, 784, 620, 620],
    [4, 644, 784, 700, 620],
    [5, 1368, 784, 576, 620],
    [6, 0, 1428, 640, 520],
    [7, 664, 1428, 640, 520],
    [8, 1328, 1428, 616, 520],
    [9, 0, 1972, 1296, 720],
    [10, 1320, 1972, 624, 720],
    [11, 0, 2716, 700, 560],
    [12, 724, 2716, 560, 560],
    [13, 1308, 2716, 636, 560],
    [14, 0, 3300, 1104, 640],
    [15, 1128, 3300, 816, 640],
    [16, 0, 3964, 600, 600],
    [17, 624, 3964, 600, 600],
    [18, 1248, 3964, 696, 600]
  ]
};

/* POSM & Event boards: every piece keeps its own ratio, rows and stacks are
   solved to fill 1944 pt with 24 pt gutters. [shot, x, y, w, h]. */
const POSM_FSEL_BOARD = {
  w: 1944, h: 4659.5,
  tiles: [
    [1, 0.0, 0.0, 1324.2, 794.4],
    [2, 1348.2, 0.0, 595.8, 794.4],
    [3, 0.0, 818.4, 1944.0, 339.6],
    [4, 0.0, 1182.0, 748.9, 374.4],
    [5, 0.0, 1580.4, 748.9, 374.4],
    [6, 772.9, 1182.0, 573.6, 772.9],
    [7, 1370.4, 1182.0, 573.6, 772.9],
    [8, 0.0, 1978.9, 1032.1, 613.6],
    [9, 1056.1, 1978.9, 887.9, 613.6],
    [10, 0.0, 2616.4, 340.7, 851.7],
    [11, 364.7, 2616.4, 340.7, 851.7],
    [12, 729.4, 2616.4, 551.8, 413.9],
    [13, 729.4, 3054.3, 551.8, 413.9],
    [14, 1305.2, 2616.4, 638.8, 851.7],
    [15, 0.0, 3492.2, 626.7, 835.6],
    [16, 650.7, 3492.2, 626.7, 835.6],
    [17, 1301.4, 3492.2, 642.6, 263.1],
    [18, 1301.4, 3779.3, 642.6, 260.9],
    [19, 1301.4, 4064.2, 642.6, 263.5],
    [20, 0.0, 4351.7, 750.2, 307.8],
    [21, 774.2, 4351.7, 1169.8, 307.8]
  ]
};

const LITE_BOARD = {
  w: 1944, h: 3209.5,
  tiles: [
    [1, 0.0, 0.0, 1944.0, 1374.2],
    [2, 0.0, 1398.2, 631.8, 893.5],
    [3, 655.8, 1398.2, 632.0, 893.5],
    [4, 1311.8, 1398.2, 632.2, 893.5],
    [5, 0.0, 2315.7, 631.9, 893.8],
    [6, 655.9, 2315.7, 631.9, 893.8],
    [7, 1311.9, 2315.7, 632.1, 893.8]
  ]
};

const BOOKLET_BOARD = {
  w: 1944, h: 2480.8,
  tiles: [
    [1, 0.0, 0.0, 1305.2, 872.2],
    [2, 1329.2, 0.0, 614.8, 872.2],
    [3, 0.0, 896.2, 632.0, 896.6],
    [4, 656.0, 896.2, 632.0, 896.6],
    [5, 1312.0, 896.2, 632.0, 896.6],
    [6, 0.0, 1816.8, 468.1, 664.0],
    [7, 492.1, 1816.8, 467.8, 664.0],
    [8, 983.9, 1816.8, 468.0, 664.0],
    [9, 1476.0, 1816.8, 468.0, 664.0]
  ]
};

const HANOI_BOARD = {
  w: 1944, h: 4742.1,
  tiles: [
    [1, 0.0, 0.0, 1007.3, 895.6],
    [2, 1031.3, 0.0, 912.7, 895.6],
    [3, 0.0, 919.6, 673.6, 431.9],
    [4, 697.6, 919.6, 537.8, 431.9],
    [5, 1259.4, 919.6, 247.8, 431.9],
    [6, 1531.2, 919.6, 412.8, 431.9],
    [7, 0.0, 1375.4, 1160.4, 464.2],
    [8, 1184.4, 1375.4, 759.6, 464.2],
    [9, 0.0, 1863.6, 1119.2, 664.5],
    [10, 0.0, 2552.2, 1119.2, 692.5],
    [11, 1143.2, 1863.6, 800.8, 579.6],
    [12, 1143.2, 2467.2, 800.8, 777.5],
    [13, 0.0, 3268.7, 889.9, 483.9],
    [14, 913.9, 3268.7, 1030.1, 483.9],
    [15, 0.0, 3776.6, 1296.9, 632.2],
    [16, 1320.9, 3776.6, 623.1, 311.5],
    [17, 1320.9, 4112.1, 623.1, 296.7],
    [18, 0.0, 4432.8, 899.7, 309.3],
    [19, 923.7, 4432.8, 1020.3, 309.3]
  ]
};

const WORK = [
  {
    key: 'branding',
    title: 'Branding',
    blurb: 'Identity systems — the part that has to survive a thousand hands.',
    // Same split as Visual Design: the right pane is only the showcase, and
    // each project's dates and `desc` open under its name in the list.
    infoInList: true,
    // `frame` picks this project's grid rhythm — see the "branding frames"
    // block in css/work.css for what each one looks like and why. Every
    // other category just gets the one shared campaign rhythm; branding is
    // the one place different projects are allowed to feel different,
    // because an identity system is not a repeatable ad unit.
    projects: [
      { name: 'Percept', slug: 'percept', shots: 20, ext: 'jpg', frame: 'bento', desc: 'One name for three practices: credit, marketing and engineering. The identity stays black and white and led by type, built around one line: most people look, some people see.',
        board: PERCEPT_BOARD },

      { name: 'Asterox',       slug: 'asterox',        shots: 22, ext: 'jpg', frame: 'bento', board: ASTEROX_BOARD,  desc: 'A finance app for saving, coins and stocks. The mark joins a star, the letter A and an orbit, and that orbit carries through the product cards, app icons and screens.' },

      { name: 'Material Band', slug: 'matterial-band', shots: 32, ext: 'jpg', frame: 'bento', board: MATERIAL_BOARD, desc: 'A music identity where a spark, a note and an M share one stroke. Royal Blue and Signal Orange gradients take it from record sleeves to posters, merch and the stage.' },

      { name: 'FSEL', slug: 'fsel', shots: 46, ext: 'jpg', frame: 'bento', board: FSEL_BOARD,
        meta: [
          { label: 'Year',     value: '2022 – 2024' },
          { label: 'Industry', value: 'Education' },
          { label: 'Type',     value: 'Brand identity' }
        ],
        tools: ['figma', 'illustrator'],
        time: { from: '2024', to: '2024' }, desc: 'An English centre that fits in a pocket — course, tutor and mock test, all inside the app. The mark had to hold at icon size first and stretch to a launch backdrop second, which is the opposite of the order these usually get drawn in.' },

      { name: 'FSEL Japan', slug: 'fsel-japan', shots: 42, ext: 'jpg', frame: 'bento', board: FSELJP_BOARD,
        meta: [
          { label: 'Year',     value: '2024' },
          { label: 'Industry', value: 'Education' },
          { label: 'Type',     value: 'Brand adaptation' }
        ],
        tools: ['figma', 'illustrator'],
        time: { from: '2024', to: '2024' }, desc: 'The visual guideline for FSEL’s Japanese and Korean lessons: lecture slides, interface and learning elements. Japanese minimalism, kept in FSEL’s young, modern tone.' },

      { name: 'Gốm và mình', slug: 'gom-va-minh', shots: 24, ext: 'jpg', frame: 'bento', board: GOM_BOARD,
        meta: [
          { label: 'Year',     value: '2022' },
          { label: 'Industry', value: 'Ceramics / craft' },
          { label: 'Type',     value: 'Brand identity' }
        ],
        tools: ['illustrator', 'photoshop'],
        time: { from: '2023', to: '2023' }, desc: 'An identity drawn from Vietnamese pottery. Soft, rounded shapes and earthy reds keep the warmth of clay, set in a clean, modern layout that lets the ceramics speak.' },

      { name: 'Dingli',        slug: 'dingli',         shots: 18, ext: 'jpg', frame: 'bento', board: DINGLI_BOARD,    time: { from: '2023', to: '2023' }, desc: 'A logo for a metal manufacturer. Solid geometry and an orbiting stroke stand for strength and precision, kept simple enough to work on machinery and packaging.' },

      { name: 'Broker by Trade (BBT)', slug: 'broker-by-trade', shots: 27, ext: 'jpg', frame: 'bento', board: BBT_BOARD, desc: 'A knowledge channel hosted by an Australian finance broker, explaining how brokers, lenders and markets really work. Navy and gold set a calm, open tone, with no hype.' },

      { name: 'Alpha Media',   slug: 'alpha-media',    shots: 34, ext: 'jpg', frame: 'bento', board: ALPHA_BOARD, desc: 'A marketing and event agency for nail and spa salons in the US and Canada. Sunflower yellow on ink black, with one system across social posts, events and video.' },
      { name: 'Sleek Hair House', slug: 'sleek-hair-house', shots: 38, ext: 'jpg', frame: 'bento', board: SLEEK_BOARD, desc: '' },

      { name: 'Parro.mood19',  slug: 'parro-mood19',   shots: 31, ext: 'jpg', frame: 'bento', board: PARRO_BOARD, desc: 'My own Instagram channel, where a hand-drawn parrot tells the moods of a designer’s life. Loud blue and yellow, stickers, and jokes told the way friends text.' },

      { name: 'PL shopet',     slug: 'pl-shopet',      shots: 25, ext: 'jpg', frame: 'bento', board: PLSHOPET_BOARD,    time: { from: '2023', to: '2023' }, desc: 'A personal project for a pet care shop. The logo hides a dog and a cat inside the letters P and L, with lavender and yellow for kindness and warmth.' },

      { name: 'Khoi', slug: 'khoi', shots: 27, ext: 'jpg', frame: 'bento', board: KHOI_BOARD,
        meta: [
          { label: 'Year',     value: '2023' },
          { label: 'Industry', value: 'Restaurant' },
          { label: 'Type',     value: 'Brand identity' }
        ],
        tools: ['illustrator'],
        time: { from: '2023', to: '2023' }, desc: 'A Vietnamese restaurant whose name means smoke. The logo follows the brush strokes of calligraphy, with gold and deep brown carried onto menus, signage and uniforms.' }
    ]
  },
  {
    key: 'visual',
    title: 'Visual Design',
    blurb: 'Campaign and product visuals, from key art down to the last banner.',
    // `layout: 'landing'` — each project is ONE tall composite image (the
    // whole campaign laid out as a single landing-page-style piece), shown
    // full width at its own proportions and scrolled, instead of the
    // six-slot campaign rhythm. One file per project instead of a dozen is
    // also what keeps this shelf light.
    //
    // `bare` holds every project that has no `shots` yet completely empty —
    // no name, no description, no placeholder. A project wakes up on its own
    // the moment it gets `shots: 1` and a file at
    // assets/work/visual/<slug>/01.webp; the flag itself can stay.
    layout: 'landing',
    bare: true,
    projects: [
      // DEMO: a low-res reference (272px wide, from ref gird/) standing in
      // for the real landing image, so the layout can be judged now. Drop
      // `ext` and replace with 01.webp at ~1600px wide when the real one exists.
      { name: 'FSEL (Five-Star E-Learning)', slug: 'fsel', shots: 1, file: 'assets/work/visual/fsel/1.jpg',
        // DEMO values (invented) — replace with the real dates and words.
        time:  { from: '2024-03', to: '2024-06' },
        meta:  [ { label: 'Role', value: 'Brand & visual designer' },
                 { label: 'Type', value: 'Brand identity' } ],
        tools: ['photoshop', 'illustrator'],
        desc:  'A rice-cracker brand built around a cat mascot shaped like the cracker itself — playful enough for Gen Z, Japanese enough to feel authentic.' },
      { name: 'Koolkutela', slug: 'kkla', shots: 1, file: 'assets/work/visual/kkla/1.webp',
        time:  { from: '2023-01', to: '2023-04' },
        meta:  [ { label: 'Role', value: 'Visual designer' }, { label: 'Type', value: 'Campaign visuals' } ],
        tools: ['photoshop', 'illustrator'],
        desc:  'Demo description — two short sentences about what the brief was and what you made. Replace with the real story of this project.' },
      { name: 'QCC Mastery Agency', slug: 'qcc-mastery-agency', shots: 1, file: 'assets/work/visual/qcc-mastery-agency/1.jpg',
        time:  { from: '2023-05', to: '2023-07' },
        meta:  [ { label: 'Role', value: 'Visual designer' }, { label: 'Type', value: 'Social campaign' } ],
        tools: ['photoshop', 'figma'],
        desc:  'Demo description — two short sentences about what the brief was and what you made. Replace with the real story of this project.' },
      { name: 'Menso x 8Digit', slug: 'menso', shots: 1, file: 'assets/work/visual/menso/1.jpg',
        time:  { from: '2023-08', to: '2023-11' },
        meta:  [ { label: 'Role', value: 'Visual designer' }, { label: 'Type', value: 'Key visual' } ],
        tools: ['photoshop'],
        desc:  'Demo description — two short sentences about what the brief was and what you made. Replace with the real story of this project.' },
      { name: 'Fundwise', slug: 'funwise', shots: 1, file: DEMO_LANDING[0],
        time:  { from: '2023-08', to: '2023-11' },
        meta:  [ { label: 'Role', value: 'Visual designer' }, { label: 'Type', value: 'Key visual' } ],
        tools: ['photoshop'],
        desc:  'Demo description — two short sentences about what the brief was and what you made. Replace with the real story of this project.' },
      { name: 'First Support Australia', slug: 'first-support', shots: 1, file: 'assets/work/visual/first-support/1.webp',
        time:  { from: '2024-01', to: '2024-02' },
        meta:  [ { label: 'Role', value: 'Visual designer' }, { label: 'Type', value: 'Social campaign' } ],
        tools: ['figma', 'photoshop'],
        desc:  'Demo description — two short sentences about what the brief was and what you made. Replace with the real story of this project.' },
      { name: 'Fre is 3+', slug: 'fre-is-3', shots: 1, file: 'assets/work/visual/fre-is-3/1.webp',
        // Header, animated scene, two tees, animated toast: stacked as they are (no shared rows).
        parts: ['assets/work/visual/fre-is-3/1.webp', 'assets/work/visual/fre-is-3/2.webp', 'assets/work/visual/fre-is-3/3.webp', 'assets/work/visual/fre-is-3/4.webp', 'assets/work/visual/fre-is-3/5.webp'],
        plain: true,
        time:  { from: '2024-02', to: '2024-05' },
        meta:  [ { label: 'Role', value: 'Visual designer' }, { label: 'Type', value: 'Product visuals' } ],
        tools: ['photoshop', 'illustrator'],
        desc:  'Demo description — two short sentences about what the brief was and what you made. Replace with the real story of this project.' },
      { name: 'Vnexpress', slug: 'vnexpress', shots: 1, file: 'assets/work/visual/vnexpress/1.webp',
        time:  { from: '2023-01', to: '2026-12' },
        meta:  [ { label: 'Role', value: 'Infographic & visual designer (contributor)' }, { label: 'Type', value: 'Infographic' } ],
        tools: ['illustrator', 'photoshop'],
        links: [ { label: 'View on VnExpress', url: 'https://vnexpress.net/tinh-nang-vu-khi-then-chot-tung-giup-ukraine-doi-pho-uav-nga-4897586.html' },
                 { label: 'View in Figma', url: 'https://www.figma.com/proto/1ahOeCTgmp4tW4bVSNajZn/Infographic-VNExpress?node-id=1-2&p=f&t=7id2fxAHaa5v90tu-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1' } ],
        desc:  'Infographic articles for VnExpress, one of Vietnam\u2019s leading online newspapers. Statistical content turned into concise, readable layouts that keep editorial accuracy and a clear visual hierarchy.' },
      { name: 'Gốm và mình', slug: 'gom-va-minh', shots: 1, file: 'assets/work/visual/gom-va-minh/1.webp',
        time:  { from: '2024-06', to: '2024-08' },
        meta:  [ { label: 'Role', value: 'Visual designer' }, { label: 'Type', value: 'Brand visuals' } ],
        tools: ['illustrator', 'photoshop'],
        desc:  'Demo description — two short sentences about what the brief was and what you made. Replace with the real story of this project.' },
      { name: 'Cystack', slug: 'cystack', shots: 1, file: 'assets/work/visual/cystack/1.jpg',
        time:  { from: '2024-07', to: '2024-10' },
        meta:  [ { label: 'Role', value: 'Visual designer' }, { label: 'Type', value: 'Campaign visuals' } ],
        tools: ['figma', 'illustrator'],
        desc:  'Demo description — two short sentences about what the brief was and what you made. Replace with the real story of this project.' },
      { name: 'Koichi Studio', slug: 'koichi', shots: 1, file: DEMO_LANDING[1],
        time:  { from: '2024-09', to: '2024-11' },
        meta:  [ { label: 'Role', value: 'Visual designer' }, { label: 'Type', value: 'Key visual' } ],
        tools: ['photoshop'],
        desc:  'Demo description — two short sentences about what the brief was and what you made. Replace with the real story of this project.' },
      { name: 'Parro.mood', slug: 'parro-mood', shots: 1, file: DEMO_LANDING[2],
        time:  { from: '2025-01', to: '2025-03' },
        meta:  [ { label: 'Role', value: 'Visual designer' }, { label: 'Type', value: 'Social campaign' } ],
        tools: ['photoshop', 'aftereffects'],
        desc:  'Demo description — two short sentences about what the brief was and what you made. Replace with the real story of this project.' },
      { name: 'Koji Ezy', slug: 'koji-ezy', shots: 1, file: DEMO_LANDING[3],
        time:  { from: '2025-03', to: '2025-06' },
        meta:  [ { label: 'Role', value: 'Visual designer' }, { label: 'Type', value: 'Product visuals' } ],
        tools: ['figma', 'photoshop'],
        desc:  'Demo description — two short sentences about what the brief was and what you made. Replace with the real story of this project.' },
      { name: 'Lumi Sport', slug: 'lumi', shots: 1, file: 'assets/work/visual/lumi/1.webp',
        time:  { from: '2025-06', to: '2025-09' },
        meta:  [ { label: 'Role', value: 'Visual designer' }, { label: 'Type', value: 'Campaign visuals' } ],
        tools: ['photoshop', 'illustrator'],
        desc:  'Demo description — two short sentences about what the brief was and what you made. Replace with the real story of this project.' },
      // Waiting for artwork: an empty pane (see `bare` above) until each gets
      // `shots: 1` and its `file`. Alpha Media also has a Branding board.
      { name: 'Sleek Hair House', slug: 'sleek-hair-house', desc: '' },
      { name: 'Alpha Media', slug: 'alpha-media', desc: '' }
    ]
  },
  {
    key: 'motion',
    title: 'Motion Graphic & 3D',
    blurb: 'Where the static layouts learn to move.',
    // Facts, description and link buttons open under the name in the list,
    // as on Visual Design and Branding; the right pane is only the reel.
    infoInList: true,
    projects: [
      // `media`: see buildReel. Clips from the old portfolio (nhatlinh19.framer.website),
      // sorted into these projects; anything without a known client sits in 2D Motion.
      { name: 'FSA Light finding light', slug: 'fsa-series-hoat-hinh',
        meta:  [ { label: 'Client', value: 'First Support Australia' }, { label: 'Type', value: 'Animated social series' } ],
        desc:  'An animated social series for First Support Australia, an NDIS disability support provider.',
        media: [ { video: 'assets/work/motion/fsa-series-hoat-hinh/ep1.mp4', poster: 'assets/work/motion/fsa-series-hoat-hinh/ep1.webp', ratio: '720/960' },
                 { video: 'assets/work/motion/fsa-series-hoat-hinh/ep2.mp4', poster: 'assets/work/motion/fsa-series-hoat-hinh/ep2.webp', ratio: '720/900' },
                 { video: 'assets/work/motion/fsa-series-hoat-hinh/ep3.mp4', poster: 'assets/work/motion/fsa-series-hoat-hinh/ep3.webp', ratio: '720/900' },
                 { video: 'assets/work/motion/fsa-series-hoat-hinh/ep4.mp4', poster: 'assets/work/motion/fsa-series-hoat-hinh/ep4.webp', ratio: '720/900' },
                 { video: 'assets/work/motion/fsa-series-hoat-hinh/ep5.mp4', poster: 'assets/work/motion/fsa-series-hoat-hinh/ep5.webp', ratio: '720/900' },
                 { video: 'assets/work/motion/fsa-series-hoat-hinh/ep6.mp4', poster: 'assets/work/motion/fsa-series-hoat-hinh/ep6.webp', ratio: '720/900' } ],
        rows: [[0, 1, 2], [3, 4, 5]],
        links: [ { label: 'Watch on Instagram', url: 'https://www.instagram.com/p/DS13IQiDTfg/' } ] },
      { name: 'Parro.mood19', slug: 'parro-mood',
        media: [ { video: 'assets/work/motion/parro-mood/name-tag.mp4', ratio: '4732/1200' },
                 { video: 'assets/work/motion/parro-mood/patalk.mp4', ratio: '1200/400' },
                 { video: 'assets/work/motion/parro-mood/reel-wdd.mp4', ratio: '1536/1920' } ],
        rows: [[0], [2, 1]] },
      { name: '2D Motion', slug: '2d-freelance-motion',
        time:  { from: '2020-01', to: '2023-12' },
        meta:  [ { label: 'Role', value: 'Motion designer & illustrator' }, { label: 'Type', value: 'Academic, personal & freelance' } ],
        tools: ['aftereffects', 'illustrator'],
        desc:  'Motion pieces about storytelling, timing and rhythm: promotional videos, explainers and personal experiments, in clean compositions and bright colour.',
        media: [ { img: 'assets/work/motion/2d-freelance-motion/cassette.webp', ratio: '16/9' },
                 { video: 'assets/work/motion/2d-freelance-motion/battery-1.mp4', ratio: '1080/1620' },
                 { video: 'assets/work/motion/2d-freelance-motion/battery-2.mp4', ratio: '1080/1920' },
                 { video: 'assets/work/motion/2d-freelance-motion/battery-3.mp4', ratio: '1080/1920' },
                 { video: 'assets/work/motion/2d-freelance-motion/battery-4.mp4', ratio: '1080/1920' },
                 { video: 'assets/work/motion/2d-freelance-motion/beverly.mp4', ratio: '1100/1800' },
                 { video: 'assets/work/motion/2d-freelance-motion/hoan-2.mp4', ratio: '1200/1500' },
                 { video: 'assets/work/motion/2d-freelance-motion/red-intro.mp4', ratio: '1/1' } ],
        // cassette + Beverly | The Battery series | SeABank (Hoàn 2%, QR)
        rows: [[0, 5], [1, 2, 3, 4], [6, 7]],
        links: [ { label: 'Watch on YouTube', url: 'https://www.youtube.com/watch?v=TjqulD8ic28' } ] },
      { name: '3D animation', slug: '3d-animation',
        time:  { from: '2020-01', to: '2023-12' },
        meta:  [ { label: 'Role', value: '3D artist & animator' }, { label: 'Type', value: 'Academic & personal' } ],
        tools: ['blender'],
        desc:  'Modelling, texturing, lighting, animation and rendering end to end, with realistic light, balanced composition and expressive movement.',
        media: [ { yt: 'DSMkJYqIRlY', title: '3D Animation Portfolio', embed: true } ],
        links: [ { label: 'Watch on YouTube', url: 'https://www.youtube.com/watch?v=DSMkJYqIRlY' } ] },
      { name: '3D Modeling', slug: '3d-modeling',
        meta: [
          { label: 'Year',   value: '2023 – 2024' },
          { label: 'Type',   value: '3D modeling' },
          { label: 'Output', value: 'Product & prop assets' }
        ],
        tools: ['blender'],
        desc: 'Product and prop modelling, mostly for angles no photographer was going to get. Built to be lit rather than to be rendered pretty, so the same asset still holds up when it comes back six months later.',
        media: [ { img: 'assets/work/motion/3d-modeling/01.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/02.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/03.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/04.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/05.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/06.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/07.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/08.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/09.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/10.webp', ratio: '9/9' },
                 { img: 'assets/work/motion/3d-modeling/11.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/12.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/13.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/14.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/15.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/16.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/17.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/18.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/19.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/20.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/21.webp', ratio: '16/9' },
                 { img: 'assets/work/motion/3d-modeling/22.webp', ratio: '16/9' } ] }
    ]
  },
  {
    key: 'posm',
    title: 'POSM & Event',
    blurb: 'Things that get printed, built, and stood next to.',
    // Same presentation as Branding: a bento board per project (one piece
    // per tile), facts and links under the name in the list.
    infoInList: true,
    bare: true,
    projects: [
      { name: 'FSEL Launching event', slug: 'fsel-launching', shots: 21, frame: 'bento', board: POSM_FSEL_BOARD,
        time:  { from: '2024', to: '2024' },
        desc:  'The launch of FSEL’s online language-learning platform. One key visual carried across stage backdrops, print, standees, vouchers, digital banners and motion.' },
      { name: 'LITE Megazine', slug: 'lite-megazine', shots: 7, frame: 'bento', board: LITE_BOARD,
        time:  { from: '2022', to: '2022' },
        links: [ { label: 'Read the flipbook', url: 'https://online.fliphtml5.com/elsbm/joqe/' } ],
        desc:  'A magazine on breakthrough technology in education, renewable energy and space. Visual direction, editorial layout and guidelines for print and digital.' },
      { name: 'FSA Booklet', slug: 'fsa-booklet', shots: 9, frame: 'bento', board: BOOKLET_BOARD,
        time:  { from: '2024', to: '2024' },
        links: [ { label: 'Read the flipbook', url: 'https://online.fliphtml5.com/woskr/eprl/#p=1' } ],
        desc:  'A client guide to First Support Australia’s services, redesigned to follow the brand guidelines with a clearer structure, type and hierarchy.' },
      // No artwork yet: `bare` keeps it out of the list until a file lands.
      { name: 'Apogee profile', slug: 'apogee-profile', desc: '' },
      { name: 'Chuyện cũ Hà Nội', slug: 'chuyen-cu-ha-noi', shots: 19, frame: 'bento', board: HANOI_BOARD,
        time:  { from: '2023', to: '2023' },
        desc:  'The Old Stories of Hanoi, an e-magazine about little-known corners of the city, past and present. Warm tones, classic type and gentle textures for a nostalgic read.' }
    ]
  },
  {
    // The book lying flat under the shelf. No project list — just the pile,
    // as a scrapbook wall instead of a catalog grid (see the note up top).
    key: 'freelancer',
    title: 'Freelancer 2020 — 2026',
    blurb: 'Six years of work taken on outside the studio — no folders, just the pile.',
    // Every piece from HTK Freelance on the old portfolio (the phone mockup
    // that opened that page is not real work, so it is out). An intro card
    // (the cup logo from the old site + “Freelancer”)
    // sits beside the Tô Đỏ banner, then one theme per row: real estate |
    // football | VNPT | finance | Milife & home | products | culture |
    // 109 Perception | EMSO | banners | the team on the road.
    media: [ { ratio: '115/100', text: { bg: 'assets/work/freelancer/intro-bg.jpg', logo: 'assets/desktop/logo-cup-light.svg', title: 'Freelancer',
              desc: 'Work taken on outside the full-time roles, often with a small team of content and media people: campaigns for real estate, banking, telecom, retail and sport, kept clear and true to each brand, online and offline.' } },
            { img: 'assets/work/freelancer/02.webp', ratio: '1600/900' },
            { img: 'assets/work/freelancer/03.webp', ratio: '1131/1600' },
            { img: 'assets/work/freelancer/18.webp', ratio: '1200/1200' },
            { img: 'assets/work/freelancer/06.webp', ratio: '745/1119' },
            { img: 'assets/work/freelancer/20.webp', ratio: '1200/1200' },
            { img: 'assets/work/freelancer/07.webp', ratio: '1131/1600' },
            { img: 'assets/work/freelancer/11.webp', ratio: '1131/1600' },
            { img: 'assets/work/freelancer/10.webp', ratio: '1131/1600' },
            { img: 'assets/work/freelancer/05.webp', ratio: '1131/1600' },
            { img: 'assets/work/freelancer/28.webp', ratio: '1600/1600' },
            { img: 'assets/work/freelancer/26.webp', ratio: '1600/1600' },
            { img: 'assets/work/freelancer/17.webp', ratio: '1600/1600' },
            { img: 'assets/work/freelancer/25.webp', ratio: '1600/1600' },
            { img: 'assets/work/freelancer/29.webp', ratio: '1600/1600' },
            { img: 'assets/work/freelancer/27.webp', ratio: '1200/1200' },
            { img: 'assets/work/freelancer/46.webp', ratio: '1600/1066' },
            { img: 'assets/work/freelancer/47.webp', ratio: '900/900' },
            { img: 'assets/work/freelancer/48.webp', ratio: '900/900' },
            { img: 'assets/work/freelancer/49.webp', ratio: '900/900' },
            { img: 'assets/work/freelancer/19.webp', ratio: '1200/1200' },
            { img: 'assets/work/freelancer/30.webp', ratio: '1600/837' },
            { img: 'assets/work/freelancer/22.webp', ratio: '1600/1600' },
            { img: 'assets/work/freelancer/23.webp', ratio: '1600/1600' },
            { img: 'assets/work/freelancer/24.webp', ratio: '1600/1600' },
            { img: 'assets/work/freelancer/15.webp', ratio: '1200/1200' },
            { img: 'assets/work/freelancer/21.webp', ratio: '1200/1200' },
            { img: 'assets/work/freelancer/16.webp', ratio: '1200/1200' },
            { img: 'assets/work/freelancer/04.webp', ratio: '1200/1200' },
            { img: 'assets/work/freelancer/14.webp', ratio: '611/605' },
            { img: 'assets/work/freelancer/09.webp', ratio: '1200/1500' },
            { img: 'assets/work/freelancer/12.webp', ratio: '1132/1600' },
            { img: 'assets/work/freelancer/13.webp', ratio: '1132/1600' },
            { img: 'assets/work/freelancer/32.webp', ratio: '1600/900' },
            { img: 'assets/work/freelancer/08.webp', ratio: '1067/1600' },
            { img: 'assets/work/freelancer/31.webp', ratio: '1600/1067' },
            { img: 'assets/work/freelancer/36.webp', ratio: '900/900' },
            { img: 'assets/work/freelancer/37.webp', ratio: '900/900' },
            { img: 'assets/work/freelancer/38.webp', ratio: '900/900' },
            { img: 'assets/work/freelancer/39.webp', ratio: '1600/592' },
            { img: 'assets/work/freelancer/50.webp', ratio: '1600/592' },
            { img: 'assets/work/freelancer/51.webp', ratio: '1600/609' },
            { img: 'assets/work/freelancer/34.webp', ratio: '1600/800' },
            { img: 'assets/work/freelancer/35.webp', ratio: '1600/800' },
            { img: 'assets/work/freelancer/33.webp', ratio: '673/406' },
            { img: 'assets/work/freelancer/40.webp', ratio: '1600/1066' },
            { img: 'assets/work/freelancer/41.webp', ratio: '1600/1200' },
            { img: 'assets/work/freelancer/42.webp', ratio: '1600/1066' },
            { img: 'assets/work/freelancer/43.webp', ratio: '1600/1200' },
            { img: 'assets/work/freelancer/44.webp', ratio: '1200/1600' },
            { img: 'assets/work/freelancer/45.webp', ratio: '1200/1600' } ],
    rows: [[0, 1], [2, 3, 4, 5], [6, 7, 8, 9], [10, 11, 12], [13, 14, 15], [16, 17, 18, 19], [20, 21], [22, 23, 24], [25, 26, 27], [28, 29, 30], [31, 32, 33], [34, 35], [36, 37, 38], [39], [40], [41], [42, 43], [44, 45, 46], [47, 48, 49, 50]]
  },
  {
    key: 'ai',
    title: 'AI flow',
    blurb: 'Websites and tools I designed and built together with AI — Claude Code for the build, my eye for everything it gets wrong.',
    // `swarm`: the right pane builds each project live — named cursors
    // draw a wireframe of the page, then the real screenshot scans in.
    // See js/swarm.js. Screenshot: assets/work/ai/<slug>/01.webp (raise
    // `shots: 0` to `shots: 1` once it is there). Words sit in the list,
    // as on Visual Design; `link` adds a "Visit" line under them.
    // DRAFT copy: dates come from the repos' commit history.
    layout: 'swarm',
    infoInList: true,
    projects: [
      // Screenshots: full-page captures of the live sites (1440px wide).
      { name: 'Kien Phan — personal brand site', slug: 'kien-phan', shots: 1, ext: 'jpg',
        time: { from: '2026-07', to: '2026-10' }, link: 'https://www.kienphan.com.au/',
        desc: 'The personal-brand site for Kien Phan, finance broker and founder of Fundwise Capital Australia. Designed and built end to end with Claude Code, from awards and reviews down to the strategy-session booking form, shipped through a staging → production flow.' },
      { name: '8DIGIT — studio website', slug: '8digit-web', shots: 1, ext: 'jpg',
        time: { from: '2026-07', to: '2026-07' }, link: 'https://www.8digit.com.au/',
        desc: 'The website for 8DIGIT, a growth partner for professional services: strategy, brand, performance marketing and martech as one system. Design, motion and build done together with AI.' },
      // 8digit tools is an internal app run locally: no public link, and no
      // screenshot yet, so the crew draws the generic wireframe only.
      { name: '8digit tools — Social Studio', slug: '8digit-tools', shots: 0,
        time: { from: '2026-10', to: '2026-11' },
        desc: 'An in-house app for the 8DIGIT team. Social Studio turns a brief and a brand’s own .md files into on-brand social posts: Claude writes the copy and lays out the page, image layers are rendered by AI, and every concept exports as layered SVG, PNG and PSD ready to finish by hand.' }
    ]
  },
  {
    // Not a book — the camera opens this one, using the exact same shelf.
    // Flat, same as Freelancer above: one pile of shots, no project list.
    // `folder` overrides the default assets/work/<key>/ path, since these
    // shots live under assets/photos/ instead — every other field works
    // exactly the way it does for any other flat category.
    key: 'photography',
    title: 'Photography',
    blurb: 'Shot on film, mostly at the wrong time of day. Where I go when the screen gets too loud.',
    folder: 'assets/photos',
    shots: 24
  }
];

// The same icon files the mini desktop's own app icons use (see ICONS in
// js/mini.js) — reused rather than duplicated, so a project's toolkit reads
// as "the actual apps on this machine" instead of a second icon set.
const TOOL_ICONS = {
  figma:        { file: 'assets/desktop/icon-figma.png',        label: 'Figma'        },
  illustrator:  { file: 'assets/desktop/icon-illustrator.png',  label: 'Illustrator'  },
  photoshop:    { file: 'assets/desktop/icon-photoshop.png',    label: 'Photoshop'    },
  aftereffects: { file: 'assets/desktop/icon-aftereffects.png', label: 'After Effects'},
  premiere:     { file: 'assets/desktop/icon-premiere.png',     label: 'Premiere'     },
  blender:      { file: 'assets/desktop/icon-blender.png',      label: 'Blender'      },
  capcut:       { file: 'assets/desktop/icon-capcut.png',       label: 'Capcut'       }
};

(function () {
  'use strict';

  const BY_KEY = {};
  WORK.forEach(c => { BY_KEY[c.key] = c; });

  const el = (s) => document.querySelector(s);

  let sheet, listEl, gridEl, nameEl, metaEl, toolsEl, descEl, titleEl, countEl, blurbEl, root;
  let lightbox, lbImg, lbCount;
  let itemInfo;            // landing layout: the expanding block under the active project
  let current = null;      // the open category
  let project = 0;         // index into current.projects
  let lbIndex = 0;         // index into the open project's shots
  let missing = new Set(); // shots with no file yet, so the lightbox skips them

  function boot(){
    root     = el('#work');
    sheet    = el('.work__sheet');
    listEl   = el('#workList');
    gridEl   = el('#workGrid');
    nameEl   = el('#workName');
    metaEl   = el('#workMeta');
    toolsEl  = el('#workTools');
    descEl   = el('#workDesc');
    titleEl  = el('#workTitle');
    countEl  = el('#workCount');
    blurbEl  = el('#workBlurb');
    lightbox = el('#workLightbox');
    lbImg    = el('#workLbImg');
    lbCount  = el('#workLbCount');

    root.querySelectorAll('[data-work-close]').forEach(b =>
      b.addEventListener('click', closeWork));
    el('#workLbClose').addEventListener('click', closeLightbox);
    el('#workLbPrev').addEventListener('click', () => stepShot(-1));
    el('#workLbNext').addEventListener('click', () => stepShot(1));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();      // click the void to dismiss
    });
  }

  /* ---- open / close ------------------------------------------ */

  window.openWork = function (key){
    if (!sheet) boot();
    const cat = BY_KEY[key];
    if (!cat) return;

    current = cat;
    const flat = isFlat(cat);
    root.classList.toggle('work--flat', flat);
    // Lets a category opt into its own frame rhythm in css/work.css without
    // any more JS — branding uses it today. A data attribute rather than a
    // class so nothing has to be removed when switching categories.
    root.dataset.cat = key;
    root.dataset.layout = cat.layout || '';
    root.dataset.info = infoInList(cat) ? 'list' : '';

    titleEl.textContent = cat.title;
    blurbEl.textContent = cat.blurb || '';

    if (flat){
      { const n = cat.media ? cat.media.filter(m => !m.text).length : (cat.shots || 0); countEl.textContent = n + (n === 1 ? ' photo' : ' photos'); }
      listEl.textContent = '';
      showFlat();
    } else {
      countEl.textContent = cat.projects.length + (cat.projects.length === 1 ? ' project' : ' projects');
      buildList();
      if (cat.projects.length && cat.intro) showIntro();
      else if (cat.projects.length) showProject(0);
      else showEmpty();
    }

    root.hidden = false;
    requestAnimationFrame(() => root.classList.add('is-open'));
  };

  function isFlat(cat){ return !Array.isArray(cat.projects); }
  // Where a project's words go: a landing shelf always moves them into the
  // list under the project name, and any other shelf can ask for the same
  // with `infoInList: true` (Branding does), leaving the right pane as
  // nothing but the showcase.
  function infoInList(cat){ return cat.layout === 'landing' || !!cat.infoInList; }

  // onWorkClose calls back into deselect(), which calls closeWork() again —
  // a flag breaks the loop without cutting the fade short.
  let closing = false;

  window.closeWork = function (){
    if (!root || root.hidden || closing) return;
    closing = true;
    closeLightbox();
    if (window.swarmStop) window.swarmStop();
    // A YouTube player would go on sounding behind the closed sheet.
    gridEl.querySelectorAll('.work__media--player').forEach(p => p.remove());
    root.classList.remove('is-open');
    setTimeout(() => {
      if (!root.classList.contains('is-open')) root.hidden = true;
      closing = false;
    }, 380);
    if (typeof window.onWorkClose === 'function') window.onWorkClose();
  };

  window.isWorkOpen = () => !!root && !root.hidden && !closing;

  /* ---- project list ------------------------------------------ */

  function buildList(){
    listEl.textContent = '';
    itemInfo = null;
    current.projects.forEach((p, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'work__item';
      b.textContent = p.name;
      b.addEventListener('click', () => showProject(i));
      listEl.appendChild(b);
    });
  }

  // A category with no projects listed yet. Says so plainly instead of
  // rendering an empty grid that reads as a bug.
  function showEmpty(){
    missing = new Set();
    nameEl.textContent = '';
    setMeta(null);
    setTools(null);
    setDesc(null);
    gridEl.textContent = '';
    const p = document.createElement('p');
    p.className = 'work__empty';
    p.textContent = 'No projects listed for this shelf yet — add them to WORK in js/work.js.';
    gridEl.appendChild(p);
  }

  // A shelf marked `bare` in WORK has nothing to show for any of its
  // projects yet, so picking one opens an empty panel rather than a
  // scaffold of placeholders. Everything else — the project list, the
  // names, any `meta` or `desc` already written — stays in the data
  // untouched and comes straight back when the flag goes.
  // Per project, not per shelf: a bare shelf only stays blank for the projects
  // that have no `shots` yet, so artwork can land one project at a time.
  function isBare(){
    if (!current || !current.bare) return false;
    const p = current.projects && current.projects[project];
    return !(p && p.shots);
  }

  // The project's facts — year, industry, the kind of deliverable — to the
  // left of its `desc`. An unfilled `meta` says so rather than leaving a
  // blank rail beside a paragraph, same reasoning as setDesc below. Pass
  // null where facts make no sense at all (a flat pile, an empty shelf, a
  // bare one) and the whole list disappears.
  function setMeta(p){
    metaEl.textContent = '';
    if (!p){
      metaEl.hidden = true;
      return;
    }
    metaEl.hidden = false;
    const rows = p.meta || [];
    if (!rows.length){
      metaEl.classList.add('is-placeholder');
      const note = document.createElement('p');
      note.className = 'work__metaNote';
      note.textContent = `No details for ${p.name} yet — add \`meta\` in js/work.js.`;
      metaEl.appendChild(note);
      return;
    }
    metaEl.classList.remove('is-placeholder');
    // Each label/value pair gets its own wrapper so css/work.css can lay
    // rows out two to a line — a plain flat dt,dd,dt,dd… list has no way to
    // keep a label directly above its own value once more than one pair
    // shares a line, since grid auto-placement would pair off adjacent
    // elements (dt next to dd) rather than row next to row.
    rows.forEach(row => {
      const wrap = document.createElement('div');
      wrap.className = 'work__metaRow';
      const dt = document.createElement('dt');
      dt.textContent = row.label;
      const dd = document.createElement('dd');
      dd.textContent = row.value;
      wrap.append(dt, dd);
      metaEl.appendChild(wrap);
    });
  }

  // The project's toolkit, as small icons under `meta` — purely optional
  // (see `tools` in the WORK comment up top), so unlike setMeta/setDesc
  // there is no placeholder line for an unfilled one: this row simply
  // does not exist for a project that has not named any tools, same as
  // `spec` in js/flow.js.
  function setTools(p){
    toolsEl.textContent = '';
    const keys = (p && p.tools) || [];
    toolsEl.hidden = !keys.length;
    if (!keys.length) return;
    keys.forEach(key => {
      const t = TOOL_ICONS[key];
      if (!t) return;                  // an unknown key just draws nothing
      const img = document.createElement('img');
      img.src = t.file;
      img.alt = t.label;
      img.title = t.label;
      img.loading = 'lazy';
      toolsEl.appendChild(img);
    });
  }

  // A project's own words. `desc` is the one field in WORK nobody but you
  // can write, so an unwritten one says which project is waiting rather
  // than collapsing to nothing — the same "say what you want, don't leave
  // a silent gap" rule the image placeholders follow. Pass null where a
  // description makes no sense at all (a flat pile, an empty shelf, a bare
  // one) and the line disappears entirely.
  function setDesc(p){
    if (!p){
      descEl.textContent = '';
      descEl.hidden = true;
      return;
    }
    descEl.hidden = false;
    const written = (p.desc || '').trim();
    descEl.textContent = written ||
      `No description for ${p.name} yet — write one into its \`desc\` in js/work.js.`;
    descEl.classList.toggle('is-placeholder', !written);
  }

  /* ---- landing layout: info in the project list --------------
     For a `layout: 'landing'` shelf the right pane is nothing but the
     image, edge to edge, so the facts move into the list instead: ONE
     block, moved to sit directly under whichever project is open. Moving
     it (rather than keeping one per project) restarts its CSS entrance
     every time, which is the whole motion — see .work__itemInfo in
     css/work.css. Other layouts never call past the first line. */
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  function fmtMonth(ym){
    if (ym === 'present') return 'Present';
    const [y, m] = String(ym).split('-').map(Number);
    return m ? `${MONTHS[m - 1]} ${y}` : String(y);
  }

  function setItemInfo(p, i){
    if (!infoInList(current) || !p){
      if (itemInfo) itemInfo.remove();
      return;
    }
    if (!itemInfo){
      itemInfo = document.createElement('div');
      itemInfo.className = 'work__itemInfo';
    }
    itemInfo.textContent = '';
    const inner = document.createElement('div');
    inner.className = 'work__itemInfoIn';

    if (p.time && p.time.from){
      const to = p.time.to || p.time.from;
      const t  = document.createElement('div');
      t.className = 'work__time';
      t.innerHTML = '<span class="work__timeDates"></span><span class="work__timeBar"><i></i></span>';
      t.querySelector('.work__timeDates').textContent = to === p.time.from
        ? fmtMonth(to)                                   // a one-month job is a date, not a range
        : `${fmtMonth(p.time.from)} → ${fmtMonth(to)}`;
      inner.appendChild(t);
    }
    // Only the dates and the words: role, type, tools and the month count
    // were cut as clutter — the landing image already carries that detail.
    if ((p.desc || '').trim()){
      const d = document.createElement('p');
      d.className = 'work__infoDesc';
      d.textContent = p.desc.trim();
      inner.appendChild(d);
    }

    const linkList = p.links || (p.link ? [{ url: p.link }] : []);
    const linkRow = document.createElement('div');
    linkRow.className = 'work__infoLinks';
    linkList.forEach(l => {
      const a = document.createElement('a');
      a.className = 'work__infoLink';
      a.href = l.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      if (l.label){ a.classList.add('work__infoLink--btn'); a.textContent = l.label + ' ↗'; }
      else a.textContent = 'Visit ' + l.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') + ' ↗';
      linkRow.appendChild(a);
    });
    if (linkList.length) inner.appendChild(linkRow);

    // Nothing written yet (no dates, no desc): no empty box under the name.
    if (!inner.children.length){
      itemInfo.remove();
      return;
    }
    itemInfo.appendChild(inner);
    listEl.querySelectorAll('.work__item')[i].after(itemInfo);
    itemInfo.classList.remove('is-in');
    void itemInfo.offsetWidth;                // restart the entrance
    itemInfo.classList.add('is-in');
  }

  function showProject(i){
    project = i;
    const p = current.projects[i];
    const bare = isBare();   // reads `project`, so it must come after the line above

    // Only the project buttons — the landing layout slips its info block in
    // between them, so plain listEl.children would be off by one.
    [...listEl.querySelectorAll('.work__item')].forEach((b, n) => b.classList.toggle('is-on', n === i));
    setItemInfo(bare ? null : p, i);
    const side = bare || infoInList(current);   // landing / infoInList: facts sit in the list
    nameEl.textContent = side ? '' : p.name;
    setMeta(side ? null : p);
    setTools(side ? null : p);
    setDesc(side ? null : p);
    // Falls back to 'identity' for any project that doesn't name a frame —
    // every non-branding category, and any future branding project you
    // add without picking one on purpose.
    root.dataset.frame = p.frame || 'identity';

    fillGrid();
    gridEl.scrollTop = 0;
  }

  // A shelf with an `intro` opens on it, with no project picked yet:
  // nothing in the list is lit, and the right pane plays the intro edge to
  // edge until a project is clicked (or the arrow keys pick one).
  function showIntro(){
    project = -1;
    listEl.querySelectorAll('.work__item').forEach(b => b.classList.remove('is-on'));
    setItemInfo(null);
    nameEl.textContent = '';
    setMeta(null);
    setTools(null);
    setDesc(null);
    gridEl.textContent = '';
    gridEl.classList.remove('work__grid--board', 'work__grid--screen');
    gridEl.style.aspectRatio = '';
    const img = document.createElement('img');
    img.className = 'work__intro';
    img.src = current.intro;
    img.alt = current.title;
    img.decoding = 'async';
    gridEl.appendChild(img);
    gridEl.scrollTop = 0;
  }

  // The flat gallery has no per-project step — it opens straight onto its
  // one and only pile of shots, and has no project to describe.
  function showFlat(){
    nameEl.textContent = '';
    setMeta(null);
    setTools(null);
    setDesc(null);
    fillGrid();
    gridEl.scrollTop = 0;
  }

  // What "the current set of shots" means right now: a picked project in a
  // structured category, or the category itself when it is flat. Every
  // other function reads through this instead of branching on its own.
  function activeSet(){
    if (isFlat(current)) return { label: current.title, count: current.media ? current.media.filter(m => !m.text).length : (current.shots || 0) };
    const p = current.projects[project];
    // `shots` is optional: a project written up before its artwork exists
    // simply has none. Normalising to 0 here keeps every caller — the grid,
    // the lightbox, the arrow-key walk — from having to know that.
    return { label: p.name, count: p.media ? p.media.length : (p.shots || 0) };
  }

  function shotPath(n){
    // Every category's shots live under assets/work/<key>/ unless it names
    // its own `folder` — photography does, since those live under
    // assets/photos/ instead. See the note on `folder` in WORK above.
    // `file` points a one-shot project straight at a given image (the
    // Visual Design demo uses it); everything else follows the folder rule.
    const proj = !isFlat(current) && current.projects[project];
    if (proj && proj.file && n === 1) return proj.file;
    const base = current.folder || `assets/work/${current.key}`;
    return isFlat(current)
      ? `${base}/${String(n).padStart(2, '0')}.webp`
      // `ext` lets one project point at a non-WebP file (the Visual Design
      // demo uses a .jpg) without changing the convention for everyone else.
      : `${base}/${current.projects[project].slug}/${String(n).padStart(2, '0')}.${current.projects[project].ext || 'webp'}`;
  }

  // Branding's frames (identity/mosaic/spotlight) already unfold across
  // the grid's full width on their own — see css/work.css — so only the
  // shared six-shot campaign rhythm gets chunked here. A lone cycle can't
  // both stay small and fill the row (the fractions are relative to
  // whatever width the grid has), so most projects run two cycles' worth
  // of shots and this splits them into fixed-width `.work__cycle` blocks
  // that css/work.css lets wrap side by side instead of one narrow column
  // with dead space either side.
  const CYCLE_LEN = 6;

  /* ---- motion reel ---------------------------------------------
     `media` entries: { video, ratio, poster? } muted looping clips that only play
     while on screen; { img, ratio } stills; { yt, title } a YouTube
     thumbnail that opens the video, or with `embed: true` the video itself,
     running muted on a loop like a gif (alone in a project: full pane);
     { ig } an Instagram post embed.
     Laid out in justified rows: every piece in a row shares one height and
     the row fills the pane, so nothing is oversized and nothing leaves a hole.
     `rows` (index lists) groups pieces by hand; without it rows are packed
     automatically. */
  let reelObserver = null;
  function buildReel(media, rows){
    if (reelObserver) reelObserver.disconnect();
    reelObserver = ('IntersectionObserver' in window) ? new IntersectionObserver(entries => {
      entries.forEach(e => {
        const v = e.target;
        if (e.isIntersecting){ const p = v.play(); if (p && p.catch) p.catch(() => {}); }
        else v.pause();
      });
    }, { threshold: 0.25 }) : null;
    const reel = document.createElement('div');
    reel.className = 'work__reel';
    const els = [], ratios = [];
    const ratioOf = (r) => { const [a, b] = String(r || '16/9').split('/').map(Number); return a / (b || 1); };
    media.forEach(m => {
      let el;
      if (m.text){
        // An intro card: words instead of a picture, same tile shape as the rest.
        el = document.createElement('div');
        el.className = 'work__media work__media--text';
        const t = m.text;
        el.innerHTML = (t.logo ? '<img class="work__mediaLogo" alt="">' : '') + (t.kicker ? '<p class="work__mediaKicker"></p>' : '') + '<h3 class="work__mediaTitle"></h3>' +
          (t.facts ? '<ul class="work__mediaFacts"></ul>' : '') + (t.desc ? '<p class="work__mediaDesc"></p>' : '');
        if (t.kicker) el.querySelector('.work__mediaKicker').textContent = t.kicker;
        if (t.logo) el.querySelector('.work__mediaLogo').src = t.logo;
        // A photo behind the words, darkened in css (.work__media--text.has-bg).
        if (t.bg){ el.classList.add('has-bg'); el.style.backgroundImage = `linear-gradient(to right, rgba(10,10,8,.7) 0%, rgba(10,10,8,0) 35%), linear-gradient(to top, rgba(10,10,8,.95) 0%, rgba(10,10,8,.84) 45%, rgba(10,10,8,.66) 100%), url("${t.bg}")`; }
        el.querySelector('.work__mediaTitle').textContent = t.title || '';
        if (t.facts) t.facts.forEach(f => { const li = document.createElement('li'); li.textContent = f; el.querySelector('.work__mediaFacts').appendChild(li); });
        if (t.desc) el.querySelector('.work__mediaDesc').textContent = t.desc;
      } else if (m.yt && m.embed){
        el = document.createElement('div');
        el.className = 'work__media work__media--player';
        const fr = document.createElement('iframe');
        // Behaves like a gif: starts itself, muted, loops, no controls. With
        // reduced motion it waits as a normal player instead.
        const still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        fr.src = 'https://www.youtube-nocookie.com/embed/' + m.yt + '?rel=0&playsinline=1' +
          (still ? '' : '&autoplay=1&mute=1&loop=1&playlist=' + m.yt + '&controls=0&disablekb=1&iv_load_policy=3');
        if (!still) el.classList.add('is-auto');
        fr.title = m.title || 'YouTube video';
        fr.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
        fr.allowFullscreen = true;
        fr.referrerPolicy = 'strict-origin-when-cross-origin';   // YouTube refuses to play without one
        el.appendChild(fr);
      } else if (m.yt){
        el = document.createElement('a');
        el.className = 'work__media work__media--yt';
        el.href = 'https://www.youtube.com/watch?v=' + m.yt;
        el.target = '_blank';
        el.rel = 'noopener noreferrer';
        const im = document.createElement('img');
        im.loading = 'lazy';
        im.alt = m.title || 'YouTube video';
        im.src = 'https://i.ytimg.com/vi/' + m.yt + '/hqdefault.jpg';
        el.appendChild(im);
        const tag = document.createElement('span');
        tag.className = 'work__mediaPlay';
        tag.textContent = (m.title ? m.title + ' \u00b7 ' : '') + 'YouTube \u2197';
        el.appendChild(tag);
      } else if (m.ig){
        el = document.createElement('div');
        el.className = 'work__media work__media--ig';
        const fr = document.createElement('iframe');
        fr.src = m.ig.replace(/\/?$/, '/') + 'embed';
        fr.loading = 'lazy';
        fr.title = 'Instagram post';
        fr.setAttribute('scrolling', 'no');
        fr.setAttribute('allowtransparency', 'true');
        el.appendChild(fr);
      } else {
        el = document.createElement('div');
        el.className = 'work__media';
        el.style.aspectRatio = String(m.ratio || '16/9').replace('/', ' / ');
        if (m.video){
          const v = document.createElement('video');
          v.muted = true; v.loop = true; v.playsInline = true;
          v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
          // With a poster nothing is fetched until the clip is on screen.
          if (m.poster){ v.poster = m.poster; v.preload = 'none'; v.src = m.video; }
          else { v.preload = 'metadata'; v.src = m.video + '#t=0.1'; }
          el.appendChild(v);
          if (reelObserver) reelObserver.observe(v); else v.autoplay = true;
        } else {
          const im = document.createElement('img');
          im.loading = 'lazy';
          im.alt = m.alt || '';
          im.src = m.img;
          el.appendChild(im);
        }
      }
      els.push(el);
      // `view` shows a piece at another ratio (cropped from the centre), e.g. a
      // header banner kept low so the rows under it show on first sight.
      ratios.push(m.ig ? 4 / 5.6 : m.yt ? 16 / 9 : ratioOf(m.view || m.ratio));
    });
    // Group into rows: by hand (`rows`) or packed to about 2.4 : 1 each.
    let groups = rows;
    if (!groups){
      groups = []; let cur = [], sum = 0;
      ratios.forEach((r, i) => {
        cur.push(i); sum += r;
        if (sum >= 2.4){ groups.push(cur); cur = []; sum = 0; }
      });
      if (cur.length) groups.push(cur);
    }
    groups.forEach(g => {
      const row = document.createElement('div');
      row.className = 'work__reelRow';
      const sum = g.reduce((a, i) => a + ratios[i], 0);
      // A lone tall piece would fill the width and tower: cap the row.
      if (sum < 1.4) row.style.maxWidth = (sum / 1.4 * 100).toFixed(2) + '%';
      g.forEach(i => {
        const el = els[i];
        el.style.flex = `${ratios[i]} 1 0`;
        el.style.aspectRatio = String(ratios[i]);
        row.appendChild(el);
      });
      reel.appendChild(row);
    });
    gridEl.appendChild(reel);
  }

  function fillGrid(){
    missing = new Set();
    gridEl.textContent = '';
    const { label, count } = activeSet();

    // Drop a Branding board's fixed ratio before anything else: the early
    // returns below (AI flow, empty shelf) would otherwise inherit it and
    // squeeze into a tall narrow box after Branding was opened.
    gridEl.classList.remove('work__grid--board', 'work__grid--screen');
    gridEl.style.aspectRatio = '';
    gridEl.style.removeProperty('background');
    gridEl.style.removeProperty('--tile-r');

    // AI flow builds its showcase live instead of laying out tiles — see
    // js/swarm.js. The screenshot (if any) lands at the end of the build.
    if (current.layout === 'swarm' && window.swarmBuild){
      const p = current.projects[project];
      window.swarmBuild(gridEl, p, p.shots ? shotPath(1) : null);
      return;
    }

    // Motion projects list their pieces as `media` (videos, stills, YouTube,
    // Instagram): laid out as a reel that keeps every piece at its own shape.
    // A flat shelf (Freelancer) can carry `media` + `rows` too.
    gridEl.classList.remove('work__grid--reel');
    const reelOwner = isFlat(current) ? current : current.projects[project];
    if (reelOwner && reelOwner.media){
      gridEl.classList.add('work__grid--reel');
      // A lone player takes the whole pane, edge to edge.
      if (reelOwner.media.length === 1 && reelOwner.media[0].embed) gridEl.classList.add('work__grid--screen');
      buildReel(reelOwner.media, reelOwner.rows);
      return;
    }

    // Nothing to lay out. On a bare shelf that is the whole intent, so the
    // panel stays clean; anywhere else an empty grid under a project name
    // would read as something that failed to load, and says so instead.
    if (!count){
      if (!isBare()){
        const p = document.createElement('p');
        p.className = 'work__empty';
        p.textContent = 'Artwork for this one is still to come.';
        gridEl.appendChild(p);
      }
      return;
    }

    const chunked = !isFlat(current) && current.key !== 'branding' && current.layout !== 'landing';

    // A board is drawn as one picture with tiles at fixed spots, so the grid
    // turns into a plain box at the board's ratio and every tile is placed
    // by percentage. Any other project gets the stylesheet's grid back.
    const board = !isFlat(current) && current.projects[project].board;
    gridEl.classList.toggle('work__grid--board', !!board);
    gridEl.style.aspectRatio = board ? `${board.w} / ${board.h}` : '';
    // A board may carry its own ground (the colour its gutters show, e.g. Gốm's
    // grout or Alpha's black wall) and its own tile corner radius in px.
    if (board && board.bg) gridEl.style.background = board.bg;
    if (board && board.radius != null) gridEl.style.setProperty('--tile-r', board.radius + 'px');
    if (board){
      board.tiles.forEach(([n, x, y, w, h]) => {
        const t = tile(label, n);
        t.style.left   = `${x / board.w * 100}%`;
        t.style.top    = `${y / board.h * 100}%`;
        t.style.width  = `${w / board.w * 100}%`;
        t.style.height = `${h / board.h * 100}%`;
        gridEl.appendChild(t);
      });
      return;
    }

    const bento = !isFlat(current) && current.projects[project].bento;
    if (bento){
      bento.forEach(([n, x, y, w, h]) => {
        const t = tile(label, n);
        t.style.gridArea = `${y} / ${x} / span ${h} / span ${w}`;
        gridEl.appendChild(t);
      });
      return;
    }

    let cycle = gridEl;
    for (let n = 1; n <= count; n++){
      if (chunked && (n - 1) % CYCLE_LEN === 0){
        cycle = document.createElement('div');
        cycle.className = 'work__cycle';
        gridEl.appendChild(cycle);
      }
      cycle.appendChild(tile(label, n));
    }
  }

  const PART_PAD = 32;       // extra source rows on each side of a cut in `parts`

  function tile(label, n){
    const path = shotPath(n);
    const fig = document.createElement('button');
    fig.type = 'button';
    fig.className = 'work__tile';
    // Zoom in place: click magnifies the picture right where you clicked,
    // moving the pointer pans across it, click again (or leave) zooms out.
    // An empty slot has nothing to enlarge, so it stays inert.
    fig.addEventListener('click', (e) => {
      if (fig.classList.contains('is-empty') || fig.classList.contains('is-loading')) return;
      if (fig.classList.contains('is-zoomed')) { zoomOut(fig); return; }
      zoomIn(fig, e);
    });
    fig.addEventListener('mousemove', (e) => { if (fig.classList.contains('is-zoomed')) aimZoom(fig, e); });
    fig.addEventListener('mouseleave', () => zoomOut(fig));

    const img = document.createElement('img');
    img.loading = 'lazy';
    img.alt = `${label} — ${n}`;
    // A landing image taller than WebP allows (16,383px) is stored as
    // `parts`: two or more files that share 64 source rows at each join (32
    // extra rows on each side of the cut). Stacked in one wrapper, the upper
    // part is clipped back to the cut, so the switch happens deep inside both
    // files and never at an encoded edge — see .work__stack in css/work.css.
    const parts = !isFlat(current) && current.layout === 'landing' && n === 1
      ? current.projects[project].parts : null;
    const imgs = [img];
    let mount = img;
    if (parts && parts.length > 1){
      mount = document.createElement('div');
      mount.className = 'work__stack';
      mount.appendChild(img);
      for (let i = 1; i < parts.length; i++){
        const more = document.createElement('img');
        more.alt = img.alt;
        mount.appendChild(more);
        imgs.push(more);
      }
      // `plain`: unrelated pieces stacked as they are (no shared rows, nothing to clip).
      if (current.projects[project].plain) mount.classList.add('work__stack--plain');
      // Hide the extra rows below the cut on every part but the last.
      else imgs.slice(0, -1).forEach(el => el.addEventListener('load', () => {
        el.style.clipPath = `inset(0 0 ${(PART_PAD / el.naturalHeight * 100).toFixed(4)}% 0)`;
      }));
    }
    // Visual Design's landing images are several MB each: load them with a
    // real progress bar instead of an empty pane that suddenly pops.
    if (!isFlat(current) && current.layout === 'landing'){
      imgs.forEach(el => { el.loading = 'eager'; });
      loadWithProgress(fig, imgs, parts && parts.length > 1 ? parts : [path]);
    } else {
      img.src = path;
    }

    // Nothing there yet: say exactly which file this slot wants.
    img.addEventListener('error', () => {
      fig.classList.add('is-empty');
      // A few different heights so the placeholder wall reads as intentional
      // rather than a broken uniform grid — only matters for the flat book,
      // whose tiles have no fixed aspect ratio once real photos land.
      if (isFlat(current)) fig.style.aspectRatio = ['4/3', '3/4', '1/1', '4/5'][n % 4];
      missing.add(n - 1);
      const tag = document.createElement('span');
      tag.className = 'work__slot';
      tag.textContent = path.replace('assets/work/', '');
      fig.appendChild(tag);
      mount.remove();
    });

    fig.appendChild(mount);
    return fig;
  }

  /* ---- loading with progress -----------------------------------
     Streams the file with fetch so the bar follows the real bytes
     (Content-Length), then decodes the picture before showing it, so
     the long landing images arrive in one smooth step instead of a
     blank wait and a stall. Each file is kept as a blob URL for the
     visit, so opening the same project again is instant. Anything that
     goes wrong falls back to a plain <img src>, which also keeps the
     "file still to come" placeholder working. */

  const blobCache = new Map();   // path → object URL

  // `imgs` and `paths` are matching lists (one entry unless the picture is
  // stored in parts); the bar runs across all of them.
  async function loadWithProgress(fig, imgs, paths){
    if (paths.every(p => blobCache.has(p))){
      imgs.forEach((el, i) => { el.src = blobCache.get(paths[i]); });
      return;
    }
    fig.classList.add('is-loading');
    // The tile is exactly one pane tall while it loads, scrolled to the
    // top, so the loader sits dead centre of what is on screen — a tall
    // tile would otherwise centre it somewhere below the fold.
    const pane = gridEl.closest('.work__detail');
    // The first project loads while the shelf is still opening and the
    // pane has no height yet, so keep measuring until it has one.
    (function fit(tries){
      if (!pane || !fig.classList.contains('is-loading')) return;
      if (pane.clientHeight){ pane.scrollTop = 0; fig.style.minHeight = pane.clientHeight + 'px'; }
      else if (tries < 40) setTimeout(() => fit(tries + 1), 25);
    })(0);
    const bar = document.createElement('div');
    bar.className = 'work__load';
    bar.innerHTML = '<b class="work__loadPct">0<small>%</small></b>' +
      '<div class="work__loadTrack"><i></i></div>' +
      '<span class="work__loadNote">Loading the full page</span>';
    fig.appendChild(bar);
    const fill = bar.querySelector('i');
    const pct  = bar.querySelector('.work__loadPct');
    const text = bar.querySelector('.work__loadNote');
    const mb = (b) => (b / 1048576).toFixed(1);
    try {
      const urls = [];
      let before = 0;                       // bytes of the parts already in
      for (let i = 0; i < paths.length; i++){
        const path = paths[i];
        if (blobCache.has(path)){ urls.push(blobCache.get(path)); continue; }
        const res = await fetch(path);
        if (!res.ok || !res.body) throw new Error(String(res.status));
        const total = Number(res.headers.get('content-length')) || 0;
        if (!total) bar.classList.add('is-indeterminate');
        const reader = res.body.getReader();
        const chunks = [];
        let got = 0;
        for (;;){
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          got += value.length;
          if (total){
            const p = (i + Math.min(1, got / total)) / paths.length;
            fill.style.transform = `scaleX(${p})`;
            pct.innerHTML = `${Math.round(p * 100)}<small>%</small>`;
            text.textContent = paths.length > 1
              ? `${mb(before + got)} MB`
              : `${mb(got)} / ${mb(total)} MB`;
          } else {
            pct.innerHTML = `${mb(before + got)}<small>MB</small>`;
          }
        }
        before += got;
        const url = URL.createObjectURL(new Blob(chunks, { type: res.headers.get('content-type') || 'image/jpeg' }));
        blobCache.set(path, url);
        urls.push(url);
      }
      fill.style.transform = 'scaleX(1)';
      pct.innerHTML = '100<small>%</small>';
      text.textContent = 'Preparing…';
      imgs.forEach((el, i) => { el.src = urls[i]; });
      // decode before revealing; decode() can hang in a background tab, so it races a timeout
      await Promise.race([
        Promise.all(imgs.map(el => el.decode().catch(() => {}))),
        new Promise((r) => setTimeout(r, 3000))
      ]);
    } catch {
      imgs.forEach((el, i) => { el.src = paths[i]; });
    }
    fig.classList.remove('is-loading');
    fig.style.minHeight = '';
    bar.remove();
  }

  /* ---- zoom in place ------------------------------------------
     A gentle magnify (ZOOM×) inside the picture's own tile, centred on the
     pointer. Driven by one requestAnimationFrame loop per tile that eases
     both the scale and the focus point towards their targets every frame,
     so the picture glides after the pointer instead of jumping with each
     mousemove, and zooming in/out is one continuous motion.
     Cursor: zoom-in / zoom-out (css/work.css). */

  const ZOOM = 1.6;        // how far a click magnifies
  const EASE = 0.14;       // share of the remaining distance covered per frame (lower = softer)
  const zs = new WeakMap(); // tile → { z, tz, fx, fy, tx, ty, raf }

  function zoomState(fig){
    let s = zs.get(fig);
    if (!s){ s = { z: 1, tz: 1, fx: .5, fy: .5, tx: .5, ty: .5, raf: 0 }; zs.set(fig, s); }
    return s;
  }
  function zoomIn(fig, e){
    if (!fig.querySelector('img')) return;
    const s = zoomState(fig);
    aimZoom(fig, e);
    if (s.z === 1){ s.fx = s.tx; s.fy = s.ty; }   // start from the clicked spot, no slide-in
    s.tz = ZOOM;
    fig.classList.add('is-zoomed');
    runZoom(fig);
  }
  function aimZoom(fig, e){
    const s = zoomState(fig);
    const r = fig.getBoundingClientRect();
    s.tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    s.ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    if (s.tz > 1) runZoom(fig);
  }
  function zoomOut(fig){
    const s = zs.get(fig);
    if (!s || s.tz === 1) return;
    s.tz = 1;
    fig.classList.remove('is-zoomed');
    runZoom(fig);
  }
  function runZoom(fig){
    const s = zoomState(fig);
    if (s.raf) return;
    const img = fig.querySelector('.work__stack') || fig.querySelector('img');
    const step = () => {
      s.z  += (s.tz - s.z)  * EASE;
      s.fx += (s.tx - s.fx) * EASE;
      s.fy += (s.ty - s.fy) * EASE;
      const done = Math.abs(s.tz - s.z) < 0.001 && Math.abs(s.tx - s.fx) < 0.0005 && Math.abs(s.ty - s.fy) < 0.0005;
      if (done) s.z = s.tz;
      if (s.z === 1 && s.tz === 1){
        img.style.removeProperty('transform');
        img.style.removeProperty('will-change');
        s.raf = 0;
        return;
      }
      // scale about the eased focus point: that point of the picture stays put
      const w = img.offsetWidth, h = img.offsetHeight;
      const dx = s.fx * w * (1 - s.z), dy = s.fy * h * (1 - s.z);
      // will-change only while moving: a layer kept on would stay rasterised at
      // 1× and look soft once magnified; dropping it lets the browser redraw
      // the picture sharp at the zoomed size as soon as it settles.
      if (done) img.style.removeProperty('will-change');
      else img.style.setProperty('will-change', 'transform');
      img.style.setProperty('transform', `translate(${dx}px, ${dy}px) scale(${s.z})`, 'important');
      s.raf = done ? 0 : requestAnimationFrame(step);
    };
    s.raf = requestAnimationFrame(step);
  }

  function unzoom(){
    if (!lightbox) return false;
    const was = lightbox.classList.contains('is-zoomed');
    lightbox.classList.remove('is-zoomed');
    lightbox.scrollTop = lightbox.scrollLeft = 0;
    return was;
  }

  /* ---- lightbox ---------------------------------------------- */

  function openLightbox(n){
    unzoom();
    const { label, count } = activeSet();
    lbIndex = n;
    lbImg.src = shotPath(n + 1);
    lbImg.alt = `${label} — ${n + 1}`;
    lbCount.textContent = `${n + 1} / ${count}`;
    lightbox.hidden = false;
    requestAnimationFrame(() => lightbox.classList.add('is-on'));
  }

  function closeLightbox(){
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove('is-on');
    setTimeout(() => { if (!lightbox.classList.contains('is-on')) lightbox.hidden = true; }, 260);
  }

  // Walk past any slot whose file is not in place yet, so the lightbox never
  // lands on a broken image while the folders are still being filled.
  function stepShot(dir){
    const { count } = activeSet();
    let n = lbIndex;
    for (let hop = 0; hop < count; hop++){
      n = (n + dir + count) % count;
      if (!missing.has(n)) { openLightbox(n); return; }
    }
  }

  /* ---- keyboard ---------------------------------------------- */

  window.workKey = function (e){
    if (!window.isWorkOpen()) return false;

    if (!lightbox.hidden){
      if (e.key === 'Escape')     { if (!unzoom()) closeLightbox(); return true; }
      if (e.key === 'ArrowRight') { stepShot(1);      return true; }
      if (e.key === 'ArrowLeft')  { stepShot(-1);     return true; }
      return true;
    }
    if (e.key === 'Escape')     { closeWork(); return true; }
    if (isFlat(current)) return true;               // one pile, nothing to step between

    const n = current.projects.length;
    if (!n) return true;                           // empty shelf: nothing to walk
    if (e.key === 'ArrowDown')  { showProject((project + 1) % n); return true; }
    if (e.key === 'ArrowUp')    { showProject((project - 1 + n) % n); return true; }
    return true;                                   // swallow the rest while open
  };
})();
