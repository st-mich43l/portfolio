/* Each system is drawn twice: across for wide screens, stacked for narrow. */

type Box = [x: number, y: number, width: number, height: number];
export type ArchitectureArrow = {
  d: string;
  step?: [number, number, number];
  caption?: [string, number, number, ('middle' | 'start')?];
};

export type ArchitectureLayout = {
  name: 'wide' | 'narrow';
  view: string;
  boxes: Record<string, Box>;
  arrows: ArchitectureArrow[];
};

export const tradingLayouts: ArchitectureLayout[] = [
  {
    name: 'wide',
    view: '0 0 1200 490',
    boxes: {
      broker: [2, 340, 150, 140],
      executor: [250, 340, 290, 140],
      redis: [250, 210, 790, 64],
      analysis: [250, 10, 290, 140],
      kafka: [600, 10, 160, 140],
      bot: [820, 10, 220, 140],
      postgres: [1074, 10, 124, 62],
      telegram: [1074, 88, 124, 62],
    },
    arrows: [
      {
        d: 'M152 385 H248',
        step: [1, 200, 385],
        caption: ['market', 200, 364, 'middle'],
      },
      {
        d: 'M250 435 H154',
        step: [6, 200, 435],
        caption: ['orders', 200, 466, 'middle'],
      },
      {
        d: 'M320 340 V276',
        step: [2, 320, 308],
        caption: ['bars', 338, 313],
      },
      {
        d: 'M470 274 V338',
        step: [6, 470, 308],
        caption: ['plan', 488, 313],
      },
      {
        d: 'M395 210 V152',
        step: [3, 395, 180],
        caption: ['wake', 413, 185],
      },
      { d: 'M540 80 H598', step: [4, 570, 80] },
      { d: 'M760 80 H818' },
      {
        d: 'M870 150 V208',
        step: [5, 870, 180],
        caption: ['plan', 888, 185],
      },
      {
        d: 'M970 210 V152',
        step: [7, 970, 180],
        caption: ['state', 988, 185],
      },
      { d: 'M1040 41 H1072' },
      { d: 'M1040 119 H1072' },
    ],
  },
  {
    name: 'narrow',
    view: '0 0 360 990',
    boxes: {
      broker: [40, 4, 280, 86],
      executor: [40, 150, 280, 130],
      redis: [40, 340, 280, 70],
      analysis: [40, 470, 280, 130],
      kafka: [40, 650, 280, 90],
      bot: [40, 790, 280, 130],
      postgres: [40, 954, 134, 34],
      telegram: [186, 954, 134, 34],
    },
    arrows: [
      { d: 'M130 90 V148', step: [1, 130, 120] },
      { d: 'M230 150 V92', step: [6, 230, 120] },
      { d: 'M130 280 V338', step: [2, 130, 310] },
      { d: 'M230 340 V282', step: [6, 230, 310] },
      { d: 'M180 410 V468', step: [3, 180, 440] },
      { d: 'M180 600 V648', step: [4, 180, 625] },
      { d: 'M180 740 V788' },
      { d: 'M320 855 H344 V375 H322', step: [5, 344, 625] },
      { d: 'M40 375 H16 V855 H38', step: [7, 16, 625] },
      { d: 'M107 920 V952' },
      { d: 'M253 920 V952' },
    ],
  },
];

export const ccssLayouts: ArchitectureLayout[] = [
  {
    name: 'wide',
    view: '0 0 1200 470',
    boxes: {
      caller: [2, 10, 150, 120],
      ivr: [250, 10, 240, 120],
      api: [660, 10, 280, 120],
      portal: [1010, 10, 188, 120],
      database: [660, 200, 280, 90],
      keycloak: [1010, 200, 188, 90],
      jira: [2, 340, 150, 120],
      blacklist: [250, 340, 300, 120],
      sbc: [1010, 350, 188, 100],
    },
    arrows: [
      {
        d: 'M250 375 H154',
        step: [1, 201, 375],
        caption: ['poll', 201, 355, 'middle'],
      },
      {
        d: 'M152 425 H248',
        step: [1, 201, 425],
        caption: ['approved', 201, 456, 'middle'],
      },
      {
        d: 'M550 400 H800 V292',
        step: [2, 675, 400],
        caption: ['sync', 675, 378, 'middle'],
      },
      {
        d: 'M152 70 H248',
        step: [3, 201, 70],
        caption: ['call', 201, 50, 'middle'],
      },
      {
        d: 'M490 45 H658',
        step: [4, 575, 45],
        caption: ['check', 575, 25, 'middle'],
      },
      {
        d: 'M660 95 H492',
        step: [6, 575, 95],
        caption: ['answer', 575, 126, 'middle'],
      },
      {
        d: 'M800 130 V198',
        step: [5, 800, 165],
        caption: ['lookup', 818, 170],
      },
      { d: 'M1010 70 H942', step: [7, 975, 70] },
      { d: 'M1104 130 V198', caption: ['signIn', 1118, 170] },
      { d: 'M940 112 H975 V400 H1008', step: [8, 975, 250] },
    ],
  },
  {
    name: 'narrow',
    view: '0 0 360 1070',
    boxes: {
      caller: [40, 4, 280, 66],
      ivr: [40, 120, 280, 66],
      api: [40, 256, 280, 118],
      database: [40, 432, 280, 66],
      blacklist: [40, 556, 280, 118],
      jira: [40, 732, 280, 90],
      portal: [30, 876, 145, 92],
      sbc: [185, 876, 145, 92],
      keycloak: [30, 1006, 145, 60],
    },
    arrows: [
      { d: 'M180 70 V118', step: [3, 180, 95] },
      { d: 'M130 186 V254', step: [4, 130, 221] },
      { d: 'M230 256 V188', step: [6, 230, 221] },
      { d: 'M180 374 V430', step: [5, 180, 403] },
      { d: 'M180 556 V500', step: [2, 180, 527] },
      { d: 'M130 674 V730', step: [1, 130, 703] },
      { d: 'M230 732 V676', step: [1, 230, 703] },
      { d: 'M30 922 H16 V315 H38', step: [7, 16, 640] },
      { d: 'M320 315 H344 V922 H332', step: [8, 344, 640] },
      { d: 'M102 968 V1004' },
    ],
  },
];
