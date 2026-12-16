import { text } from './types';

export const profile = {
  handle: 'mich43l',
  displayName: 'Michael Dang',
  vietnameseName: 'Đặng Bảo Phong',
  headline: text('DevOps & Platform Engineer', 'Kỹ sư DevOps & Nền tảng'),
  disciplines: [
    text('Cloud Architecture', 'Kiến trúc đám mây'),
    text('Distributed Systems', 'Hệ thống phân tán'),
    text('Infrastructure Automation', 'Tự động hóa hạ tầng'),
  ],
  tagline: text(
    'From infrastructure to architecture. From code to production.',
    'Từ hạ tầng đến kiến trúc. Từ mã nguồn đến vận hành.',
  ),
  summary: text(
    'I design, build and operate scalable cloud infrastructure, distributed systems and enterprise platforms — combining software engineering, automation and solution architecture.',
    'Tôi thiết kế, xây dựng và vận hành hạ tầng đám mây có khả năng mở rộng, hệ thống phân tán và nền tảng doanh nghiệp — kết hợp kỹ thuật phần mềm, tự động hóa và kiến trúc giải pháp.',
  ),
  canonicalUrl: 'https://mich43l.pro',
  email: 'michaeldang.general@gmail.com',
  resume: '/resume.pdf',
  socials: [
    {
      label: 'GitHub',
      icon: 'github',
      handle: 'st-mich43l',
      href: 'https://github.com/st-mich43l',
    },
    {
      label: 'LinkedIn',
      icon: 'linkedin',
      handle: 'in/mich43l',
      href: 'https://www.linkedin.com/in/mich43l',
    },
    {
      label: 'Telegram',
      icon: 'send',
      handle: '@st_mich43l',
      href: 'https://t.me/st_mich43l',
    },
    {
      label: 'Hack The Box',
      icon: 'box',
      handle: 'profile/83903',
      href: 'https://app.hackthebox.com/profile/83903',
    },
    {
      label: 'HackerRank',
      icon: 'code',
      handle: 'profile/mich43l',
      href: 'https://www.hackerrank.com/profile/mich43l',
    },
  ],
} as const;
