/**
 * ApexVoid Trading Platform, as described in docs/architecture.md of the public
 * repository st-mich43l/apexvoid-trading-bot. Update both together.
 */
import { same, text, type Localized } from './types';

export type ArchitectureNodeId =
  | 'broker'
  | 'executor'
  | 'redis'
  | 'analysis'
  | 'kafka'
  | 'bot'
  | 'postgres'
  | 'telegram';

export type ArchitectureNode = {
  id: ArchitectureNodeId;
  name: Localized;
  tech?: string;
  /** Short lines, broken by hand so they fit the node in both locales. */
  lines: Localized[];
};

export const tradingNodes: ArchitectureNode[] = [
  {
    id: 'broker',
    name: text('Broker', 'Sàn'),
    lines: [same('cTrader'), same('Open API')],
  },
  {
    id: 'executor',
    name: same('ctrader-engine'),
    tech: '.NET 8',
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

/** Arrow captions, keyed by what travels. */
export const tradingFlows = {
  market: text('market data', 'dữ liệu giá'),
  orders: text('orders', 'đặt lệnh'),
  bars: text('bars, spot', 'nến, giá'),
  wake: text('bar close', 'đóng nến'),
  plan: text('trade plan', 'kế hoạch'),
  state: text('plan state', 'trạng thái'),
};

/** The numbers on the arrows. */
export const tradingSteps: Localized[] = [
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

export const tradingPrinciple = text(
  'One service owns each decision. Redis carries live market data; Kafka carries only durable business events.',
  'Mỗi quyết định chỉ thuộc về một dịch vụ. Redis chở dữ liệu thị trường; Kafka chỉ chở sự kiện nghiệp vụ bền vững.',
);
