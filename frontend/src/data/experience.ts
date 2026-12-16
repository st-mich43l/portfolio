import { text, type ProfessionalExperience } from './types';

export const experience: ProfessionalExperience[] = [
  {
    id: 'home-credit',
    company: 'Home Credit Vietnam',
    role: 'DevOps Engineer',
    start: '2024-10',
    positioning: text(
      'Enterprise platforms, integration & automation',
      'Nền tảng doanh nghiệp, tích hợp & tự động hóa',
    ),
    highlights: [
      {
        text: text(
          'Architected and owned **CCSS**, a centralized contact center management and self-service automation platform serving **20+ users** and reducing IT support tickets by **80%**.',
          'Thiết kế kiến trúc và chịu trách nhiệm **CCSS**, nền tảng tập trung để quản lý contact center và tự phục vụ, phục vụ **hơn 20 người dùng** và giảm **80%** yêu cầu hỗ trợ IT.',
        ),
        metrics: ['ccssUsers', 'ccssTickets'],
      },
      {
        text: text(
          'Built **CallCraft**, integrating Genesys **Configuration as Code** with **GitLab CI/CD** for GitOps-driven deployments without manual console changes.',
          'Xây dựng **CallCraft**, đưa cấu hình Genesys dạng **Configuration as Code** vào **GitLab CI/CD** để triển khai theo GitOps, không còn chỉnh tay trên console.',
        ),
      },
      {
        text: text(
          'Developed a data streaming service that publishes **Genesys InfoMart** data to **Apache Kafka**.',
          'Phát triển dịch vụ truyền dữ liệu, đẩy dữ liệu **Genesys InfoMart** lên **Apache Kafka**.',
        ),
      },
      {
        text: text(
          'Engineered **Zalo–Genesys** middleware for a direct customer chat channel, and automated **Genesys component upgrades** to cut downtime and human error.',
          'Xây dựng middleware **Zalo–Genesys** mở kênh chat trực tiếp với khách hàng, và tự động hóa **nâng cấp thành phần Genesys** để giảm gián đoạn và sai sót.',
        ),
      },
      {
        text: text(
          'Researched and optimized **containerization** of Genesys components and applications for a more scalable, portable architecture.',
          'Nghiên cứu và tối ưu **container hóa** các thành phần, ứng dụng Genesys để kiến trúc dễ mở rộng và di chuyển hơn.',
        ),
      },
    ],
    more: [],
  },
  {
    id: 'inceptionlabs',
    company: 'INCEPTIONLABS',
    role: 'DevOps Engineer',
    start: '2022-05',
    end: '2024-10',
    positioning: text(
      'Cloud & platform engineering',
      'Kỹ thuật đám mây & nền tảng',
    ),
    highlights: [
      {
        text: text(
          'Operated **AWS EKS** microservices platforms, achieving **99.95% service availability** and improving node and pod utilization by **20%**.',
          'Vận hành nền tảng microservices trên **AWS EKS**, đạt **độ sẵn sàng 99,95%** và tăng **20%** hiệu suất sử dụng node, pod.',
        ),
        metrics: ['availability', 'utilization'],
      },
      {
        text: text(
          'Automated provisioning and autoscaling with **Terraform** and **Ansible**, cutting scale-up from **30 to 7 minutes** and monthly infrastructure cost by about **12%**.',
          'Tự động hóa cấp phát và autoscaling bằng **Terraform**, **Ansible**: thời gian mở rộng từ **30 xuống 7 phút**, chi phí hạ tầng hằng tháng giảm khoảng **12%**.',
        ),
        metrics: ['scaleUp', 'awsCost'],
      },
      {
        text: text(
          'Implemented multi-cluster **GitOps** with **Argo CD** and **Rancher Fleet**, reducing new service onboarding from **one day to two hours**.',
          'Triển khai **GitOps** đa cụm bằng **Argo CD** và **Rancher Fleet**, rút ngắn việc đưa dịch vụ mới vào từ **một ngày xuống hai giờ**.',
        ),
        metrics: ['onboarding'],
      },
      {
        text: text(
          'Managed AWS **MySQL** databases, **ECR** registries and **EFS** persistent storage, including backups, snapshots and stateful workloads.',
          'Quản lý cơ sở dữ liệu **MySQL** trên AWS, kho image **ECR** và lưu trữ **EFS**, gồm sao lưu, snapshot và workload có trạng thái.',
        ),
      },
      {
        text: text(
          'Cut application error rates by **30%** and established centralized logging across **100+ workloads** with **Fluent Bit**, **Loki** and **Grafana**.',
          'Giảm **30%** tỷ lệ lỗi ứng dụng và xây dựng log tập trung cho **hơn 100 workload** bằng **Fluent Bit**, **Loki**, **Grafana**.',
        ),
        metrics: ['errorRate', 'loggedWorkloads'],
      },
    ],
    more: [
      {
        text: text(
          'Tuned requests, limits, garbage collection and health probes with developers, reducing CPU utilization by **25%** and memory consumption by **17%**.',
          'Cùng đội phát triển tinh chỉnh request, limit, garbage collection và health probe, giảm **25%** mức dùng CPU và **17%** bộ nhớ.',
        ),
        metrics: ['cpu', 'memory'],
      },
      {
        text: text(
          'Wrote idempotent **Ansible** roles for provisioning, runtime configuration and OS hardening, reducing manual errors by **90%** and deployment time by **70%**.',
          'Viết Ansible role idempotent cho cấp phát, cấu hình runtime và gia cố hệ điều hành, giảm **90%** lỗi thủ công và **70%** thời gian triển khai.',
        ),
        metrics: ['manualErrors', 'deployTime'],
      },
      {
        text: text(
          'Developed **Python** tooling for server and application provisioning, reducing manual operational steps by **90%**.',
          'Phát triển công cụ **Python** cấp phát máy chủ và ứng dụng, giảm **90%** số bước vận hành thủ công.',
        ),
        metrics: ['manualSteps'],
      },
      {
        text: text(
          'Integrated **GitLab CI/CD** with Kubernetes to automate deployments across development, staging and production.',
          'Tích hợp **GitLab CI/CD** với Kubernetes để tự động triển khai lên môi trường development, staging và production.',
        ),
      },
      {
        text: text(
          'Monitored system resources, workload health and performance with the PGAK stack and **Grafana Cloud**.',
          'Giám sát tài nguyên hệ thống, tình trạng workload và hiệu năng bằng bộ PGAK và **Grafana Cloud**.',
        ),
      },
      {
        text: text(
          'Configured **Cloudflare** Page Rules and Workers to optimize web application routing and behavior.',
          'Cấu hình Page Rules và Workers của **Cloudflare** để tối ưu định tuyến và hành vi ứng dụng web.',
        ),
      },
      {
        text: text(
          'Maintained deployment playbooks, operational documentation and troubleshooting runbooks to standardize operations and incident resolution.',
          'Duy trì playbook triển khai, tài liệu vận hành và runbook xử lý sự cố để chuẩn hóa vận hành.',
        ),
      },
    ],
  },
  {
    id: 'pls',
    company: 'PLS Integrated Technology Services JSC',
    role: 'System / Operation Engineer',
    start: '2018-12',
    end: '2023-01',
    positioning: text(
      'Telecommunications infrastructure & systems engineering',
      'Hạ tầng viễn thông & kỹ thuật hệ thống',
    ),
    highlights: [
      {
        text: text(
          'Re-architected telecommunications infrastructure, replacing **Asterisk** with **OpenSIPS**-based SIP proxies to reduce compute load under high call concurrency.',
          'Tái thiết kế hạ tầng viễn thông, thay **Asterisk** bằng SIP proxy **OpenSIPS** để giảm tải tính toán khi số cuộc gọi đồng thời cao.',
        ),
      },
      {
        text: text(
          'Managed centralized **PostgreSQL High Availability** infrastructure supporting distributed OpenSIPS instances with consistent routing configuration and operational data.',
          'Quản lý hạ tầng **PostgreSQL High Availability** tập trung cho các OpenSIPS phân tán, giữ cấu hình định tuyến và dữ liệu vận hành nhất quán.',
        ),
      },
      {
        text: text(
          'Designed RESTful APIs with **Python** and **Flask** for SIP routing, dial-plan validation and enterprise system integration.',
          'Thiết kế REST API bằng **Python**, **Flask** cho định tuyến SIP, kiểm tra dial plan và tích hợp hệ thống doanh nghiệp.',
        ),
      },
      {
        text: text(
          'Automated **Debian** provisioning with **Ansible**, from **40 to 8 minutes**, ending configuration drift of **six incidents a month**.',
          'Tự động hóa cấp phát **Debian** bằng **Ansible**, từ **40 xuống 8 phút**, chấm dứt tình trạng lệch cấu hình **sáu sự cố mỗi tháng**.',
        ),
        metrics: ['debian', 'drift'],
      },
      {
        text: text(
          'Implemented production observability and SIP QoS monitoring with **Prometheus**, **Grafana** and **HOMER**, and troubleshot live incidents.',
          'Xây dựng giám sát production và QoS cho SIP bằng **Prometheus**, **Grafana**, **HOMER**, đồng thời xử lý sự cố trực tiếp.',
        ),
      },
    ],
    more: [
      {
        text: text(
          'Standardized containerized development environments with **Docker Compose**, reducing setup from **one hour to five minutes**.',
          'Chuẩn hóa môi trường phát triển bằng **Docker Compose**, rút ngắn thời gian dựng từ **một giờ xuống năm phút**.',
        ),
        metrics: ['devEnvironment'],
      },
      {
        text: text(
          'Automated environment-specific SIP proxy configuration and standardized releases with **Jenkins**.',
          'Tự động hóa cấu hình SIP proxy theo môi trường và chuẩn hóa quy trình phát hành bằng **Jenkins**.',
        ),
      },
      {
        text: text(
          'Managed **PostgreSQL** provisioning, configuration, monitoring and maintenance for business-critical telecommunications infrastructure.',
          'Cấp phát, cấu hình, giám sát và bảo trì **PostgreSQL** cho hạ tầng viễn thông trọng yếu.',
        ),
      },
      {
        text: text(
          'Coordinated integration with vendors and SIP carriers, troubleshooting signaling, media flows and interoperability.',
          'Phối hợp tích hợp với nhà cung cấp và nhà mạng SIP, xử lý sự cố báo hiệu, luồng media và liên thông.',
        ),
      },
      {
        text: text(
          'Developed custom **Odoo** modules to extend enterprise applications for business requirements.',
          'Phát triển module **Odoo** tùy biến để mở rộng ứng dụng doanh nghiệp theo yêu cầu nghiệp vụ.',
        ),
      },
    ],
    recognition: text(
      'Best Performance of the Year, 2021',
      'Nhân viên xuất sắc nhất năm 2021',
    ),
  },
];
