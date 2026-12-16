/**
 * The architecture diagrams drawn in the page. Update a diagram together with
 * the system it describes.
 *
 * - ApexVoid Trading: docs/architecture.md in the public repository
 *   st-mich43l/apexvoid-trading-bot.
 * - CCSS: the owner's description (2026-12-16), their original drawing and the
 *   résumé.
 */
import { same, text, type Localized } from './types';

export type ArchitectureNode = {
  id: string;
  name: Localized;
  tech?: string;
  /** `service` is built by the owner; `external` sits outside the system. */
  kind?: 'service' | 'external';
  /** Short lines, broken by hand so they fit the node in both locales. */
  lines: Localized[];
};

export type ArchitectureSpec = {
  id: 'apexvoid' | 'ccss';
  nodes: ArchitectureNode[];
  /** Arrow captions, keyed by what travels. */
  flows: Record<string, Localized>;
  /** The numbers on the arrows. */
  steps: Localized[];
  principle: Localized;
};

const tradingNodes: ArchitectureNode[] = [
  {
    id: 'broker',
    name: text('Broker', 'Sàn'),
    kind: 'external',
    lines: [same('cTrader'), same('Open API')],
  },
  {
    id: 'executor',
    name: same('ctrader-engine'),
    tech: '.NET 8',
    kind: 'service',
    lines: [
      text('Market feed and orders', 'Dữ liệu giá và đặt lệnh'),
      text('Positions, reconciliation', 'Vị thế, đối soát'),
      text('Final exposure fence', 'Chốt chặn rủi ro cuối'),
    ],
  },
  {
    id: 'redis',
    name: same('Redis'),
    lines: [
      text(
        'Live plane: bars, spot, zones, plans, locks',
        'Dữ liệu sống: nến, giá, vùng, lệnh, khóa',
      ),
    ],
  },
  {
    id: 'analysis',
    name: same('analysis-engine'),
    tech: 'Go',
    kind: 'service',
    lines: [
      text('Structure, liquidity, zones', 'Cấu trúc, thanh khoản, vùng'),
      text('Sessions and strategies', 'Phiên và chiến lược'),
      text('Opportunity lifecycle', 'Vòng đời cơ hội'),
    ],
  },
  {
    id: 'kafka',
    name: same('Kafka'),
    lines: [
      text('Durable', 'Sự kiện'),
      text('opportunity events', 'cơ hội bền vững'),
    ],
  },
  {
    id: 'bot',
    name: same('algo-bot'),
    tech: 'Python',
    kind: 'service',
    lines: [
      text('Admission, arbitration', 'Sàng lọc, phân xử'),
      text('Exposure and risk policy', 'Chính sách rủi ro'),
      text('Builds the trade plan', 'Lập kế hoạch lệnh'),
    ],
  },
  {
    id: 'postgres',
    name: same('PostgreSQL'),
    lines: [text('Ledger, journal', 'Sổ lệnh, nhật ký')],
  },
  {
    id: 'telegram',
    name: same('Telegram'),
    lines: [text('Control, alerts', 'Điều khiển, báo')],
  },
];

const tradingFlows = {
  market: text('market data', 'dữ liệu giá'),
  orders: text('orders', 'đặt lệnh'),
  bars: text('bars, spot', 'nến, giá'),
  wake: text('bar close', 'đóng nến'),
  plan: text('trade plan', 'kế hoạch'),
  state: text('plan state', 'trạng thái'),
};

const tradingSteps: Localized[] = [
  text(
    'Market data arrives over the cTrader Open API.',
    'Dữ liệu thị trường đến qua cTrader Open API.',
  ),
  text(
    'The executor writes closed M1–H1 bars and spot prices to Redis.',
    'Bộ thực thi ghi nến đã đóng (M1–H1) và giá hiện tại vào Redis.',
  ),
  text(
    'A bar close wakes the analysis engine to update structure and strategies.',
    'Nến đóng đánh thức bộ phân tích để cập nhật cấu trúc và chiến lược.',
  ),
  text(
    'Opportunities are published to Kafka as durable lifecycle events.',
    'Cơ hội được phát lên Kafka dưới dạng sự kiện vòng đời bền vững.',
  ),
  text(
    'The bot arbitrates, checks exposure and writes one trade plan.',
    'Bot phân xử, kiểm tra rủi ro và ghi một kế hoạch lệnh.',
  ),
  text(
    'The executor sizes the plan on live equity and places the orders.',
    'Bộ thực thi tính khối lượng theo vốn thực và đặt lệnh.',
  ),
  text(
    'Plan state flows back to Telegram and the journal.',
    'Trạng thái lệnh trả về Telegram và nhật ký.',
  ),
];

const tradingPrinciple = text(
  'One service owns each decision. Redis carries live market data; Kafka carries only durable business events.',
  'Mỗi quyết định chỉ thuộc về một dịch vụ. Redis chở dữ liệu thị trường; Kafka chỉ chở sự kiện nghiệp vụ bền vững.',
);

export const tradingArchitecture: ArchitectureSpec = {
  id: 'apexvoid',
  nodes: tradingNodes,
  flows: tradingFlows,
  steps: tradingSteps,
  principle: tradingPrinciple,
};

export const ccssArchitecture: ArchitectureSpec = {
  id: 'ccss',
  nodes: [
    {
      id: 'keycloak',
      name: same('Keycloak'),
      lines: [text('SSO and roles', 'SSO, phân quyền')],
    },
    {
      id: 'portal',
      name: text('CCSS portal', 'Cổng CCSS'),
      kind: 'service',
      lines: [
        text('Self-service for', 'Tự phục vụ cho'),
        text('business teams', 'đội nghiệp vụ'),
      ],
    },
    {
      id: 'api',
      name: same('CCSS API'),
      kind: 'service',
      lines: [
        text('Changes outbound numbers', 'Đổi số gọi ra'),
        text('Serves IVR settings', 'Cấp cấu hình IVR'),
        text('Holds blocked numbers', 'Quản lý số bị chặn'),
      ],
    },
    {
      id: 'database',
      name: same('PostgreSQL'),
      lines: [
        text('IVR settings, blocked numbers', 'Cấu hình IVR, số bị chặn'),
      ],
    },
    {
      id: 'sbc',
      name: same('SBC'),
      lines: [same('AudioCodes'), text('Outbound number', 'Số gọi ra')],
    },
    {
      id: 'ivr',
      name: same('Genesys IVR'),
      lines: [
        text('Scheduled audio', 'Âm thanh theo lịch'),
        text('Call blocking', 'Chặn cuộc gọi'),
      ],
    },
    {
      id: 'customer',
      name: text('Customer', 'Khách hàng'),
      kind: 'external',
      lines: [text('Gets the call', 'Nhận cuộc gọi')],
    },
    {
      id: 'caller',
      name: text('Caller', 'Người gọi'),
      kind: 'external',
      lines: [text('Calls in', 'Gọi đến')],
    },
    {
      id: 'jira',
      name: same('Jira'),
      kind: 'external',
      lines: [text('Blocking', 'Yêu cầu'), text('requests', 'chặn số')],
    },
    {
      id: 'blacklist',
      name: same('ccss-auto-blacklist'),
      kind: 'service',
      lines: [
        text('Polls for approved', 'Quét ticket'),
        text('blocking tickets', 'đã được duyệt'),
      ],
    },
  ],
  flows: {
    number: text('new number', 'số mới'),
    settings: text('audio, schedule', 'âm thanh, lịch'),
    apply: text('apply', 'áp dụng'),
    ask: text('asks', 'hỏi'),
    answer: text('play or block', 'phát hay chặn'),
    store: text('read, write', 'đọc, ghi'),
    approved: text('approved', 'đã duyệt'),
    sync: text('sync', 'đồng bộ'),
    signIn: text('sign-in', 'đăng nhập'),
  },
  /* CCSS has three functions; an arrow's number is the function it serves. */
  steps: [
    text(
      '**Change the outbound number.** A change made in the portal is applied to the AudioCodes SBC.',
      '**Đổi số gọi ra.** Thay đổi trên cổng được áp dụng vào AudioCodes SBC.',
    ),
    text(
      '**Configure the IVR.** Business teams set audio files and schedules, which Genesys IVR gets from the CCSS API during a call.',
      '**Cấu hình IVR.** Đội nghiệp vụ đặt file âm thanh và lịch phát; Genesys IVR lấy từ CCSS API khi có cuộc gọi.',
    ),
    text(
      '**Block inbound numbers.** ccss-auto-blacklist syncs approved Jira tickets into CCSS, and the IVR blocks those callers.',
      '**Chặn số gọi đến.** ccss-auto-blacklist đồng bộ ticket Jira đã duyệt vào CCSS, và IVR chặn các số đó.',
    ),
  ],
  principle: text(
    'Three functions in one platform, run by business teams without IT intervention.',
    'Ba chức năng trên một nền tảng, đội nghiệp vụ tự thực hiện mà không cần IT can thiệp.',
  ),
};
