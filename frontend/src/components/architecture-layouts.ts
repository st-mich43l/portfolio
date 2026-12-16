/* Each system is drawn twice: across for wide screens, stacked for narrow. */

type Box = [x: number, y: number, width: number, height: number];
export type ArchitectureArrow = {
  d: string;
  step?: [number, number, number];
  caption?: [string, number, number, ('middle' | 'start')?];
  /** A voice path: solid, with a head at both ends. */
  media?: boolean;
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
    view: '0 0 1200 462',
    boxes: {
      portal: [2, 10, 220, 110],
      keycloak: [2, 186, 220, 80],
      api: [470, 10, 260, 260],
      sbc: [850, 10, 200, 110],
      customer: [1080, 10, 118, 110],
      ivr: [850, 180, 200, 110],
      caller: [1080, 180, 118, 110],
      database: [470, 340, 260, 110],
      jira: [2, 340, 110, 110],
      blacklist: [190, 340, 210, 110],
    },
    arrows: [
      {
        d: 'M222 45 H468',
        step: [1, 345, 45],
        caption: ['number', 345, 25, 'middle'],
      },
      {
        d: 'M222 92 H468',
        step: [2, 345, 92],
        caption: ['settings', 345, 122, 'middle'],
      },
      {
        d: 'M730 45 H848',
        step: [1, 790, 45],
        caption: ['apply', 790, 25, 'middle'],
      },
      { d: 'M1050 65 H1078' },
      { d: 'M1080 235 H1052' },
      {
        d: 'M850 210 H732',
        step: [2, 790, 210],
        caption: ['ask', 790, 190, 'middle'],
      },
      {
        d: 'M730 255 H848',
        step: [3, 790, 255],
        caption: ['answer', 790, 286, 'middle'],
      },
      { d: 'M600 270 V338', caption: ['store', 614, 310] },
      {
        d: 'M112 395 H188',
        step: [3, 150, 395],
        caption: ['approved', 150, 375, 'middle'],
      },
      {
        d: 'M400 395 H468',
        step: [3, 434, 395],
        caption: ['sync', 434, 375, 'middle'],
      },
      { d: 'M112 120 V184', caption: ['signIn', 126, 157] },
    ],
  },
  {
    name: 'narrow',
    view: '0 0 360 1114',
    boxes: {
      keycloak: [40, 4, 280, 62],
      portal: [40, 116, 280, 84],
      api: [40, 266, 280, 118],
      sbc: [30, 450, 145, 100],
      ivr: [185, 450, 145, 100],
      customer: [30, 614, 145, 72],
      caller: [185, 614, 145, 72],
      database: [40, 752, 280, 66],
      blacklist: [40, 884, 280, 90],
      jira: [40, 1040, 280, 70],
    },
    arrows: [
      { d: 'M180 116 V68' },
      { d: 'M130 200 V264', step: [1, 130, 233] },
      { d: 'M230 200 V264', step: [2, 230, 233] },
      { d: 'M102 384 V448', step: [1, 102, 417] },
      { d: 'M230 450 V386', step: [2, 230, 417] },
      { d: 'M290 384 V448', step: [3, 290, 417] },
      { d: 'M102 550 V612' },
      { d: 'M258 614 V552' },
      { d: 'M40 325 H16 V785 H38' },
      { d: 'M180 884 V820', step: [3, 180, 852] },
      { d: 'M180 1040 V976', step: [3, 180, 1008] },
    ],
  },
];

export const zaloLayouts: ArchitectureLayout[] = [
  {
    name: 'wide',
    view: '0 0 1200 380',
    boxes: {
      user: [2, 60, 130, 150],
      zalo: [210, 60, 140, 150],
      webhook: [450, 60, 270, 150],
      eservices: [820, 60, 200, 150],
      agent: [1086, 60, 112, 150],
      redis: [450, 290, 270, 80],
    },
    arrows: [
      {
        d: 'M132 95 H208',
        step: [1, 171, 95],
        caption: ['message', 171, 74, 'middle'],
      },
      {
        d: 'M350 95 H448',
        step: [2, 399, 95],
        caption: ['event', 399, 74, 'middle'],
      },
      {
        d: 'M720 95 H818',
        step: [4, 769, 95],
        caption: ['cometd', 769, 74, 'middle'],
      },
      {
        d: 'M1020 95 H1084',
        step: [5, 1052, 95],
        caption: ['route', 1052, 74, 'middle'],
      },
      {
        d: 'M1086 175 H1022',
        step: [6, 1054, 175],
        caption: ['reply', 1054, 204, 'middle'],
      },
      {
        d: 'M820 175 H722',
        step: [6, 771, 175],
        caption: ['reply', 771, 204, 'middle'],
      },
      {
        d: 'M450 175 H352',
        step: [7, 401, 175],
        caption: ['send', 401, 204, 'middle'],
      },
      {
        d: 'M210 175 H134',
        step: [7, 172, 175],
        caption: ['send', 172, 204, 'middle'],
      },
      {
        d: 'M540 210 V288',
        step: [3, 540, 250],
        caption: ['session', 492, 255, 'middle'],
      },
      {
        d: 'M630 210 V288',
        step: [8, 630, 250],
        caption: ['end', 648, 255],
      },
    ],
  },
  {
    name: 'narrow',
    view: '0 0 360 750',
    boxes: {
      user: [40, 4, 280, 62],
      zalo: [40, 130, 280, 62],
      webhook: [40, 256, 280, 100],
      eservices: [40, 420, 280, 80],
      agent: [40, 564, 280, 62],
      redis: [40, 670, 280, 70],
    },
    arrows: [
      {
        d: 'M130 66 V128',
        step: [1, 130, 97],
      },
      {
        d: 'M230 130 V68',
        step: [7, 230, 97],
      },
      {
        d: 'M130 192 V254',
        step: [2, 130, 223],
      },
      {
        d: 'M230 256 V194',
        step: [7, 230, 223],
      },
      {
        d: 'M130 356 V418',
        step: [4, 130, 387],
      },
      {
        d: 'M230 420 V358',
        step: [6, 230, 387],
      },
      {
        d: 'M130 500 V562',
        step: [5, 130, 531],
      },
      {
        d: 'M230 564 V502',
        step: [6, 230, 531],
      },
      {
        d: 'M40 306 H16 V705 H38',
        step: [3, 16, 531],
      },
      {
        d: 'M320 306 H344 V705 H322',
        step: [8, 344, 531],
      },
    ],
  },
];

export const sipLayouts: ArchitectureLayout[] = [
  {
    name: 'wide',
    view: '0 0 1200 500',
    boxes: {
      flask: [140, 10, 220, 100],
      postgres: [390, 10, 230, 100],
      homer: [650, 10, 200, 100],
      prometheus: [880, 10, 170, 100],
      grafana: [1080, 10, 118, 100],
      sbc: [2, 200, 210, 120],
      opensips: [330, 200, 570, 120],
      destinations: [1010, 200, 188, 120],
      rtpproxy: [450, 400, 330, 96],
    },
    arrows: [
      {
        d: 'M212 245 H328',
        step: [1, 270, 245],
        caption: ['signal', 270, 224, 'middle'],
      },
      {
        d: 'M505 200 V112',
        step: [2, 505, 155],
        caption: ['lookup', 523, 160],
      },
      {
        d: 'M250 110 V155 H380 V198',
        step: [3, 315, 155],
        caption: ['control', 315, 135, 'middle'],
      },
      {
        d: 'M615 320 V398',
        step: [4, 615, 360],
        caption: ['anchor', 633, 365],
      },
      {
        d: 'M900 245 H1008',
        step: [5, 954, 245],
        caption: ['routed', 954, 224, 'middle'],
      },
      {
        d: 'M107 322 V448 H448',
        media: true,
        step: [6, 278, 448],
        caption: ['voice', 278, 428, 'middle'],
      },
      {
        d: 'M782 448 H1104 V322',
        media: true,
        step: [6, 943, 448],
        caption: ['voice', 943, 428, 'middle'],
      },
      { d: 'M750 200 V112', step: [7, 750, 155], caption: ['hep', 768, 160] },
      {
        d: 'M870 200 V155 H965 V112',
        step: [8, 917, 155],
        caption: ['metrics', 917, 180, 'middle'],
      },
      { d: 'M1050 60 H1078' },
    ],
  },
  {
    name: 'narrow',
    view: '0 0 360 874',
    boxes: {
      sbc: [20, 4, 320, 76],
      opensips: [20, 144, 130, 100],
      rtpproxy: [210, 144, 130, 100],
      destinations: [20, 310, 320, 86],
      postgres: [40, 426, 300, 62],
      flask: [40, 504, 300, 62],
      homer: [40, 582, 300, 80],
      prometheus: [40, 678, 300, 80],
      grafana: [40, 790, 300, 80],
    },
    arrows: [
      { d: 'M85 80 V142', step: [1, 85, 111] },
      { d: 'M20 210 H8 V457 H38', step: [2, 22, 457] },
      { d: 'M40 535 H8 V194 H18', step: [3, 22, 535] },
      { d: 'M150 194 H208', step: [4, 180, 194] },
      { d: 'M85 244 V308', step: [5, 85, 276] },
      { d: 'M275 82 V142', media: true, step: [6, 275, 112] },
      { d: 'M275 246 V308', media: true, step: [6, 275, 277] },
      { d: 'M20 210 H8 V622 H38', step: [7, 22, 622] },
      { d: 'M20 210 H8 V718 H38', step: [8, 22, 718] },
      { d: 'M190 758 V788' },
    ],
  },
];
