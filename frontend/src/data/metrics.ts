import { same, text, type EngineeringMetric, type Locale } from './types';

/** The résumé this content was taken from (not published: it holds private contact details). */
export const resumeSource = {
  file: 'DANG-BAO-PHONG-TopCV.vn-161226.130813.pdf',
  date: '2026-12-16',
} as const;

const careerStart = '2018-12';
const [startYear, startMonth] = careerStart.split('-').map(Number);
const [asOfYear, asOfMonth] = resumeSource.date.split('-').map(Number);
/** Whole years from the first role to the résumé date; overlaps are not summed. */
export const careerYears = Math.floor(
  ((asOfYear! - startYear!) * 12 + asOfMonth! - startMonth!) / 12,
);

const homeCredit = 'Home Credit Vietnam';
const eks = same('Amazon EKS · INCEPTIONLABS');
const inception = same('INCEPTIONLABS');
const pls = same('PLS Integrated Technology Services');
const atInception = 'Work experience · INCEPTIONLABS';
const atPls = 'Work experience · PLS';

export const metrics = {
  careerYears: {
    value: careerYears,
    unit: 'years',
    label: text('Years of engineering career', 'Năm làm kỹ thuật'),
    context: text('Since December 2018', 'Từ tháng 12/2018'),
    reference: 'career',
    source: 'Work experience · first role starts December 2018',
  },
  availability: {
    value: 99.95,
    unit: 'percent',
    label: text('Service availability', 'Độ sẵn sàng dịch vụ'),
    context: eks,
    reference: 'inceptionlabs',
    source: atInception,
  },
  ccssTickets: {
    value: 80,
    unit: 'percent',
    label: text('Fewer IT support tickets', 'Giảm yêu cầu hỗ trợ IT'),
    context: same(`CCSS · ${homeCredit}`),
    reference: 'ccss',
    source: 'Work experience · Home Credit Vietnam',
  },
  awsCost: {
    value: 12,
    unit: 'percent',
    approximate: true,
    label: text(
      'Monthly infrastructure cost savings',
      'Tiết kiệm chi phí hạ tầng hằng tháng',
    ),
    context: text(
      'AWS optimization · INCEPTIONLABS',
      'Tối ưu AWS · INCEPTIONLABS',
    ),
    reference: 'inceptionlabs',
    source: atInception,
  },
  manualErrors: {
    value: 90,
    unit: 'percent',
    label: text('Fewer manual errors', 'Giảm lỗi thao tác thủ công'),
    context: text(
      'Ansible automation · INCEPTIONLABS',
      'Tự động hóa Ansible · INCEPTIONLABS',
    ),
    reference: 'inceptionlabs',
    source: atInception,
  },
  loggedWorkloads: {
    value: 100,
    unit: 'workloads',
    atLeast: true,
    label: text(
      'Workloads with centralized logging',
      'Workload được gom log tập trung',
    ),
    context: text(
      'Fluent Bit and Loki · INCEPTIONLABS',
      'Fluent Bit và Loki · INCEPTIONLABS',
    ),
    reference: 'inceptionlabs',
    source: atInception,
  },
  ccssUsers: {
    value: 20,
    unit: 'users',
    atLeast: true,
    label: text('users on the platform', 'người dùng trên nền tảng'),
    context: same(`CCSS · ${homeCredit}`),
    reference: 'ccss',
    source: 'Work experience · Home Credit Vietnam',
  },
  utilization: {
    value: 20,
    unit: 'percent',
    label: text('better node/pod utilization', 'hiệu suất sử dụng node/pod'),
    context: eks,
    reference: 'inceptionlabs',
    source: atInception,
  },
  scaleUp: {
    value: 7,
    unit: 'minutes',
    from: { value: 30, unit: 'minutes' },
    label: text('infrastructure scale-up time', 'thời gian mở rộng hạ tầng'),
    context: inception,
    reference: 'inceptionlabs',
    source: atInception,
  },
  onboarding: {
    value: 2,
    unit: 'hours',
    from: { value: 1, unit: 'days' },
    label: text('new service onboarding', 'thời gian đưa dịch vụ mới vào'),
    context: inception,
    reference: 'inceptionlabs',
    source: atInception,
  },
  cpu: {
    value: 25,
    unit: 'percent',
    label: text('lower CPU utilization', 'giảm mức sử dụng CPU'),
    context: inception,
    reference: 'inceptionlabs',
    source: atInception,
  },
  memory: {
    value: 17,
    unit: 'percent',
    label: text('lower memory consumption', 'giảm mức tiêu thụ bộ nhớ'),
    context: inception,
    reference: 'inceptionlabs',
    source: atInception,
  },
  errorRate: {
    value: 30,
    unit: 'percent',
    label: text('lower application error rates', 'giảm tỷ lệ lỗi ứng dụng'),
    context: inception,
    reference: 'inceptionlabs',
    source: atInception,
  },
  deployTime: {
    value: 70,
    unit: 'percent',
    label: text(
      'shorter infrastructure deployment',
      'rút ngắn thời gian triển khai',
    ),
    context: inception,
    reference: 'inceptionlabs',
    source: atInception,
  },
  manualSteps: {
    value: 90,
    unit: 'percent',
    label: text(
      'fewer manual operational steps',
      'giảm bước vận hành thủ công',
    ),
    context: inception,
    reference: 'inceptionlabs',
    source: atInception,
  },
  debian: {
    value: 8,
    unit: 'minutes',
    from: { value: 40, unit: 'minutes' },
    label: text('Debian provisioning time', 'thời gian cấp phát Debian'),
    context: pls,
    reference: 'pls',
    source: atPls,
  },
  drift: {
    value: 0,
    unit: 'incidents-per-month',
    from: { value: 6, unit: 'incidents-per-month' },
    label: text(
      'configuration drift incidents a month',
      'sự cố lệch cấu hình mỗi tháng',
    ),
    context: pls,
    reference: 'pls',
    source: atPls,
  },
  devEnvironment: {
    value: 5,
    unit: 'minutes',
    from: { value: 1, unit: 'hours' },
    label: text('development environment setup', 'thời gian dựng môi trường'),
    context: pls,
    reference: 'pls',
    source: atPls,
  },
  feCredit: {
    value: 40,
    unit: 'percent',
    label: text(
      'better performance after SIP modernization',
      'hiệu năng tăng sau khi hiện đại hóa SIP',
    ),
    context: same('FE Credit'),
    reference: 'fe-credit',
    source: 'Projects · FE Credit Call Center',
  },
} satisfies Record<string, EngineeringMetric>;

export type MetricId = keyof typeof metrics;
export const metric = (id: string): EngineeringMetric => {
  const found = (metrics as Record<string, EngineeringMetric>)[id];
  if (!found) throw new Error(`Unknown metric: ${id}`);
  return found;
};

/** The six figures directly under the hero. */
export const impactMetrics: readonly MetricId[] = [
  'careerYears',
  'availability',
  'ccssTickets',
  'awsCost',
  'manualErrors',
  'loggedWorkloads',
];

const unitNames: Partial<Record<EngineeringMetric['unit'], [string, string]>> =
  {
    minutes: ['min', 'phút'],
    hours: ['hours', 'giờ'],
    days: ['day', 'ngày'],
  };

function amount(
  value: number,
  unit: EngineeringMetric['unit'],
  locale: Locale,
): string {
  const number = locale === 'vi' ? String(value).replace('.', ',') : `${value}`;
  if (unit === 'percent') return `${number}%`;
  const names = unitNames[unit];
  if (!names) return number;
  const name = locale === 'vi' ? names[1] : names[0];
  return `${number} ${unit === 'hours' && value === 1 && locale === 'en' ? 'hour' : name}`;
}

/** Display form; `from` is set for before-and-after figures. */
export function formatMetric(
  item: EngineeringMetric,
  locale: Locale,
): { from?: string; value: string } {
  const value = `${item.approximate ? '~' : ''}${amount(item.value, item.unit, locale)}${item.atLeast ? '+' : ''}`;
  if (!item.from) return { value };
  const from = amount(item.from.value, item.from.unit, locale);
  // "30 → 7 min": say a shared unit once.
  return {
    from: item.from.unit === item.unit ? from.split(' ')[0]! : from,
    value,
  };
}
