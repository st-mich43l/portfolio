import { same, text, type ProjectSummary } from './types';

const devops = same('DevOps Engineer');
const backend = same('Backend / DevOps Engineer');
const operations = same('System / Operation Engineer');

/** Featured projects first, in showcase order; the rest complete the collection. */
export const projects: ProjectSummary[] = [
  {
    id: 'apexvoid-trading',
    name: same('ApexVoid Trading Platform'),
    subtitle: text(
      'Distributed algorithmic trading platform',
      'Nền tảng giao dịch thuật toán phân tán',
    ),
    domain: text(
      'Event-driven distributed systems',
      'Hệ thống phân tán hướng sự kiện',
    ),
    role: text(
      'Founder / Solution Architect / Software & DevOps Engineer',
      'Nhà sáng lập / Solution Architect / Kỹ sư Phần mềm & DevOps',
    ),
    summary: {
      text: text(
        'A self-hosted, **polyglot, event-driven microservices** platform for five gold and foreign-exchange instruments, from multi-timeframe analysis to execution through the **cTrader Open API**. I own the whole product lifecycle.',
        'Nền tảng **microservices đa ngôn ngữ, hướng sự kiện**, tự vận hành, cho năm sản phẩm vàng và ngoại hối, từ phân tích đa khung thời gian đến đặt lệnh qua **cTrader Open API**. Tôi phụ trách toàn bộ vòng đời sản phẩm.',
      ),
    },
    highlights: [
      {
        text: text(
          '**Apache Kafka** for durable business events, **Redis** for market data and coordination, **PostgreSQL** for transactions, journals and audit history.',
          '**Apache Kafka** cho sự kiện nghiệp vụ bền vững, **Redis** cho dữ liệu thị trường và điều phối, **PostgreSQL** cho giao dịch, nhật ký và lịch sử kiểm toán.',
        ),
      },
      {
        text: text(
          '**Idempotent** event consumption, atomic Redis reservations, **distributed locking** and duplicate-order prevention.',
          'Tiêu thụ sự kiện **idempotent**, giữ chỗ nguyên tử trên Redis, **khóa phân tán** và chống đặt lệnh trùng.',
        ),
      },
      {
        text: text(
          'Broker-state reconciliation and **fail-closed** risk controls around automated order execution.',
          'Đối soát trạng thái với sàn và kiểm soát rủi ro **fail-closed** quanh việc đặt lệnh tự động.',
        ),
      },
      {
        text: text(
          'Configurable multi-timeframe analysis: market structure, liquidity, strategy detection and opportunity lifecycle.',
          'Phân tích đa khung thời gian cấu hình được: cấu trúc thị trường, thanh khoản, phát hiện chiến lược và vòng đời cơ hội.',
        ),
      },
      {
        text: text(
          'Automated delivery with **GitHub Actions**, **Docker** and **Ansible**, with health checks, persistent storage and recovery procedures.',
          'Tự động phát hành bằng **GitHub Actions**, **Docker**, **Ansible**, kèm health check, lưu trữ bền vững và quy trình khôi phục.',
        ),
      },
      {
        text: text(
          'Telegram interfaces for notifications, manual controls, trade lifecycle monitoring and reporting.',
          'Giao diện Telegram cho thông báo, điều khiển thủ công, theo dõi vòng đời lệnh và báo cáo.',
        ),
      },
    ],
    outcomes: [],
    stack: [
      'Go',
      'Python',
      'C# / .NET 8',
      'Apache Kafka',
      'Redis',
      'PostgreSQL',
    ],
    featured: true,
    links: [
      {
        label: text('Source code', 'Mã nguồn'),
        href: 'https://github.com/st-mich43l/apexvoid-trading-bot',
      },
      {
        label: text('Website', 'Trang web'),
        href: 'https://trading.apexvoid.net',
      },
    ],
  },
  {
    id: 'ccss',
    diagram: {
      id: 'ccss',
      alt: text(
        'CCSS architecture: a user signs in through Keycloak, then the CCSS frontend and backend block or change phone numbers, store history in PostgreSQL and update the AudioCodes session border controller.',
        'Kiến trúc CCSS: người dùng đăng nhập qua Keycloak, sau đó frontend và backend CCSS chặn hoặc đổi số điện thoại, lưu lịch sử vào PostgreSQL và cập nhật AudioCodes SBC.',
      ),
      caption: text(
        'Phone number blocking and change flow',
        'Luồng chặn và đổi số điện thoại',
      ),
    },
    name: same('CCSS'),
    subtitle: text(
      'Contact Center Management & Self-Service Automation Platform',
      'Nền tảng quản lý Contact Center & tự động hóa tự phục vụ',
    ),
    domain: text('Enterprise platform', 'Nền tảng doanh nghiệp'),
    role: same('Full Stack / DevOps Engineer'),
    summary: {
      text: text(
        'Business teams run three contact center tasks themselves: **change the outbound number** on the SBC, **configure the IVR** and **block inbound numbers**. Owned from architecture to production.',
        'Đội nghiệp vụ tự thực hiện ba việc của Contact Center: **đổi số gọi ra** trên SBC, **cấu hình IVR** và **chặn số gọi đến**. Phụ trách từ kiến trúc đến production.',
      ),
    },
    highlights: [
      {
        text: text(
          'Outbound caller number changes applied to the **AudioCodes SBC** from the portal.',
          'Đổi số gọi ra trên cổng và áp dụng vào **AudioCodes SBC**.',
        ),
      },
      {
        text: text(
          'Self-service configuration of **IVR audio files and schedules** for the strategies of multiple business teams.',
          'Tự cấu hình **file âm thanh và lịch phát IVR** theo chiến lược của nhiều đội nghiệp vụ.',
        ),
      },
      {
        text: text(
          'REST APIs integrated with **Genesys IVR**, so call flows consume internal business services and operational data.',
          'REST API tích hợp **Genesys IVR** để luồng cuộc gọi dùng được dịch vụ nghiệp vụ và dữ liệu vận hành nội bộ.',
        ),
      },
      {
        text: text(
          'A **Jira**-integrated blacklist service that syncs approved phone-number requests, replacing manual configuration updates.',
          'Dịch vụ blacklist tích hợp **Jira**, đồng bộ các yêu cầu số điện thoại đã duyệt, thay cho cập nhật cấu hình thủ công.',
        ),
      },
      {
        text: text(
          'Centralized authentication, **single sign-on** and role-based access control through **Keycloak**.',
          'Xác thực tập trung, **đăng nhập một lần** và phân quyền theo vai trò qua **Keycloak**.',
        ),
      },
    ],
    outcomes: ['ccssTickets', 'ccssUsers'],
    stack: [
      'React',
      'TypeScript',
      'Node.js',
      'Python',
      'PostgreSQL',
      'Keycloak',
    ],
    start: '2025-05',
    featured: true,
  },
  {
    id: 'infomart-stream',
    name: same('Infomart Data Stream'),
    domain: text('Data streaming', 'Truyền dữ liệu'),
    role: devops,
    summary: {
      text: text(
        'A data streaming service built at Home Credit Vietnam that publishes **Genesys InfoMart** contact center data to **Apache Kafka**, moving reporting data out of Genesys into an event stream.',
        'Dịch vụ truyền dữ liệu xây dựng tại Home Credit Vietnam, đẩy dữ liệu contact center từ **Genesys InfoMart** lên **Apache Kafka**, đưa dữ liệu báo cáo ra khỏi Genesys thành luồng sự kiện.',
      ),
    },
    highlights: [],
    outcomes: [],
    stack: ['Genesys Engage', 'Genesys InfoMart', 'Apache Kafka'],
    featured: true,
  },
  {
    id: 'aws-kubernetes',
    name: text(
      'AWS Kubernetes Modernization',
      'Hiện đại hóa Kubernetes trên AWS',
    ),
    domain: text('Cloud & platform engineering', 'Kỹ thuật đám mây & nền tảng'),
    role: devops,
    summary: {
      text: text(
        'Migrated traditional services to **Amazon EKS**: Terraform and Ansible provisioning, added VPC address space for pods, reusable **Helm** charts, **Argo CD** GitOps, observability and progressive releases.',
        'Chuyển dịch vụ truyền thống lên **Amazon EKS**: cấp phát bằng Terraform, Ansible, mở rộng dải IP của VPC cho pod, chart **Helm** dùng lại, GitOps với **Argo CD**, observability và phát hành từng bước.',
      ),
    },
    highlights: [
      {
        text: text(
          'Expanded pod IP capacity with secondary CIDR blocks at the VPC and cluster layers.',
          'Mở rộng số IP cho pod bằng dải CIDR phụ ở tầng VPC và cụm.',
        ),
      },
      {
        text: text(
          'Published signed, versioned images to **ECR** with scan and retention policies; moved stateful services onto **EFS** volumes.',
          'Phát hành image có ký và đánh phiên bản lên **ECR** kèm chính sách quét, lưu giữ; chuyển dịch vụ có trạng thái sang **EFS**.',
        ),
      },
      {
        text: text(
          'Secured ingress with **ingress-nginx** and **cert-manager**, automating certificate renewal and enforcing HTTPS.',
          'Bảo vệ ingress bằng **ingress-nginx**, **cert-manager**, tự gia hạn chứng chỉ và bắt buộc HTTPS.',
        ),
      },
      {
        text: text(
          'Designed blue-green and canary releases, then operated upgrades, hardening and capacity planning end to end.',
          'Thiết kế phát hành blue-green, canary; vận hành nâng cấp, gia cố và hoạch định năng lực từ đầu đến cuối.',
        ),
      },
    ],
    outcomes: ['scaleUp', 'onboarding'],
    stack: ['AWS EKS', 'Terraform', 'Ansible', 'Helm', 'Argo CD', 'Prometheus'],
    start: '2023-07',
    end: '2024-10',
    featured: true,
  },
  {
    id: 'callcraft',
    name: same('CallCraft'),
    subtitle: text('Genesys Configuration as Code', 'Cấu hình Genesys dạng mã'),
    domain: text('Automation & GitOps', 'Tự động hóa & GitOps'),
    role: backend,
    summary: {
      text: text(
        'A Genesys automation platform that manages API **configuration as code**: a hybrid **Java Spring Boot** and **FastAPI** architecture on the Genesys SDK, delivered through **GitLab CI/CD**.',
        'Nền tảng tự động hóa Genesys quản lý cấu hình API **dạng mã**: kiến trúc kết hợp **Java Spring Boot** và **FastAPI** trên Genesys SDK, triển khai qua **GitLab CI/CD**.',
      ),
    },
    highlights: [
      {
        text: text(
          'Spring Boot handles transactional work; FastAPI handles high-throughput automation.',
          'Spring Boot đảm nhận xử lý giao dịch; FastAPI đảm nhận tự động hóa hiệu năng cao.',
        ),
      },
      {
        text: text(
          'Led the product lifecycle from architecture and full-stack development to containerized production deployment.',
          'Dẫn dắt vòng đời sản phẩm từ kiến trúc, phát triển full-stack đến triển khai production bằng container.',
        ),
      },
    ],
    outcomes: [],
    outcomeNote: text(
      'No more manual console changes',
      'Không còn chỉnh tay trên console',
    ),
    stack: [
      'Java Spring Boot',
      'FastAPI',
      'Genesys SDK',
      'React',
      'TypeScript',
      'GitLab CI/CD',
    ],
    featured: true,
  },
  {
    id: 'contact-center',
    name: text(
      'Contact Center Infrastructure Modernization',
      'Hiện đại hóa hạ tầng Contact Center',
    ),
    domain: text('Telecommunications infrastructure', 'Hạ tầng viễn thông'),
    role: operations,
    summary: {
      text: text(
        'Replaced Asterisk with **OpenSIPS** SIP proxies backed by centralized **PostgreSQL HA**, with Flask APIs for routing and dial-plan validation, Ansible provisioning and SIP quality-of-service observability.',
        'Thay Asterisk bằng SIP proxy **OpenSIPS** trên nền **PostgreSQL HA** tập trung, kèm API Flask cho định tuyến và kiểm tra dial plan, cấp phát bằng Ansible và giám sát chất lượng dịch vụ SIP.',
      ),
    },
    highlights: [],
    outcomes: ['debian', 'drift'],
    stack: [
      'OpenSIPS',
      'PostgreSQL HA',
      'Python',
      'Flask',
      'Ansible',
      'Prometheus',
    ],
    start: '2018-12',
    end: '2023-01',
    featured: true,
  },
  {
    id: 'zalo-genesys',
    diagram: {
      id: 'zalo-genesys',
      alt: text(
        'Chat flow: Zalo sends events to a webhook service with a CometD client, which keeps sessions in Redis and exchanges messages with Genesys eServices and its agents.',
        'Luồng chat: Zalo gửi sự kiện đến dịch vụ webhook có CometD client; dịch vụ giữ phiên trong Redis và trao đổi tin nhắn với Genesys eServices cùng các tổng đài viên.',
      ),
      caption: text(
        'Chat session flow between Zalo and Genesys',
        'Luồng phiên chat giữa Zalo và Genesys',
      ),
    },
    name: same('Zalo–Genesys Integration'),
    domain: text('Integration', 'Tích hợp'),
    role: backend,
    summary: {
      text: text(
        'Node.js webhook middleware connecting **Zalo** with the **Genesys Engage** contact center, relaying chat messages to agents, with containerized eService components and routing workflows.',
        'Middleware webhook Node.js kết nối **Zalo** với contact center **Genesys Engage**, chuyển tin nhắn đến tổng đài viên, kèm eService chạy container và luồng phân phối.',
      ),
    },
    highlights: [],
    outcomes: [],
    stack: ['Node.js', 'Genesys Engage', 'Docker', 'Redis'],
    start: '2025-03',
    end: '2025-12',
  },
  {
    id: 'vpbank',
    name: same('VPBank Contact Center'),
    domain: text('Telecommunications operations', 'Vận hành viễn thông'),
    role: operations,
    summary: {
      text: text(
        'Provisioned an **OpenSIPS** SIP proxy to improve quality of service, added custom **Prometheus** metrics, built client-facing Grafana dashboards and analyzed SIP packets.',
        'Triển khai SIP proxy **OpenSIPS** để cải thiện chất lượng dịch vụ, thêm metrics **Prometheus** tùy biến, dựng dashboard Grafana cho khách hàng và phân tích gói SIP.',
      ),
    },
    highlights: [],
    outcomes: [],
    stack: [
      'OpenSIPS',
      'Linux',
      'PostgreSQL',
      'Prometheus',
      'Grafana',
      'HOMER',
    ],
    start: '2020-04',
    end: '2022-05',
  },
  {
    id: 'fe-credit',
    diagram: {
      id: 'sip-proxy',
      alt: text(
        'SIP platform: calls from the FE Credit border controller reach OpenSIPS, which routes them with RTPproxy for media, PostgreSQL for data, HOMER for SIP capture and Prometheus with Grafana for monitoring.',
        'Nền tảng SIP: cuộc gọi từ SBC của FE Credit đến OpenSIPS, được định tuyến cùng RTPproxy cho media, PostgreSQL cho dữ liệu, HOMER để bắt gói SIP, Prometheus và Grafana để giám sát.',
      ),
      caption: text(
        'OpenSIPS SIP proxy architecture',
        'Kiến trúc SIP proxy OpenSIPS',
      ),
    },
    name: same('FE Credit Contact Center'),
    domain: text('Telecommunications operations', 'Vận hành viễn thông'),
    role: operations,
    summary: {
      text: text(
        'Researched and replaced **Asterisk** with **OpenSIPS**, containerized SIP proxy components with Docker Compose and Ansible, and used a Flask API to control SIP flow.',
        'Nghiên cứu và thay **Asterisk** bằng **OpenSIPS**, container hóa thành phần SIP proxy bằng Docker Compose, Ansible và dùng API Flask điều khiển luồng SIP.',
      ),
    },
    highlights: [],
    outcomes: ['feCredit'],
    stack: ['OpenSIPS', 'Docker Compose', 'Ansible', 'Flask', 'Prometheus'],
    start: '2019-06',
    end: '2022-05',
  },
];
