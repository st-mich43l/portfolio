import {
  text,
  type Award,
  type Certification,
  type Education,
  type TechnicalCapability,
} from './types';

/** The résumé's skills table plus technologies named in its roles and projects. */
export const capabilities: TechnicalCapability[] = [
  {
    id: 'cloud',
    name: text('Cloud & Infrastructure', 'Đám mây & Hạ tầng'),
    skills: [
      'AWS',
      'EC2',
      'EKS',
      'ECR',
      'EFS',
      'S3',
      'VPC',
      'CloudFront',
      'Route 53',
      'ACM',
      'IAM',
      'Linux',
    ],
  },
  {
    id: 'platform',
    name: text('Platform Engineering', 'Kỹ thuật nền tảng'),
    skills: [
      'Kubernetes',
      'Docker',
      'Docker Swarm',
      'Docker Compose',
      'Helm',
      'ingress-nginx',
      'cert-manager',
    ],
  },
  {
    id: 'automation',
    name: text('Automation & GitOps', 'Tự động hóa & GitOps'),
    skills: [
      'Terraform',
      'Ansible',
      'GitLab CI/CD',
      'GitHub Actions',
      'Jenkins',
      'Argo CD',
      'Rancher Fleet',
    ],
  },
  {
    id: 'software',
    name: text('Software Engineering', 'Kỹ thuật phần mềm'),
    skills: [
      'Go',
      'Python',
      'TypeScript',
      'React',
      'Node.js',
      'C# / .NET 8',
      'Java Spring Boot',
      'FastAPI',
      'Flask',
      'Django',
      'REST APIs',
    ],
  },
  {
    id: 'data',
    name: text('Distributed Systems & Data', 'Hệ thống phân tán & Dữ liệu'),
    skills: [
      'Apache Kafka',
      'Redis',
      'PostgreSQL',
      'PostgreSQL HA',
      'MySQL',
      'Oracle',
      'Event-driven microservices',
    ],
  },
  {
    id: 'observability',
    name: text('Observability & Reliability', 'Giám sát & Độ tin cậy'),
    skills: [
      'Prometheus',
      'Grafana',
      'Grafana Cloud',
      'Loki',
      'Fluent Bit',
      'kube-state-metrics',
      'HOMER',
      'Heplify',
    ],
  },
  {
    id: 'networking',
    name: text(
      'Networking & Enterprise Platforms',
      'Mạng & Nền tảng doanh nghiệp',
    ),
    skills: [
      'SIP',
      'TCP/IP',
      'Nginx',
      'Cloudflare',
      'OpenSIPS',
      'Asterisk',
      'RTPProxy',
      'Genesys Engage',
      'Genesys SDK',
      'Keycloak',
      'cTrader Open API',
      'Telegram Bot API',
      'Odoo',
    ],
    specialized: true,
  },
];

export const education: Education[] = [
  {
    place: 'University of Science Center',
    subject: text('Python programming', 'Lập trình Python'),
    start: '2018-02',
    end: '2018-08',
    details: [
      text(
        'Basic and advanced Python programming',
        'Lập trình Python cơ bản và nâng cao',
      ),
      text(
        'Web application deployment with Django',
        'Triển khai ứng dụng web với Django',
      ),
    ],
  },
  {
    place: 'Dong Nai Technical College',
    subject: text('Information Technology', 'Công nghệ thông tin'),
    start: '2016-08',
    end: '2018-02',
    details: [],
  },
];

export const certifications: Certification[] = [
  {
    name: text(
      'Python Django Web Development, Basic',
      'Phát triển web Python Django cơ bản',
    ),
    year: 2018,
  },
  {
    name: text(
      'Python Django Web Development, Advanced',
      'Phát triển web Python Django nâng cao',
    ),
    year: 2018,
  },
];

export const awards: Award[] = [
  {
    name: text(
      'Best Performance of the Year, PLS Integrated Technology Services',
      'Nhân viên xuất sắc nhất năm, PLS Integrated Technology Services',
    ),
    year: 2021,
  },
];
