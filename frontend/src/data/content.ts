export type ExperienceEntry = {
  role: string;
  company: string;
  period: string;
  periodVi: string;
  summary: string;
  highlights: string[];
  summaryVi: string;
  highlightsVi: string[];
};

export type ProjectSummary = {
  title: string;
  period: string;
  periodVi: string;
  description: string;
  descriptionVi: string;
  technologies: string[];
};

export const profile = {
  handle: 'mich43l',
  displayName: 'Michael Dang',
  vietnameseName: 'Đặng Bảo Phong',
  headline: 'DevOps & Platform Engineer',
  canonicalUrl: 'https://mich43l.pro',
  email: 'michaeldang.general@gmail.com',
  resume: '/resume.pdf',
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mich43l' },
    { label: 'GitHub', href: 'https://github.com/mach1el' },
    { label: 'Hack The Box', href: 'https://app.hackthebox.com/users/83903' },
    { label: 'Telegram', href: 'https://t.me/st_mich43l' },
  ],
};

export const capabilities = [
  {
    title: 'DevOps & infrastructure',
    detail:
      'Terraform, Ansible, GitLab CI/CD, Jenkins and production operations.',
    detailVi:
      'Terraform, Ansible, GitLab CI/CD, Jenkins và vận hành môi trường production.',
  },
  {
    title: 'Platform engineering',
    detail: 'Kubernetes, AWS EKS, Docker, Rancher, Helm and Argo CD.',
    detailVi: 'Kubernetes, AWS EKS, Docker, Rancher, Helm và Argo CD.',
  },
  {
    title: 'Distributed systems',
    detail:
      'Microservices, observability, service delivery and resilient operations.',
    detailVi:
      'Microservices, observability, triển khai dịch vụ và vận hành tin cậy.',
  },
  {
    title: 'Contact center engineering',
    detail:
      'OpenSIPS, Asterisk, Genesys integrations, SIP and workflow automation.',
    detailVi:
      'OpenSIPS, Asterisk, tích hợp Genesys, SIP và tự động hóa quy trình.',
  },
];

export const experience: ExperienceEntry[] = [
  {
    role: 'DevOps Engineer',
    company: 'Home Credit Viet Nam',
    period: 'Oct 2024 — Present',
    periodVi: 'Tháng 10/2024 — Hiện tại',
    summary:
      'GitOps, self-service operations, omnichannel middleware and telephony automation.',
    summaryVi:
      'GitOps, vận hành tự phục vụ, middleware đa kênh và tự động hóa hệ thống tổng đài.',
    highlights: [
      'Built the CCSS self-service portal with React, TypeScript and Python for business operations.',
      'Reported 70% higher operational throughput and 90% fewer IT support tickets through self-service automation.',
      'Developed CallCraft automation for Genesys, reducing testing and deployment cycles by 65%.',
      'Established GitLab CI/CD pipelines for complex telephony environments.',
      'Integrated Genesys Chat with Zalo OA through omnichannel middleware.',
    ],
    highlightsVi: [
      'Xây dựng cổng tự phục vụ CCSS bằng React, TypeScript và Python cho hoạt động nghiệp vụ.',
      'Ghi nhận năng suất vận hành tăng 70% và số yêu cầu hỗ trợ IT giảm 90% nhờ tự động hóa tự phục vụ.',
      'Phát triển CallCraft tự động hóa Genesys, rút ngắn 65% chu kỳ kiểm thử và triển khai.',
      'Thiết lập GitLab CI/CD cho các môi trường tổng đài phức tạp.',
      'Tích hợp Genesys Chat với Zalo OA thông qua middleware đa kênh.',
    ],
  },
  {
    role: 'Operation Engineer',
    company: 'INCEPTIONLABS',
    period: 'May 2022 — Oct 2024',
    periodVi: 'Tháng 5/2022 — Tháng 10/2024',
    summary:
      'AWS EKS environments, GitOps delivery, infrastructure automation and observability.',
    summaryVi:
      'Môi trường AWS EKS, triển khai GitOps, tự động hóa hạ tầng và observability.',
    highlights: [
      'Built secure AWS EKS, VPC and ECR infrastructure with Terraform and Ansible, reducing manual setup time by 75%.',
      'Implemented GitOps delivery with Argo CD, Rancher Fleet and GitLab CI/CD across more than 100 microservices.',
      'Improved resource utilization by 20% and reduced CPU and memory use by up to 25%.',
      'Reduced Kubernetes cluster scale-up time from 30 minutes to 7 minutes.',
      'Built centralized observability with Prometheus, Grafana, Fluent Bit and Loki, accelerating root-cause analysis by 90%.',
      'Optimized edge routing and security with Cloudflare Workers and Page Rules.',
    ],
    highlightsVi: [
      'Xây dựng hạ tầng AWS EKS, VPC và ECR an toàn bằng Terraform, Ansible; giảm 75% thời gian thiết lập thủ công.',
      'Triển khai GitOps với Argo CD, Rancher Fleet và GitLab CI/CD cho hơn 100 microservices.',
      'Cải thiện mức sử dụng tài nguyên 20%, giảm đến 25% mức tiêu thụ CPU và bộ nhớ.',
      'Rút ngắn thời gian mở rộng cụm Kubernetes từ 30 phút xuống 7 phút.',
      'Xây dựng observability tập trung bằng Prometheus, Grafana, Fluent Bit, Loki; rút ngắn 90% thời gian phân tích nguyên nhân.',
      'Tối ưu định tuyến biên và bảo mật bằng Cloudflare Workers, Page Rules.',
    ],
  },
  {
    role: 'Sysadmin / Operations',
    company: 'PLS Integrated Technology Services JSC',
    period: 'Dec 2018 — Jan 2023',
    periodVi: 'Tháng 12/2018 — Tháng 1/2023',
    summary:
      'Enterprise telephony platforms, Linux operations and automation for contact center environments.',
    summaryVi:
      'Nền tảng tổng đài doanh nghiệp, vận hành Linux và tự động hóa môi trường contact center.',
    highlights: [
      'Led the Asterisk to OpenSIPS proxy migration for high-performance contact center traffic, handling 2,000+ concurrent calls/CPS.',
      'Supported enterprise financial clients with a stated 99.99% system availability SLA.',
      'Automated bare-metal/server provisioning with Ansible, reducing setup time by 50%.',
      'Containerized OpenSIPS and services; orchestrated Docker Swarm deployments with Jenkins CI/CD.',
      'Built monitoring and SIP signaling analysis with Prometheus, Grafana and Homer.',
      'Developed Python/Flask REST APIs and Selenium suites to automate operational workflows and data extraction.',
    ],
    highlightsVi: [
      'Chuyển đổi proxy tổng đài từ Asterisk sang OpenSIPS hiệu năng cao, xử lý hơn 2.000 cuộc gọi đồng thời/CPS.',
      'Vận hành hệ thống cho khách hàng tài chính doanh nghiệp với SLA khả dụng được ghi nhận là 99,99%.',
      'Tự động hóa cấp phát máy chủ vật lý/máy chủ bằng Ansible, giảm 50% thời gian thiết lập.',
      'Container hóa OpenSIPS và dịch vụ; điều phối triển khai Docker Swarm bằng Jenkins CI/CD.',
      'Xây dựng giám sát và phân tích tín hiệu SIP bằng Prometheus, Grafana và Homer.',
      'Phát triển API REST Python/Flask và bộ Selenium để tự động hóa quy trình, trích xuất dữ liệu.',
    ],
  },
];

export const projects: ProjectSummary[] = [
  {
    title: 'CallCraft',
    period: 'Jan 2026 — Present',
    periodVi: 'Tháng 1/2026 — Hiện tại',
    description:
      'Genesys workflow automation platform using a hybrid service architecture.',
    descriptionVi:
      'Nền tảng tự động hóa quy trình Genesys với kiến trúc dịch vụ kết hợp.',
    technologies: ['React', 'TypeScript', 'Spring Boot', 'FastAPI', 'Keycloak'],
  },
  {
    title: 'CCSS Portal',
    period: 'May 2025 — Present',
    periodVi: 'Tháng 5/2025 — Hiện tại',
    description: 'Self-service operations portal for contact center teams.',
    descriptionVi: 'Cổng tự phục vụ dành cho đội ngũ vận hành contact center.',
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Keycloak'],
  },
  {
    title: 'Zalo–Genesys Integration',
    period: 'Mar 2025 — Dec 2025',
    periodVi: 'Tháng 3/2025 — Tháng 12/2025',
    description:
      'Middleware connecting Zalo chat workflows with a Genesys contact center.',
    descriptionVi:
      'Middleware kết nối quy trình chat Zalo với hệ thống contact center Genesys.',
    technologies: ['Node.js', 'Docker', 'Genesys', 'Redis'],
  },
  {
    title: 'Kubernetes Migration',
    period: 'Jul 2023 — Oct 2024',
    periodVi: 'Tháng 7/2023 — Tháng 10/2024',
    description:
      'Migration of traditional services to AWS EKS with GitOps, Rancher-managed visibility, automated provisioning and observability.',
    descriptionVi:
      'Chuyển đổi dịch vụ truyền thống lên AWS EKS với GitOps, quản lý cụm qua Rancher, tự động hóa cấp phát và observability.',
    technologies: ['AWS EKS', 'Terraform', 'Ansible', 'Argo CD', 'Rancher'],
  },
  {
    title: 'VPBank Contact Center',
    period: 'Apr 2020 — May 2022',
    periodVi: 'Tháng 4/2020 — Tháng 5/2022',
    description:
      'Provisioned an OpenSIPS SIP proxy for improved QoS, with Prometheus metrics and Grafana dashboards.',
    descriptionVi:
      'Triển khai SIP proxy OpenSIPS để cải thiện QoS, bổ sung metrics Prometheus và dashboard Grafana.',
    technologies: [
      'Linux',
      'OpenSIPS',
      'PostgreSQL',
      'Prometheus',
      'Grafana',
      'Homer',
    ],
  },
  {
    title: 'FE Credit Contact Center',
    period: 'Jun 2019 — May 2022',
    periodVi: 'Tháng 6/2019 — Tháng 5/2022',
    description:
      'Asterisk-to-OpenSIPS migration with a reported 40% performance improvement and containerized SIP proxy components.',
    descriptionVi:
      'Chuyển đổi từ Asterisk sang OpenSIPS, ghi nhận hiệu năng tăng 40% và container hóa các thành phần SIP proxy.',
    technologies: ['OpenSIPS', 'Docker', 'Ansible', 'Prometheus', 'Grafana'],
  },
];

export const skillGroups: { name: string; nameVi: string; skills: string[] }[] =
  [
    {
      name: 'Languages & scripting',
      nameVi: 'Ngôn ngữ & lập trình',
      skills: ['Python', 'Go', 'Bash', 'Node.js', 'TypeScript', 'Java'],
    },
    {
      name: 'Containers & orchestration',
      nameVi: 'Container & điều phối',
      skills: [
        'Docker',
        'Docker Swarm',
        'Kubernetes',
        'Rancher',
        'Helm',
        'Argo CD',
      ],
    },
    {
      name: 'CI/CD & automation',
      nameVi: 'CI/CD & tự động hóa',
      skills: [
        'GitLab CI/CD',
        'Jenkins',
        'Terraform',
        'Ansible',
        'Vagrant',
        'Git',
      ],
    },
    {
      name: 'Cloud platforms',
      nameVi: 'Nền tảng đám mây',
      skills: ['AWS', 'AWS EKS', 'AWS ECR', 'AWS EFS', 'AWS VPC'],
    },
    {
      name: 'Monitoring & observability',
      nameVi: 'Giám sát & observability',
      skills: [
        'Prometheus',
        'Grafana',
        'Fluent Bit',
        'Loki',
        'kube-state-metrics',
        'Homer',
        'Heplify',
      ],
    },
    {
      name: 'Web servers & proxies',
      nameVi: 'Web server & proxy',
      skills: ['NGINX', 'Apache', 'F5', 'Cloudflare'],
    },
    {
      name: 'Databases',
      nameVi: 'Cơ sở dữ liệu',
      skills: ['PostgreSQL', 'MySQL', 'NoSQL', 'Redis'],
    },
    {
      name: 'Frameworks & APIs',
      nameVi: 'Framework & API',
      skills: [
        'Django',
        'FastAPI',
        'Flask',
        'Spring Boot',
        'React',
        'REST API',
      ],
    },
    {
      name: 'Telephony & VoIP',
      nameVi: 'Tổng đài & VoIP',
      skills: ['Asterisk', 'OpenSIPS', 'Kamailio', 'RTPProxy', 'Genesys SDK'],
    },
    {
      name: 'Security & testing',
      nameVi: 'Bảo mật & kiểm thử',
      skills: [
        'Keycloak',
        'CEH',
        'Penetration Testing',
        'Selenium',
        'DevSecOps',
      ],
    },
    {
      name: 'Operating systems',
      nameVi: 'Hệ điều hành',
      skills: ['Linux', 'Debian', 'Ubuntu', 'CentOS'],
    },
    {
      name: 'Networking & protocols',
      nameVi: 'Mạng & giao thức',
      skills: ['TCP/IP', 'SIP', 'HTTP/HTTPS', 'DNS', 'VPN'],
    },
  ];

export const apexVoidProducts = [
  {
    name: 'Fate · Void Occult',
    href: 'https://fate.apexvoid.net',
    detail: 'Cultural knowledge and metaphysics tools.',
    detailVi: 'Công cụ văn hóa và huyền học.',
  },
  {
    name: 'ApexVoid Trading',
    href: 'https://trading.apexvoid.net',
    detail: 'Trading technology and education.',
    detailVi: 'Công nghệ và kiến thức giao dịch.',
  },
  {
    name: 'ApexVoid Ledger',
    href: 'https://ledger.apexvoid.net',
    detail: 'Personal finance management.',
    detailVi: 'Quản lý tài chính cá nhân.',
  },
  {
    name: 'ApexVoid Photobooth',
    href: 'https://photobooth.apexvoid.net',
    detail: 'Desktop photobooth software.',
    detailVi: 'Phần mềm photobooth trên máy tính.',
  },
];

export const education = [
  {
    place: 'University of Science Center',
    subject: 'Python Programming',
    subjectVi: 'Lập trình Python',
    period: 'Feb 2018 — Aug 2018',
    periodVi: 'Tháng 2/2018 — Tháng 8/2018',
    details: [
      'Basic and advanced Python programming',
      'Web deployment with Django',
    ],
    detailsVi: [
      'Lập trình Python cơ bản và nâng cao',
      'Triển khai web với Django',
    ],
  },
  {
    place: 'Dong Nai Technical College',
    subject: 'Information Technology',
    subjectVi: 'Công nghệ thông tin',
    period: 'Aug 2016 — Feb 2018',
    periodVi: 'Tháng 8/2016 — Tháng 2/2018',
    details: [],
    detailsVi: [],
  },
];

export const credentials = [
  {
    en: 'Python Django Web Development Basic (2018)',
    vi: 'Phát triển web Python Django cơ bản (2018)',
  },
  {
    en: 'Python Django Web Development Advanced (2018)',
    vi: 'Phát triển web Python Django nâng cao (2018)',
  },
  {
    en: 'Best Performance of Year — PLS Integrated Technology Services (2021)',
    vi: 'Nhân viên có thành tích tốt nhất năm — PLS Integrated Technology Services (2021)',
  },
];

export const publicProfile = {
  schemaVersion: '1.0.0',
  handle: profile.handle,
  displayName: profile.displayName,
  canonicalUrl: profile.canonicalUrl,
  localized: {
    en: { headline: 'DevOps & Platform Engineer' },
    vi: { headline: 'Kỹ sư DevOps & Nền tảng' },
  },
  professionalLinks: {
    github: 'https://github.com/mach1el',
    linkedin: 'https://www.linkedin.com/in/mich43l',
  },
  ecosystem: {
    name: 'ApexVoid',
    url: 'https://apexvoid.net',
    relationship: 'founder',
  },
} as const;
