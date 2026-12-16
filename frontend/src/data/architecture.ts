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
      id: 'caller',
      name: text('Caller', 'Người gọi'),
      kind: 'external',
      lines: [text('Inbound call', 'Cuộc gọi đến')],
    },
    {
      id: 'ivr',
      name: same('Genesys IVR'),
      lines: [text('Inbound call flow', 'Luồng cuộc gọi đến')],
    },
    {
      id: 'api',
      name: same('CCSS API'),
      kind: 'service',
      lines: [
        text('Endpoints for the IVR', 'Endpoint cho IVR'),
        text('IVR audio and schedules', 'Âm thanh và lịch IVR'),
        text('Blocked-number check', 'Kiểm tra số bị chặn'),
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
      id: 'blacklist',
      name: same('ccss-auto-blacklist'),
      kind: 'service',
      lines: [
        text('Polling service', 'Dịch vụ quét định kỳ'),
        text('Reads approved tickets', 'Đọc ticket đã duyệt'),
        text('Syncs blocked numbers', 'Đồng bộ số bị chặn'),
      ],
    },
    {
      id: 'jira',
      name: same('Jira'),
      kind: 'external',
      lines: [
        text('Blocking requests', 'Yêu cầu chặn số'),
        text('and approval', 'và phê duyệt'),
      ],
    },
    {
      id: 'portal',
      name: text('CCSS portal', 'Cổng CCSS'),
      kind: 'service',
      lines: [
        text('IVR audio and', 'Âm thanh IVR'),
        text('schedules', 'và lịch phát'),
      ],
    },
    {
      id: 'keycloak',
      name: same('Keycloak'),
      lines: [text('SSO and roles', 'SSO, phân quyền')],
    },
    {
      id: 'sbc',
      name: same('SBC'),
      kind: 'external',
      lines: [same('AudioCodes')],
    },
  ],
  flows: {
    poll: text('polls', 'truy vấn'),
    approved: text('approved', 'đã duyệt'),
    sync: text('sync', 'đồng bộ'),
    call: text('call', 'gọi'),
    check: text('ask CCSS', 'hỏi CCSS'),
    answer: text('audio, schedule, block', 'âm thanh, lịch, chặn'),
    lookup: text('lookup', 'tra cứu'),
    signIn: text('sign-in', 'đăng nhập'),
  },
  steps: [
    text(
      'Business teams set IVR audio files and schedules for their strategies in the portal, signed in through Keycloak.',
      'Các đội nghiệp vụ cấu hình file âm thanh và lịch phát IVR theo chiến lược của mình trên cổng, đăng nhập qua Keycloak.',
    ),
    text(
      'The blacklist service polls Jira for approved blocking tickets.',
      'Dịch vụ blacklist quét Jira để tìm ticket chặn số đã được duyệt.',
    ),
    text(
      'It syncs each approved number into the CCSS data.',
      'Dịch vụ đồng bộ từng số đã duyệt vào dữ liệu CCSS.',
    ),
    text(
      'An inbound call reaches the Genesys IVR.',
      'Cuộc gọi đến đi vào Genesys IVR.',
    ),
    text(
      'The IVR asks the CCSS API how to handle the call.',
      'IVR hỏi CCSS API cách xử lý cuộc gọi.',
    ),
    text(
      'The API reads the schedule, audio settings and blocked list.',
      'API đọc lịch, cấu hình âm thanh và danh sách chặn.',
    ),
    text(
      'The IVR plays the scheduled audio, or blocks the call.',
      'IVR phát âm thanh theo lịch, hoặc chặn cuộc gọi.',
    ),
    text(
      'Phone number changes are sent to the AudioCodes SBC.',
      'Thay đổi số điện thoại được gửi đến AudioCodes SBC.',
    ),
  ],
  principle: text(
    'Business teams change their own IVR audio and schedules; blocking a number takes an approved Jira ticket.',
    'Đội nghiệp vụ tự đổi âm thanh và lịch IVR; chặn một số chỉ cần ticket Jira được duyệt.',
  ),
};
