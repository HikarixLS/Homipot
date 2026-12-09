import { House, Package, Tags, HeartHandshake, Headphones } from 'lucide-react';

export const APP_TABS = [
  { id: 'home', label: 'Trang chủ', icon: House },
  { id: 'products', label: 'Sản phẩm', icon: Package },
  { id: 'deals', label: 'Ưu đãi', icon: Tags },
  { id: 'about', label: 'Giới thiệu', icon: HeartHandshake },
  { id: 'contact', label: 'Liên hệ', icon: Headphones },
];

const LEGACY_HASH_TABS = {
  'gioi-thieu': 'home',
  'san-pham': 'products',
  'uu-diem': 'about',
  'cau-tao': 'about',
  'khong-gian': 'about',
  'danh-gia': 'about',
  'chinh-sach': 'about',
};

export function tabFromHash(hash) {
  const value = hash.replace(/^#/, '');
  if (APP_TABS.some((tab) => tab.id === value)) return value;
  return LEGACY_HASH_TABS[value] || 'home';
}
