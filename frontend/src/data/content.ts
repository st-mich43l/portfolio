import { text } from './types';

export * from './architecture';
export * from './background';
export * from './experience';
export * from './metrics';
export * from './profile';
export * from './projects';
export * from './types';

export const apexVoidProducts = [
  {
    name: 'Fate · Void Occult',
    mark: '/brand/products/fate.svg',
    href: 'https://fate.apexvoid.net',
    detail: text(
      'Cultural knowledge and metaphysics tools.',
      'Công cụ văn hóa và huyền học.',
    ),
  },
  {
    name: 'ApexVoid Trading',
    mark: '/brand/products/trading.svg',
    href: 'https://trading.apexvoid.net',
    detail: text(
      'Trading technology and education.',
      'Công nghệ và kiến thức giao dịch.',
    ),
  },
  {
    name: 'ApexVoid Ledger',
    mark: '/brand/products/ledger.svg',
    href: 'https://ledger.apexvoid.net',
    detail: text('Personal finance management.', 'Quản lý tài chính cá nhân.'),
  },
  {
    name: 'ApexVoid Photobooth',
    mark: '/brand/products/photobooth.svg',
    href: 'https://photobooth.apexvoid.net',
    detail: text(
      'Desktop photobooth software.',
      'Phần mềm photobooth trên máy tính.',
    ),
  },
];

export const projectAnchor = (id: string) => `project-${id}`;
